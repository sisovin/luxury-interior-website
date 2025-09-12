import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const data = await request.json()

        const { name, email, message } = data || {}

        if (!name || !email || !message) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
        }

        // Log the submission server-side
        console.log('Contact form submission:', { name, email, message })

        return NextResponse.json({ success: true })
    } catch (err) {
        console.error('Error handling contact form:', err)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
