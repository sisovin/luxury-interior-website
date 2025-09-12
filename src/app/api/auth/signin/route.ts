import { NextResponse } from 'next/server'

// Demo users - replace with database in production
const USERS = [
    { id: 1, email: 'user@example.com', password: 'password$123', role: 'user', name: 'John Doe' },
    { id: 2, email: 'admin@example.com', password: 'admin$123', role: 'admin', name: 'Admin User' }
]

export async function POST(request: Request) {
    try {
        const { email, password, remember } = await request.json()

        if (!email || !password) {
            return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
        }

        // Find user
        const user = USERS.find(u => u.email === email && u.password === password)

        if (!user) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
        }

        // Create session token (simplified - use JWT in production)
        const sessionToken = Buffer.from(JSON.stringify({
            userId: user.id,
            email: user.email,
            role: user.role,
            name: user.name,
            exp: Date.now() + (remember ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000) // 30 days or 1 day
        })).toString('base64')

        const response = NextResponse.json({
            success: true,
            user: { id: user.id, email: user.email, role: user.role, name: user.name }
        })

        // Set cookie
        response.cookies.set('session', sessionToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: remember ? 30 * 24 * 60 * 60 : 24 * 60 * 60 // 30 days or 1 day
        })

        return response
    } catch (err) {
        console.error('Auth signin error', err)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
