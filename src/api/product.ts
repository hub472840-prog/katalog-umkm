import type {
  CreateProductInput,
  product,
  UpdateProductInput,
} from "../types/product";
import request from "./http";

export async function getProducts(): Promise<product[]> {
  return await request<product[]>({
    method: "GET",
    url: "/products",
  });
}
export async function getProduct(id: number): Promise<product> {
  return await request<product>({
    method: "GET",
    url: `/products/${id}`,
  });
}

export async function createProduct(
  input: CreateProductInput,
): Promise<product> {
  return await request<product>({
    method: "POST",
    url: "/products",
    data: {
      ...input,
      created_at: new Date().toISOString(),
      id: Math.floor(Math.random() * 99999),
    },
  });
}

export async function updateProduct(
  id: number,
  data: UpdateProductInput,
): Promise<product> {
  return await request<product>({
    method: "PATCH",
    url: `/products/${id}`,
    data,
  });
}

export async function deleteProduct(id: number): Promise<void> {
  return await request<void>({
    method: "DELETE",
    url: `/products/${id}`,
  });
}
export async function getproduct(id: number): Promise<product> {
  return await request<product>({
    method: "GET",
    url: `/products/${id}`,
  })
}