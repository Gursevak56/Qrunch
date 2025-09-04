export interface MenuItem {
    id: string;
    name: string;
    description?: string;
    price: number;
    image?: string;
}

export interface CartItem extends MenuItem {
    qty: number;
}

export type OrderStatus = 'placed' | 'accepted' | 'preparing' | 'ready' | 'served' | 'cancelled';

export interface Order {
    orderId: string;
    restaurantId: string;
    tableId: string;
    items: CartItem[];
    createdAt: string;
    status: OrderStatus;
}
