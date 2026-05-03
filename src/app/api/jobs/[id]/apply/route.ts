import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import db from '@/lib/db';

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: jobId } = await params;

  try {
    const existingApplication = db.prepare('SELECT * FROM applications WHERE job_id = ? AND user_id = ?').get(jobId, session.id);
    if (existingApplication) {
      return NextResponse.json({ error: 'You have already applied for this job' }, { status: 400 });
    }

    db.prepare('INSERT INTO applications (job_id, user_id) VALUES (?, ?)').run(jobId, session.id);

    return NextResponse.json({ message: 'Application submitted successfully' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
