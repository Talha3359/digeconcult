import Database from 'better-sqlite3';
import path from 'path';
import bcrypt from 'bcryptjs';

const dbPath = path.join(process.cwd(), 'database', 'digeconcult.db');
const db = new Database(dbPath);

// Initialize database schema
export function initializeDatabase() {
    db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at DATETIME NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);
}

// User operations
export interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
}

export interface CreateUserData {
    name: string;
    email: string;
    password: string;
}

export function createUser(data: CreateUserData): User | null {
    try {
        const passwordHash = bcrypt.hashSync(data.password, 10);
        const stmt = db.prepare(
            'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)'
        );
        const result = stmt.run(data.name, data.email, passwordHash);

        const user = db.prepare('SELECT id, name, email, role, created_at FROM users WHERE id = ?')
            .get(result.lastInsertRowid) as User;

        return user;
    } catch (error) {
        console.error('Error creating user:', error);
        return null;
    }
}

export function getUserByEmail(email: string): (User & { password_hash: string }) | null {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email) as (User & { password_hash: string }) | null;
}

export function verifyPassword(password: string, hash: string): boolean {
    return bcrypt.compareSync(password, hash);
}

// Session operations
export function createSession(userId: number): string {
    const sessionId = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    const stmt = db.prepare('INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)');
    stmt.run(sessionId, userId, expiresAt.toISOString());

    return sessionId;
}

export function getSessionUser(sessionId: string): User | null {
    const stmt = db.prepare(`
    SELECT u.id, u.name, u.email, u.role, u.created_at
    FROM users u
    JOIN sessions s ON u.id = s.user_id
    WHERE s.id = ? AND s.expires_at > datetime('now')
  `);

    return stmt.get(sessionId) as User | null;
}

export function deleteSession(sessionId: string): void {
    const stmt = db.prepare('DELETE FROM sessions WHERE id = ?');
    stmt.run(sessionId);
}

// Admin: get all users without password
export function getAllUsers(): User[] {
    const stmt = db.prepare('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
    return stmt.all() as User[];
}

// Initialize database on import
initializeDatabase();

export default db;
