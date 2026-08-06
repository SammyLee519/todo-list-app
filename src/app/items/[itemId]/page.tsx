import { ItemDetailForm } from "@/features/todo/components/ItemDetailForm";

export default async function ItemDetailPage({
  params,
}: {
  params: Promise<{ itemId: string }>;
}) {
  const { itemId } = await params;

  return <ItemDetailForm itemId={itemId} />;
}
