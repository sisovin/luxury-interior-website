import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const data = await request.json()
        const { name, email, message } = data || {}

        if (!name || !email || !message) {
            return NextResponse.json({ error: 'Name, email and message are required' }, { status: 400 })
        }

        // TODO: persist consultation request to DB or send email
        console.log('Consultation request:', data)

        return NextResponse.json({ success: true })
    } catch (err) {
        console.error('Consultation error', err)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
