import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'likes.json');

// Helper to read DB
function getLikesDB() {
    if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, JSON.stringify({}));
    }
    try {
        const data = fs.readFileSync(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (e) {
        return {};
    }
}

// Helper to write DB
function saveLikesDB(data: Record<string, number>) {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    const db = getLikesDB();

    if (!slug) {
        return NextResponse.json(db);
    }

    // Default random start if not exists
    let count = db[slug];
    if (!count) {
        // detailed seed based on slug char code sum to be deterministic but "random"
        const seed = slug.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
        count = 100 + (seed % 500);
        // Don't write yet, only on first like interaction or explicit save? 
        // Actually, better to just return it.
    }

    return NextResponse.json({ count });
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { slug } = body;

        if (!slug) return NextResponse.json({ error: 'Missing slug' }, { status: 400 });

        const db = getLikesDB();

        let count = db[slug] || 0;
        if (count === 0) {
            const seed = slug.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
            count = 100 + (seed % 500);
        }

        db[slug] = count + 1;
        saveLikesDB(db);

        return NextResponse.json({ count: db[slug] });
    } catch {
        return NextResponse.json({ error: 'Internal Error' }, { status: 500 });
    }
}
