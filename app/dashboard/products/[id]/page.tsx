import ProductDetailClient from "@/app/dashboard/products/[id]/productDetailClient";

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <ProductDetailClient id={Number(params.id)} />;
}
