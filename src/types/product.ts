export type productstatus = "active" | "draf";

export interface product {
    id: number;
    sku: string
    name: string;
    description: string;
    price: number;
    stock: number;
    status: productstatus;
    marchant_name: string;
    category_id: number;
    created_at: string;

}
