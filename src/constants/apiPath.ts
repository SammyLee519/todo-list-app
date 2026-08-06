export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
export const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID ?? "";

export const API_PATH = {
  ITEMS: `/${TENANT_ID}/items`,
  ITEMS_QUERY: () => {
    const query = new URLSearchParams();
    const queryString = query.toString();
    return `/${TENANT_ID}/items${queryString ? `?${queryString}` : ""}`;
  },
  ITEM_DETAIL: (itemId: number | string) => `/${TENANT_ID}/items/${itemId}`,
  IMAGE_UPLOAD: `/${TENANT_ID}/images/upload`,
} as const;
