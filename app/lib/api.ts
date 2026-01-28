import { Category, Item, InventoryStats } from "@/types/inventory";

const API_BASE_URL = "http://localhost:8888/api";

// Helper to handle response
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "An error occurred" }));
    throw new Error(error.message || response.statusText);
  }
  return response.json();
}

// --- Categories ---

export async function fetchCategories(): Promise<Category[]> {
  const data = await handleResponse<any[]>(await fetch(`${API_BASE_URL}/category`));
  return data.map((cat) => ({
    id: cat._id,
    name: cat.name,
    description: cat.description || "",
    createdAt: new Date(cat.createdAt),
  }));
}

export async function createCategory(category: Omit<Category, "id" | "createdAt">): Promise<Category> {
  const data = await handleResponse<any>(
    await fetch(`${API_BASE_URL}/category`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(category),
    })
  );
  return {
    id: data._id,
    name: data.name,
    description: data.description || "",
    createdAt: new Date(data.createdAt),
  };
}

export async function deleteCategory(id: string): Promise<void> {
  await handleResponse(
    await fetch(`${API_BASE_URL}/category/${id}`, {
      method: "DELETE",
    })
  );
}

// --- Items ---

export async function fetchItems(): Promise<Item[]> {
  const data = await handleResponse<any[]>(await fetch(`${API_BASE_URL}/hotel/item`));
  return data.map((item) => ({
    id: item._id,
    name: item.name,
    categoryId: item.category?._id || item.category, // Handle populated or raw ID
    quantity: item.currentStock,
    price: item.price || 0,
    createdAt: new Date(item.createdAt),
  }));
}

export async function createItem(item: Omit<Item, "id" | "createdAt">): Promise<Item> {
  // 1. Create the item
  const itemPayload = {
    name: item.name,
    categoryId: item.categoryId,
    unit: "pcs", // Default
    minStockLevel: 10, // Default
    price: item.price,
  };

  const createdItem = await handleResponse<any>(
    await fetch(`${API_BASE_URL}/hotel/item`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(itemPayload),
    })
  );

  // 2. Add initial stock if quantity > 0
  if (item.quantity > 0) {
    await handleResponse(
      await fetch(`${API_BASE_URL}/hotel/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemId: createdItem._id,
          quantity: item.quantity,
          remarks: "Initial Stock",
          userId: "admin", // Default user
        }),
      })
    );
    // Update the local object to reflect the added stock
    createdItem.currentStock = item.quantity;
  }

  return {
    id: createdItem._id,
    name: createdItem.name,
    categoryId: createdItem.category,
    quantity: createdItem.currentStock || 0,
    price: createdItem.price || 0,
    createdAt: new Date(createdItem.createdAt),
  };
}

export async function deleteItem(id: string): Promise<void> {
  await handleResponse(
    await fetch(`${API_BASE_URL}/hotel/item/${id}`, {
      method: "DELETE",
    })
  );
}

export async function updateItem(id: string, updates: Partial<Item>): Promise<void> {
    // Note: Backend might not support updating all fields via one endpoint.
    // For now, we'll try the item update endpoint.
    // If quantity is updated, we might need to use add/use stock endpoints, 
    // but the UI context calls updateItem for everything.
    // Given the complexity, we'll map what we can.
    
    // If only quantity changes, use add/use stock?
    // The UI currently doesn't seem to have an "Edit Item" form that changes quantity directly except via transactions?
    // Wait, ItemList has no edit button for quantity.
    // ItemForm is for creating.
    // So updateItem might be used for editing name/price/category.
    
    // Mapping updates to backend fields
    const payload: any = {};
    if (updates.name) payload.name = updates.name;
    if (updates.price) payload.price = updates.price;
    // categoryId -> category?
    
    if (Object.keys(payload).length > 0) {
        await handleResponse(
            await fetch(`${API_BASE_URL}/hotel/item/${id}`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            })
        );
    }
}
