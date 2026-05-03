'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, ShieldCheck, Eye } from 'lucide-react';

export default function Register() {
  const [roleContext, setRoleContext] = useState('user'); // 'user' or 'admin'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role: roleContext }),
    });

    if (res.ok) {
      router.push('/jobs');
    } else {
      const data = await res.json();
      setError(data.error || 'Registration failed');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="mb-6">Sign Up</h1>
        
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
          <Link href="/login" className="btn-full text-center py-2 text-muted" style={{ fontWeight: 500 }}>Sign In</Link>
          <div className="btn-full text-center py-2" style={{ background: 'white', borderRadius: '6px', fontWeight: 600, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>Sign Up</div>
        </div>

        {error && <div style={{ color: 'var(--danger)', marginBottom: '16px', fontSize: '14px', background: 'var(--danger-bg)', padding: '12px', borderRadius: '8px' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g. Rahul Sharma"
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
            />
          </div>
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
                minLength={6}
              />
              <Eye size={18} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', cursor: 'pointer' }} />
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary btn-full btn-lg mt-4" style={{ padding: '14px' }}>
            Create Account
          </button>
        </form>

        <div className="text-center mt-6" style={{ fontSize: '14px' }}>
          Already have an account? <Link href="/login" className="text-primary font-semibold">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
