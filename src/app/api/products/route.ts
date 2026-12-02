import { PERFUMES, BOTTLE_SIZES } from "@/data/perfumes";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    ok: true,
    count: PERFUMES.length,
    sizes: BOTTLE_SIZES,
    products: PERFUMES.map((p) => ({
      slug: p.slug,
      nameLatin: p.nameLatin,
      nameAr: p.nameAr,
      tagAr: p.tagAr,
      categories: p.categories,
      categoryLabelAr: p.categoryLabelAr,
      notesAr: p.notesAr,
      descriptionAr: p.descriptionAr,
      image: p.image,
      badgeAr: p.badgeAr ?? null,
      rating: p.rating,
      reviewsCount: p.reviewsCount,
      isBestSeller: p.isBestSeller ?? false,
    })),
  });
}
