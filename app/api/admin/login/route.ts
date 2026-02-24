import { NextRequest, NextResponse } from 'next/server';

const ADMIN_EMAIL = 'admin@digeconcult.com';
const ADMIN_PASSWORD = '@Abc123456';
const ADMIN_SESSION_VALUE = 'admin-authenticated-digeconcult';

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                { error: 'Email and password are required' },
                { status: 400 }
            );
        }

        if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
            return NextResponse.json(
                { error: 'Invalid admin credentials' },
                { status: 401 }
            );
        }

        const response = NextResponse.json(
            { message: 'Admin login successful' },
            { status: 200 }
        );

        response.cookies.set('admin_session', ADMIN_SESSION_VALUE, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 8, // 8 hours
            path: '/',
        });

        return response;
    } catch (error) {
        console.error('Admin login error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
