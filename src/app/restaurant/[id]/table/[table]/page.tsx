// src/app/restaurant/[id]/table/[table]/page.tsx
import RestaurantTableClient from '@/app/components/RestaurantTableClient'

export default function Page({ params }: { params: { id: string; table: string } }) {
    const { id, table } = params
    return <RestaurantTableClient restaurantId={id} tableId={table} />
}
