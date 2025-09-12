import { NextResponse } from 'next/server'

export async function GET() {
    // Demo user data – replace with real authenticated user data
    const user = {
        id: 1,
        name: 'Alex Rivera',
        email: 'alex@example.com',
        avatar: null,
        projects: [
            { id: 1, title: 'Modern Penthouse', category: 'Residential', image: '/images/interior/interior-image-01.jpg' },
            { id: 2, title: 'Corporate Office', category: 'Commercial', image: '/images/interior/interior-image-02.jpg' },
            { id: 3, title: 'Luxury Villa', category: 'Residential', image: '/images/interior/interior-image-03.jpg' }
        ]
    }

    return NextResponse.json(user)
}
