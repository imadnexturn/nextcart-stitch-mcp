import { JSONFilePreset } from 'lowdb/node';
import type { Low } from 'lowdb';

export type User = {
    id: string;
    name: string;
    email: string;
    password?: string;
};

export type Product = {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl: string;
    rating: number;
};

export type CartItem = {
    productId: string;
    quantity: number;
};

export type Cart = {
    userId: string;
    items: CartItem[];
};

export type Schema = {
    users: User[];
    products: Product[];
    carts: Cart[];
};

const defaultData: Schema = { users: [], products: [], carts: [] };

let dbInstance: Low<Schema> | null = null;

export const initDb = async (): Promise<Low<Schema>> => {
    if (!dbInstance) {
        dbInstance = await JSONFilePreset<Schema>('db.json', defaultData);
    }
    return dbInstance;
};

export const getDb = (): Low<Schema> => {
    if (!dbInstance) {
        throw new Error('Database not initialized. Call initDb() first.');
    }
    return dbInstance;
};
