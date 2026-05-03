'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, ShieldCheck, Eye } from 'lucide-react';

export default function Login() {
  const [roleContext, setRoleContext] = useState('user'); // 'user' or 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleDemoFill = () => {
    if (roleContext === 'user') {
      setEmail('rahul@student.com');
      setPassword('password123');
    } else {
      setEmail('priya@admin.com');
      setPassword('password123');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      router.push('/jobs');
    } else {
      const data = await res.json();
      setError(data.error || 'Login failed');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="mb-6">Sign In</h1>
        
        <label className="form-label text-muted" style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '12px' }}>I am a</label>
        <div className="flex gap-4 mb-4">
          <button 
            type="button"
            className={`btn btn-full ${roleContext === 'user' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setRoleContext('user')}
            style={{ padding: '12px' }}
          >
            <User size={18} /> Student/Employee
          </button>
          <button 
            type="button"
            className={`btn btn-full ${roleContext === 'admin' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setRoleContext('admin')}
            style={{ padding: '12px' }}
          >
            <ShieldCheck size={18} /> Admin
          </button>
        </div>

        <div className="flex mb-6" style={{ background: '#f8fafc', padding: '4px', borderRadius: '8px' }}>
          <div className="btn-full text-center py-2" style={{ background: 'white', borderRadius: '6px', fontWeight: 600, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>Sign In</div>
          <Link href="/register" className="btn-full text-center py-2 text-muted" style={{ fontWeight: 500 }}>Sign Up</Link>
        </div>

        {error && <div style={{ color: 'var(--danger)', marginBottom: '16px', fontSize: '14px', background: 'var(--danger-bg)', padding: '12px', borderRadius: '8px' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder={roleContext === 'user' ? "rahul@student.com" : "priya@admin.com"}
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <input 
                type="password" 
                className="form-input" 
                placeholder="••••••••"
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
              />
              <Eye size={18} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', cursor: 'pointer' }} />
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary btn-full btn-lg mt-4" style={{ padding: '14px' }}>
            Sign In
          </button>
        </form>

        <div className="text-center mt-6" style={{ fontSize: '14px' }}>
          New user? <Link href="/register" className="text-primary font-semibold">Create account</Link>
        </div>

        <div className="demo-box">
          <h3 className="font-semibold mb-2" style={{ fontSize: '14px' }}>Demo Credentials:</h3>
          <p className="text-sm mb-1"><strong>Student/Employee:</strong> rahul@student.com / password123</p>
          <p className="text-sm mb-4"><strong>Admin:</strong> priya@admin.com / password123</p>
          <button onClick={handleDemoFill} className="btn btn-outline btn-full" style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>
            <ShieldCheck size={16} /> Quick Login as {roleContext === 'user' ? 'Student/Employee' : 'Admin'}
          </button>
        </div>
      </div>
    </div>
  );
}
