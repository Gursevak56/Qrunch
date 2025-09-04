import type { NextApiRequest, NextApiResponse } from 'next'
import { Order, CartItem } from '@/app/types'

let orders = new Map<string, Order>()

function genId() { return 'ord_' + Date.now().toString(36) }

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'POST') {
        const { restaurantId, tableId, items } = req.body as { restaurantId: string; tableId: string; items: CartItem[] }
        const orderId = genId()
        const newOrder: Order = {
            orderId,
            restaurantId,
            tableId,
            items,
            createdAt: new Date().toISOString(),
            status: 'placed'
        }
        orders.set(orderId, newOrder)
        res.status(200).json(newOrder)
        return
    }
    res.setHeader('Allow', ['POST'])
    res.status(405).end('Method Not Allowed')
}
