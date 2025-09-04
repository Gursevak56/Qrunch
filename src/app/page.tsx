// src/app/page.tsx
import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl p-6 shadow-lg">
        <h1 className="text-2xl font-semibold">Restaurant QR Ordering</h1>
        <p className="mt-2 text-sm text-gray-600">Demo: /restaurant/{'{id}'}/table/{'{table}'}</p>
        <Link href="/restaurant/123/table/1" className="mt-4 block text-center bg-brand text-white py-2 rounded-lg">
          Open sample table (123 / table 1)
        </Link>
      </div>
    </main>
  )
}
