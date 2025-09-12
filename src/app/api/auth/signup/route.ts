import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const { name, email, password } = await request.json()

        if (!name || !email || !password) {
            return NextResponse.json({ error: 'Name, email and password are required' }, { status: 400 })
        }

        if (password.length < 8) {
            return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 })
        }

        // NOTE: Demo — in production hash passwords and save to DB
        console.log('Create user', { name, email })

        return NextResponse.json({ success: true })
    } catch (err) {
        console.error('Signup error', err)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
