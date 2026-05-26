import { NextResponse } from "next/server";
import { deleteItemById, updateItemById } from "../../../../lib/items-store";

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

export async function PUT(request, { params }) {
  const payload = await request.json();
  const errors = validateItem(payload);

  if (errors.length > 0) {
    return NextResponse.json({ message: errors.join(" ") }, { status: 400 });
  }

  const item = await updateItemById(params.id, payload);

  if (!item) {
    return NextResponse.json({ message: "Item not found." }, { status: 404 });
  }

  return NextResponse.json(item);
}

export async function DELETE(request, { params }) {
  const item = await deleteItemById(params.id);

  if (!item) {
    return NextResponse.json({ message: "Item not found." }, { status: 404 });
  }

  return NextResponse.json({ id: params.id });
}