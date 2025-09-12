import { NextResponse } from 'next/server'

let store: Array<{ id: string; slug: string; title: string; content: string }> = [
    { id: '1', slug: 'home', title: 'Home', content: '<p>Welcome to Luxe Interiors</p>' },
    { id: '2', slug: 'about', title: 'About', content: '<p>About our studio</p>' }
]

export async function GET() {
    return NextResponse.json(store)
}

export async function POST(request: Request) {
    const body = await request.json()
    const item = { id: String(Date.now()), slug: body.slug || '', title: body.title || '', content: body.content || '' }
    store.unshift(item)
    return NextResponse.json(item)
}

export async function PUT(request: Request) {
    const id = new URL(request.url).searchParams.get('id')
    const body = await request.json()
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })
    const idx = store.findIndex(s => s.id === id)
    if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    store[idx] = { ...store[idx], slug: body.slug || store[idx].slug, title: body.title || store[idx].title, content: body.content || store[idx].content }
    return NextResponse.json(store[idx])
}

export async function DELETE(request: Request) {
    const id = new URL(request.url).searchParams.get('id')
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })
    store = store.filter(s => s.id !== id)
    return NextResponse.json({ success: true })
}
