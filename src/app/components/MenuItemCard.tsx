// src/components/MenuItemCard.tsx
'use client'
import React from 'react'
import { MenuItem } from '@/app/types'

export default function MenuItemCard({ item, onAdd }: { item: MenuItem; onAdd: (i: MenuItem) => void }) {
    return (
        <div className="bg-white rounded-xl p-3 shadow-sm flex gap-3">
            <div className="w-20 h-20 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden">
                <img src={item.image || '/placeholder-food.png'} alt={item.name} className="object-cover w-full h-full" />
            </div>
            <div className="flex-1">
                <h3 className="font-medium text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                <div className="mt-3 flex items-center justify-between">
                    <div className="text-sm font-semibold">₹{item.price}</div>
                    <button onClick={() => onAdd(item)} className="px-3 py-1 rounded-lg bg-brand text-white text-sm">Add</button>
                </div>
            </div>
        </div>
    )
}

//testing mayank