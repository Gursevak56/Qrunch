import type { NextApiRequest, NextApiResponse } from 'next'
import { Order } from '@/app/types'

declare const global: any
if (!global._orders) global._orders = new Map<string, Order>()
const orders: Map<string, Order> = global._orders

// Helper to advance status automatically on each call (demo only)
const orderProgression: Array<Order['status']> = ['placed', 'accepted', 'preparing', 'ready', 'served']

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    const { id } = req.query as { id: string }
    const order = orders.get(id) as Order | undefined

    if (!order) {
        res.status(404).json({ error: 'Order not found' })
        return
    }

    // Demo: advance status one step per GET (so polling shows progress)
    const idx = orderProgression.indexOf(order.status)
    if (idx < orderProgression.length - 1) {
        order.status = orderProgression[idx + 1]
        orders.set(id, order)
    }

    res.status(200).json({ status: order.status })
}
