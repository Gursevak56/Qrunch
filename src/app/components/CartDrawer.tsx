// src/components/CartDrawer.tsx
'use client'
import React, { useEffect } from 'react'
import { CartItem } from '@/app/types'

export default function CartDrawer({
    open, items, onClose, onPlaceOrder
}: { open: boolean; items: CartItem[]; onClose: () => void; onPlaceOrder: () => void }) {
    const total = items.reduce((s, i) => s + i.price * i.qty, 0)
    useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
    if (!open) return null
    return (
        <div className="fixed inset-0 z-40">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white p-4 shadow-2xl overflow-auto">
                <div className="flex items-center justify-between"><h3 className="font-semibold">Your cart</h3><button onClick={onClose} className="text-sm text-gray-500">Close</button></div>
                <div className="mt-4 space-y-3">{items.length === 0 ? <p className="text-sm text-gray-500">Cart is empty</p> : items.map(it => (
                    <div key={it.id} className="flex items-center justify-between">
                        <div><div className="font-medium">{it.name}</div><div className="text-xs text-gray-500">Qty: {it.qty}</div></div>
                        <div className="text-sm font-semibold">₹{it.price * it.qty}</div>
                    </div>
                ))}</div>
                <div className="mt-6 border-t pt-4">
                    <div className="flex items-center justify-between font-semibold">Total <span>₹{total}</span></div>
                    <button onClick={onPlaceOrder} disabled={items.length === 0} className="mt-4 w-full py-2 rounded-lg bg-brand text-white font-medium">Place order</button>
                </div>
            </div>
        </div>
    )
}
