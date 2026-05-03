'use client';

import { useState, useEffect } from 'react';
import { Search, Briefcase, Users, Plus, Pencil, Trash2, MapPin, DollarSign, Calendar, Clock, Building, Flame, CheckCircle2 } from 'lucide-react';

export default function Jobs() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  
  // Search state
  const [keyword, setKeyword] = useState('');
  
  // Admin form state
  const [showPostForm, setShowPostForm] = useState(false);
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('Full-time');
  const [description, setDescription] = useState('');
  const [baseSalary, setBaseSalary] = useState('₹8,00,000 - ₹12,00,000');
  const [experience, setExperience] = useState('2-4 Years');

  const fetchJobs = async (query = '') => {
    const res = await fetch(`/api/jobs${query ? `?q=${query}` : ''}`);
    const data = await res.json();
    setJobs(data.jobs || []);
  };

  const fetchApplications = async () => {
    const res = await fetch(`/api/applications`);
    const data = await res.json();
    setApplications(data.applications || []);
  };

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          setUser(data.user);
          fetchJobs();
          fetchApplications();
        } else {
          window.location.href = '/login';
        }
      });
  }, []);

  const handleApply = async (jobId: string) => {
    const res = await fetch(`/api/jobs/${jobId}/apply`, { method: 'POST' });
    if (res.ok) {
      fetchApplications();
    } else {
      const data = await res.json();
      alert(data.error || 'Failed to apply');
    }
  };

  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, company, location, type, description, salary: baseSalary, experience }),
    });

    if (res.ok) {
      setShowPostForm(false);
      setTitle(''); setCompany(''); setLocation(''); setDescription('');
      fetchJobs();
    } else {
      const data = await res.json();
      alert(data.error || 'Failed to post job');
    }
  };

  const isApplied = (jobId: string) => {
    return applications.some(app => app.job_id === jobId);
  };

  if (!user) return <div className="auth-wrapper"><div className="text-center">Loading...</div></div>;

  return (
    <div className="container">
      {user.role === 'admin' ? (
        <>
          {/* Admin Dashboard */}
          <div className="stats-grid">
            <div className="card stat-card" style={{ marginBottom: 0 }}>
              <div className="stat-icon blue"><Briefcase size={24} /></div>
              <div>
                <h2 style={{ fontSize: '24px' }}>{jobs.filter(j => j.posted_by === user.id).length}</h2>
                <div className="text-muted text-sm">Jobs Posted By You</div>
              </div>
            </div>
            <div className="card stat-card" style={{ marginBottom: 0 }}>
              <div className="stat-icon green"><Users size={24} /></div>
              <div>
                <h2 style={{ fontSize: '24px' }}>{applications.length}</h2>
                <div className="text-muted text-sm">Total Applications</div>
              </div>
            </div>
            <div className="card stat-card justify-between" style={{ marginBottom: 0 }}>
              <div>
                <h3 className="font-semibold text-main mb-1">Recruit & Hire</h3>
                <div className="text-muted text-xs">Post new open positions to attract talent.</div>
              </div>
              <button className="btn btn-primary" onClick={() => setShowPostForm(!showPostForm)}>
                <Plus size={18} /> Post New Job
              </button>
            </div>
          </div>

          {showPostForm && (
            <div className="card" style={{ border: '2px solid var(--primary)' }}>
              <h2 className="mb-4">Post a New Job</h2>
              <form onSubmit={handlePostJob}>
                <div className="flex gap-4 mb-4">
                  <div className="form-group w-full mb-0">
                    <label className="form-label">Job Title</label>
                    <input type="text" className="form-input" required value={title} onChange={e => setTitle(e.target.value)} />
                  </div>
                  <div className="form-group w-full mb-0">
                    <label className="form-label">Company</label>
                    <input type="text" className="form-input" required value={company} onChange={e => setCompany(e.target.value)} />
                  </div>
                </div>
                <div className="flex gap-4 mb-4">
                  <div className="form-group w-full mb-0">
                    <label className="form-label">Location</label>
                    <input type="text" className="form-input" required value={location} onChange={e => setLocation(e.target.value)} />
                  </div>
                  <div className="form-group w-full mb-0">
                    <label className="form-label">Job Type</label>
                    <select className="form-input" value={type} onChange={e => setType(e.target.value)}>
                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Contract</option>
                      <option>Remote</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-4 mb-4">
                  <div className="form-group w-full mb-0">
                    <label className="form-label">Salary (INR)</label>
                    <input type="text" className="form-input" required placeholder="e.g. ₹15,00,000 - ₹20,00,000" value={baseSalary} onChange={e => setBaseSalary(e.target.value)} />
                  </div>
                  <div className="form-group w-full mb-0">
                    <label className="form-label">Experience</label>
                    <input type="text" className="form-input" required placeholder="e.g. 3-5 Years" value={experience} onChange={e => setExperience(e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea className="form-input" required rows={3} value={description} onChange={e => setDescription(e.target.value)}></textarea>
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="btn btn-primary">Publish Job</button>
                  <button type="button" className="btn btn-outline" onClick={() => setShowPostForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          <h3 className="mb-4 mt-8">Active Job Postings</h3>
          {jobs.filter(j => j.posted_by === user.id).map(job => (
            <div key={job.id} className="card job-item">
              <div className="flex flex-col">
                <div className="flex gap-2 mb-2">
                  <span className="badge badge-blue">{job.type}</span>
                  <span className="badge badge-gray">{job.location.includes('Remote') ? 'REMOTE' : 'ON-SITE'}</span>
                </div>
                <h3 className="mb-1">{job.title}</h3>
                <div className="job-meta text-sm">
                  <div className="job-meta-item"><Building size={16} /> {job.company}</div>
                  <div className="job-meta-item"><MapPin size={16} /> {job.location}</div>
                </div>
                <div className="job-meta text-xs mt-2" style={{ gap: '1.5rem' }}>
                  <div className="job-meta-item"><Briefcase size={14} style={{color: '#8b5cf6'}} /> Experience: {job.experience}</div>
                  <div className="job-meta-item"><DollarSign size={14} style={{color: '#f59e0b'}} /> Base: {job.salary}</div>
                  <div className="job-meta-item"><Calendar size={14} style={{color: '#3b82f6'}} /> {new Date(job.created_at).toLocaleDateString()}</div>
                </div>
              </div>
              <div className="flex gap-3 job-actions mt-4 md:mt-0 items-center h-full">
                <button className="btn btn-ghost text-primary" style={{ padding: '8px', color: '#8b5cf6' }}>
                  <Pencil size={18} /> Edit
                </button>
                <button className="btn btn-ghost text-danger" style={{ padding: '8px', color: '#ef4444' }}>
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </>
      ) : (
        <>
          {/* User Dashboard */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="mb-1">Available Job Openings</h1>
              <p className="text-muted">Discover your next dream career opportunity.</p>
            </div>
            <div className="badge" style={{ background: '#fff1f2', color: '#e11d48', padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
              <Flame size={16} className="mr-2" style={{ fill: '#e11d48' }} /> {jobs.length} Opportunities live
            </div>
          </div>

          <div className="filters-row">
            <div>
              <label className="form-label text-xs text-muted mb-1 uppercase tracking-wider font-bold">Search Keywords</label>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input type="text" className="form-input" style={{ paddingLeft: '2rem' }} placeholder="Role, Company, Description..." value={keyword} onChange={(e) => { setKeyword(e.target.value); fetchJobs(e.target.value); }} />
              </div>
            </div>
            <div>
              <label className="form-label text-xs text-muted mb-1 uppercase tracking-wider font-bold">Work Setup</label>
              <select className="form-input"><option>All Setups</option><option>Remote</option><option>On-site</option></select>
            </div>
            <div>
              <label className="form-label text-xs text-muted mb-1 uppercase tracking-wider font-bold">Type</label>
              <select className="form-input"><option>All Job Types</option><option>Full-time</option><option>Contract</option></select>
            </div>
            <div>
              <label className="form-label text-xs text-muted mb-1 uppercase tracking-wider font-bold">Experience Level</label>
              <select className="form-input"><option>All Levels</option><option>Entry Level</option><option>Senior</option></select>
            </div>
          </div>

          {jobs.map(job => {
            const applied = isApplied(job.id);
            return (
              <div key={job.id} className="card job-item">
                <div className="flex flex-col">
                  <div className="flex gap-2 mb-2">
                    <span className="badge badge-blue">{job.type.toUpperCase()}</span>
                    <span className="badge badge-gray">{job.location.includes('Remote') ? 'REMOTE' : 'ON-SITE'}</span>
                  </div>
                  <h3 className="mb-1">{job.title}</h3>
                  <div className="job-meta text-sm">
                    <div className="job-meta-item"><Building size={16} /> {job.company}</div>
                    <div className="job-meta-item"><MapPin size={16} /> {job.location}</div>
                  </div>
                  <div className="job-meta text-xs mt-2" style={{ gap: '1.5rem' }}>
                    <div className="job-meta-item"><Briefcase size={14} style={{color: '#8b5cf6'}} /> Experience: {job.experience}</div>
                    <div className="job-meta-item"><DollarSign size={14} style={{color: '#f59e0b'}} /> Base: {job.salary}</div>
                    <div className="job-meta-item"><Calendar size={14} style={{color: '#3b82f6'}} /> Posted {new Date(job.created_at).toLocaleDateString()}</div>
                  </div>
                </div>
                <div className="flex gap-3 job-actions mt-4 md:mt-0 items-center h-full">
                  <button className="btn btn-outline" style={{ fontSize: '13px' }}>Read Details</button>
                  {applied ? (
                    <button className="btn" style={{ background: '#ecfdf5', color: '#059669', fontSize: '13px', border: '1px solid #a7f3d0' }}>
                      <CheckCircle2 size={16} /> Already Applied
                    </button>
                  ) : (
                    <button onClick={() => handleApply(job.id)} className="btn btn-primary" style={{ fontSize: '13px' }}>
                      Apply Now
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </>
      )}
    </div>
  );
}
