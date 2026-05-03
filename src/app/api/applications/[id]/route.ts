import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import db from '@/lib/db';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const { status } = await req.json();

    if (!['pending', 'reviewed', 'accepted', 'rejected'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    // Ensure the application belongs to a job posted by this admin
    const application = db.prepare(`
      SELECT applications.id 
      FROM applications 
      JOIN jobs ON applications.job_id = jobs.id 
      WHERE applications.id = ? AND jobs.posted_by = ?
    `).get(id, session.id);

    if (!application) {
      return NextResponse.json({ error: 'Application not found or unauthorized' }, { status: 404 });
    }

    db.prepare('UPDATE applications SET status = ? WHERE id = ?').run(status, id);

    return NextResponse.json({ message: 'Status updated successfully' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
