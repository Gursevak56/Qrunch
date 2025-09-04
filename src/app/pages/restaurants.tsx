import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Header from '@/app/components/Header'
import MenuItemCard from '@/app/components/MenuItemCard'
import CartDrawer from '@/app/components/CartDrawer'
import { MenuItem, CartItem, Order } from '@/app/types'

export default function TablePage() {
    const router = useRouter()
    const { id, table } = router.query as { id?: string; table?: string }

    const [restaurantId, setRestaurantId] = useState<string | null>(null)
    const [tableId, setTableId] = useState<string | null>(null)
    const [menu, setMenu] = useState<MenuItem[]>([])
    const [loading, setLoading] = useState(true)
    const [cartOpen, setCartOpen] = useState(false)
    const [cart, setCart] = useState<CartItem[]>([])
    const [order, setOrder] = useState<Order | null>(null)
    const [status, setStatus] = useState<string | null>(null)

    useEffect(() => {
        if (!router.isReady) return
        if (!id || !table) return
        setRestaurantId(id)
        setTableId(table)

        async function load() {
            setLoading(true)
            try {
                const res = await fetch(`/api/restaurants/${id}/menu`)
                if (res.ok) {
                    const data = await res.json()
                    setMenu(data.menu || [])
                } else {
                    setMenu([
                        { id: 'm1', name: 'Paneer Butter Masala', description: 'Creamy, rich', price: 220, image: '' },
                        { id: 'm2', name: 'Veg Biryani', description: 'Fragrant basmati', price: 180, image: '' }
                    ])
                }
            } catch {
                setMenu([
                    { id: 'm1', name: 'Paneer Butter Masala', description: 'Creamy, rich', price: 220 },
                    { id: 'm2', name: 'Veg Biryani', description: 'Fragrant basmati', price: 180 }
                ])
            } finally { setLoading(false) }
        }

        load()
    }, [router.isReady, id, table])

    function addToCart(item: MenuItem) {
        setCart(prev => {
            const found = prev.find(p => p.id === item.id)
            if (found) return prev.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p)
            return [{ ...item, qty: 1 }, ...prev]
        })
        setCartOpen(true)
    }

    async function placeOrder() {
        if (!restaurantId || !tableId) return
        const payload = {
            restaurantId, tableId,
            items: cart.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price }))
        }

        const res = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        if (res.ok) {
            const data = await res.json()
            setOrder(data)
            setStatus(data.status)
            setCart([])
            setCartOpen(false)

            const id = data.orderId
            const iv = setInterval(async () => {
                try {
                    const sres = await fetch(`/api/orders/${id}/status`)
                    if (!sres.ok) return
                    const sd = await sres.json()
                    setStatus(sd.status)
                    if (['ready', 'served', 'cancelled'].includes(sd.status)) clearInterval(iv)
                } catch { }
            }, 3000)
        } else {
            alert('Order failed; please try again')
        }
    }

    return (
        <div className="min-h-screen">
            <Header title={`Restaurant ${restaurantId || ''}`} subtitle={`Table ${tableId || ''}`} />
            <main className="max-w-2xl mx-auto p-4">
                <section className="mt-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold">Menu</h2>
                        <button onClick={() => setCartOpen(true)} className="bg-brand text-white px-3 py-1 rounded-lg">
                            Cart ({cart.reduce((s, i) => s + i.qty, 0)})
                        </button>
                    </div>

                    <div className="mt-4 grid gap-3">
                        {loading ? <p className="text-sm text-gray-500">Loading menu…</p> : (
                            menu.map(item => (<MenuItemCard key={item.id} item={item} onAdd={addToCart} />))
                        )}
                    </div>
                </section>

                <section className="mt-6">
                    <h3 className="text-lg font-medium">Order status</h3>
                    <div className="mt-2">
                        {!order ? <p className="text-sm text-gray-500">No order placed yet.</p> : (
                            <div className="bg-white p-3 rounded-lg shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="font-medium">Order #{order.orderId}</div>
                                        <div className="text-xs text-gray-500">Placed at {new Date(order.createdAt).toLocaleTimeString()}</div>
                                    </div>
                                    <div className="text-sm font-semibold">{status}</div>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

            </main>

            <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onPlaceOrder={placeOrder} />
        </div>
    )
}
