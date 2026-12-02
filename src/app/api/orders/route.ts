import { db } from "@/db";
import { orderItems, orders } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

interface IncomingItem {
  productSlug: string;
  productName: string;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

const VALID_PRICES = new Set([250, 300, 1000]);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customerName, phone, wilaya, commune, address, notes, items } = body as {
      customerName?: string;
      phone?: string;
      wilaya?: string;
      commune?: string;
      address?: string;
      notes?: string;
      items?: IncomingItem[];
    };

    // ── Validation ──
    if (!customerName || customerName.trim().length < 3) {
      return Response.json({ error: "الاسم الكامل مطلوب (3 أحرف على الأقل)." }, { status: 400 });
    }
    const cleanPhone = (phone ?? "").replace(/[\s-]/g, "");
    if (!/^(05|06|07)\d{8}$/.test(cleanPhone)) {
      return Response.json({ error: "رقم الهاتف غير صحيح — يجب أن يبدأ بـ 05/06/07 ويتكون من 10 أرقام." }, { status: 400 });
    }
    if (!wilaya) {
      return Response.json({ error: "الولاية مطلوبة." }, { status: 400 });
    }
    if (!commune || commune.trim().length < 2) {
      return Response.json({ error: "البلدية مطلوبة." }, { status: 400 });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return Response.json({ error: "الطلب فارغ." }, { status: 400 });
    }
    for (const it of items) {
      if (!it.productSlug || !it.productName) {
        return Response.json({ error: "بيانات منتج ناقصة." }, { status: 400 });
      }
      if (!VALID_PRICES.has(Number(it.unitPrice))) {
        return Response.json({ error: "سعر غير صالح." }, { status: 400 });
      }
      const q = Number(it.quantity);
      if (!Number.isInteger(q) || q < 1 || q > 20) {
        return Response.json({ error: "كمية غير صالحة." }, { status: 400 });
      }
    }

    const total = items.reduce((a, it) => a + Number(it.unitPrice) * Number(it.quantity), 0);
    const itemsCount = items.reduce((a, it) => a + Number(it.quantity), 0);

    const [order] = await db
      .insert(orders)
      .values({
        customerName: customerName.trim(),
        phone: cleanPhone,
        wilaya,
        commune: commune.trim(),
        address: (address ?? "").trim() || null,
        notes: (notes ?? "").trim() || null,
        status: "pending",
        total,
        itemsCount,
      })
      .returning({ id: orders.id });

    await db.insert(orderItems).values(
      items.map((it) => ({
        orderId: order.id,
        productSlug: it.productSlug,
        productName: it.productName,
        sizeLabel: it.sizeLabel,
        unitPrice: Number(it.unitPrice),
        quantity: Number(it.quantity),
        subtotal: Number(it.unitPrice) * Number(it.quantity),
      }))
    );

    return Response.json({ ok: true, orderId: order.id, total }, { status: 201 });
  } catch (err) {
    console.error("Order creation failed:", err);
    return Response.json({ error: "تعذر حفظ الطلب — حاول مجدداً بعد قليل." }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const phone = searchParams.get("phone");
    const rows = phone
      ? await db.select().from(orders).where(eq(orders.phone, phone)).orderBy(desc(orders.createdAt)).limit(20)
      : await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(20);
    return Response.json({ ok: true, orders: rows });
  } catch (err) {
    console.error("Orders fetch failed:", err);
    return Response.json({ error: "تعذر جلب الطلبات." }, { status: 500 });
  }
}
