import Link from 'next/link'
export default function Home() {
    return (
        <main className="min-h-screen flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-white rounded-2xl p-6 shadow-lg">
                <h1 className="text-2xl font-semibold text-gray-800">Restaurant QR Ordering</h1>
                <p className="mt-2 text-sm text-gray-600">Demo: QR → <code> /restaurant/{'{id}'}/table/{'{table}'}</code></p>
                <div className="mt-4 space-y-2">
                    <Link href="/restaurant/123/table/1">
                        <a className="block text-center bg-brand text-white py-2 rounded-lg">Open sample table (restaurant 123 table 1)</a>
                    </Link>
                </div>
            </div>
        </main>
    )
}
