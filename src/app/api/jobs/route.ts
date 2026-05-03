import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import db from '@/lib/db';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('q') || '';
  
  let jobs;
  if (search) {
    jobs = db.prepare('SELECT jobs.*, users.name as posted_by_name FROM jobs JOIN users ON jobs.posted_by = users.id WHERE title LIKE ? OR company LIKE ? ORDER BY created_at DESC').all(`%${search}%`, `%${search}%`);
  } else {
    jobs = db.prepare('SELECT jobs.*, users.name as posted_by_name FROM jobs JOIN users ON jobs.posted_by = users.id ORDER BY created_at DESC').all();
  }
  
  return NextResponse.json({ jobs });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
  }

  try {
    const { title, company, location, type, description, salary, experience } = await req.json();

    if (!title || !company || !location || !type || !description) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const result = db.prepare(
      'INSERT INTO jobs (title, company, location, type, description, salary, experience, posted_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    ).run(title, company, location, type, description, salary || '₹8,00,000', experience || 'Entry Level', session.id);

    return NextResponse.json({ message: 'Job created successfully', id: result.lastInsertRowid });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
