import type { NextApiRequest, NextApiResponse } from 'next'
import { MenuItem } from '@/app/types'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    const menu: MenuItem[] = [
        { id: 'm1', name: 'Paneer Butter Masala', description: 'Creamy, rich', price: 220, image: '' },
        { id: 'm2', name: 'Veg Biryani', description: 'Fragrant basmati', price: 180, image: '' },
        { id: 'm3', name: 'Masala Dosa', description: 'Crispy rice crepe', price: 120, image: '' }
    ]
    res.status(200).json({ menu })
}
