import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
    try {
        const sessionCookie = request.cookies.get('session')

        if (!sessionCookie) {
            return NextResponse.json({ user: null })
        }

        // Decode session token
        const sessionData = JSON.parse(Buffer.from(sessionCookie.value, 'base64').toString())

        // Check if session is expired
        if (Date.now() > sessionData.exp) {
            return NextResponse.json({ user: null })
        }

        return NextResponse.json({
            user: {
                id: sessionData.userId,
                email: sessionData.email,
                role: sessionData.role,
                name: sessionData.name
            }
        })
    } catch (error) {
        console.error('Session check error:', error)
        return NextResponse.json({ user: null })
    }
}
