// src/components/Header.tsx
'use client'
import Link from 'next/link'
import React from 'react'

export default function Header({ title, subtitle }: { title?: string; subtitle?: string }) {
    return (
        <header className="sticky top-0 bg-white/90 backdrop-blur z-20 border-b">
            <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
                <div>
                    <h2 className="font-semibold text-lg text-gray-800">{title}</h2>
                    <p className="text-xs text-gray-500">{subtitle}</p>
                </div>
                <Link href="/" className="text-sm text-brand font-medium">Home</Link>
            </div>
        </header>
    )
}
