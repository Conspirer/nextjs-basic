import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "items.json");

const seedItems = [
  {
    id: "item-1",
    name: "Aurora Desk Lamp",
    category: "Home Office",
    price: 79,
    stock: 14,
    status: "active",
    createdAt: "2026-05-18T09:00:00.000Z",
    updatedAt: "2026-05-20T10:30:00.000Z",
  },
  {
    id: "item-2",
    name: "Nimbus Keyboard",
    category: "Accessories",
    price: 119,
    stock: 8,
    status: "draft",
    createdAt: "2026-05-19T11:15:00.000Z",
    updatedAt: "2026-05-21T12:30:00.000Z",
  },
  {
    id: "item-3",
    name: "Studio Headphones",
    category: "Audio",
    price: 189,
    stock: 22,
    status: "active",
    createdAt: "2026-05-20T14:20:00.000Z",
    updatedAt: "2026-05-22T08:40:00.000Z",
  },
  {
    id: "item-4",
    name: "Orbit Desk Mat",
    category: "Workspace",
    price: 34,
    stock: 31,
    status: "archived",
    createdAt: "2026-05-21T16:10:00.000Z",
    updatedAt: "2026-05-23T07:05:00.000Z",
  },
];

async function ensureStore() {
  try {
    await fs.access(dataFile);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(dataFile, JSON.stringify(seedItems, null, 2));
  }
}

async function readStore() {
  await ensureStore();
  const file = await fs.readFile(dataFile, "utf8");
  return JSON.parse(file);
}

async function writeStore(items) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(items, null, 2));
}

export async function getItems(search = "") {
  const items = await readStore();
  const normalizedSearch = search.trim().toLowerCase();

  return items
    .filter((item) => {
      if (!normalizedSearch) {
        return true;
      }

      return [item.name, item.category, item.status].some((value) =>
        String(value).toLowerCase().includes(normalizedSearch),
      );
    })
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
}

export async function createItem(payload) {
  const items = await readStore();
  const now = new Date().toISOString();

  const item = {
    id: randomUUID(),
    name: payload.name.trim(),
    category: payload.category.trim(),
    price: Number(payload.price),
    stock: Number(payload.stock),
    status: payload.status,
    createdAt: now,
    updatedAt: now,
  };

  items.unshift(item);
  await writeStore(items);

  return item;
}

export async function updateItemById(id, payload) {
  const items = await readStore();
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return null;
  }

  const updatedItem = {
    ...items[index],
    name: payload.name.trim(),
    category: payload.category.trim(),
    price: Number(payload.price),
    stock: Number(payload.stock),
    status: payload.status,
    updatedAt: new Date().toISOString(),
  };

  items[index] = updatedItem;
  await writeStore(items);

  return updatedItem;
}

export async function deleteItemById(id) {
  const items = await readStore();
  const nextItems = items.filter((item) => item.id !== id);

  if (nextItems.length === items.length) {
    return null;
  }

  await writeStore(nextItems);
  return { id };
}