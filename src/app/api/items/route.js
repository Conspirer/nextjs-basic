import { NextResponse } from "next/server";
import { createItem, getItems } from "../../../lib/items-store";

function validateItem(payload) {
  const errors = [];

  if (!payload.name?.trim()) {
    errors.push("Name is required.");
  }

  if (!payload.category?.trim()) {
    errors.push("Category is required.");
  }

  if (Number.isNaN(Number(payload.price)) || Number(payload.price) < 0) {
    errors.push("Price must be a non-negative number.");
  }

  if (Number.isNaN(Number(payload.stock)) || Number(payload.stock) < 0) {
    errors.push("Stock must be a non-negative number.");
  }

  if (!["active", "draft", "archived"].includes(payload.status)) {
    errors.push("Status must be active, draft, or archived.");
  }

  return errors;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") ?? "";
  const items = await getItems(search);

  return NextResponse.json(items);
}

export async function POST(request) {
  const payload = await request.json();
  const errors = validateItem(payload);

  if (errors.length > 0) {
    return NextResponse.json({ message: errors.join(" ") }, { status: 400 });
  }

  const item = await createItem(payload);

  return NextResponse.json(item, { status: 201 });
}