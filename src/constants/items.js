export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "/api";

export const ITEMS_ENDPOINT = "/items";

export const ITEMS_QUERY_KEY = "items";
export const DEBOUNCE_DELAY_MS = 400;
export const POLLING_INTERVAL_MS = 15000;

export const ITEM_STATUSES = ["active", "draft", "archived"];

export const EMPTY_ITEM_FORM = {
  name: "",
  category: "",
  price: "",
  stock: "",
  status: "active",
};

export function formatStatus(status) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}