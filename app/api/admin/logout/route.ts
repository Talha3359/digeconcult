import { NextResponse } from 'next/server';

export async function POST() {
    const response = NextResponse.json(
        { message: 'Admin logged out' },
        { status: 200 }
    );

    response.cookies.set('admin_session', '', {
        maxAge: 0,
        path: '/',
    });

    return response;
}
