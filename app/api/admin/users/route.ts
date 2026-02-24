import { NextRequest, NextResponse } from 'next/server';
import { getAllUsers } from '@/lib/db';

const ADMIN_SESSION_VALUE = 'admin-authenticated-digeconcult';

export async function GET(request: NextRequest) {
    const adminSession = request.cookies.get('admin_session')?.value;

    if (adminSession !== ADMIN_SESSION_VALUE) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const users = getAllUsers();
        return NextResponse.json({ users });
    } catch (error) {
        console.error('Error fetching users:', error);
        return NextResponse.json(
            { error: 'Failed to fetch users' },
            { status: 500 }
        );
    }
}
