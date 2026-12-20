import React, { useEffect, useState } from 'react';
import { Lock, Mail, User, X } from 'lucide-react';

export type AuthMode = 'login' | 'signup';

interface AuthModalProps {
  mode: AuthMode | null;
  onModeChange: (mode: AuthMode) => void;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ mode, onModeChange, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setNotice(null);
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mode, onClose]);

  if (!mode) return null;

  const isSignup = mode === 'signup';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(
      'Backend autentikasi & verifikasi email/Lynk.id sedang disiapkan. Setelah terhubung, akunmu akan langsung sinkron dengan Dashboard Customer.',
    );
  };

  const handleGoogle = () => {
    setNotice(
      'Login dengan Google OAuth siap dihubungkan begitu provider backend (mis. Supabase / Firebase) diaktifkan.',
    );
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title" onClick={onClose}>
      <div className="modal-panel modal-panel--auth" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="mono" style={{ color: 'var(--muted)' }}>
              DAPCODE ACCOUNT
            </span>
            <h3 id="auth-modal-title" className="modal-title">
              {isSignup ? 'Buat Akun' : 'Masuk ke Akun'}
            </h3>
            <p className="modal-cat">
              {isSignup
                ? 'Daftar untuk menyimpan riwayat & akses produk yang kamu beli.'
                : 'Akses Dashboard Customer dan daftar source code yang terverifikasi.'}
            </p>
          </div>
          <button type="button" className="ibtn" onClick={onClose} aria-label="Tutup modal akun">
            <X size={18} />
          </button>
        </div>

        <div className="auth-switch" role="tablist" aria-label="Mode autentikasi">
          <button
            type="button"
            role="tab"
            aria-selected={!isSignup}
            className={!isSignup ? 'is-active' : ''}
            onClick={() => onModeChange('login')}
          >
            Masuk
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isSignup}
            className={isSignup ? 'is-active' : ''}
            onClick={() => onModeChange('signup')}
          >
            Daftar
          </button>
        </div>

        <button type="button" className="auth-google" onClick={handleGoogle}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#111111"
              d="M21.35 11.1h-9.18v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
            />
          </svg>
          <span>{isSignup ? 'Daftar dengan Google' : 'Masuk dengan Google'}</span>
        </button>

        <div className="auth-divider">
          <span>atau dengan email</span>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignup && (
            <label className="auth-field">
              <span>Nama Lengkap</span>
              <div className="auth-input">
                <User size={16} />
                <input
                  type="text"
                  placeholder="Nama kamu"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </label>
          )}
          <label className="auth-field">
            <span>Email</span>
            <div className="auth-input">
              <Mail size={16} />
              <input
                type="email"
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </label>
          <label className="auth-field">
            <span>Password</span>
            <div className="auth-input">
              <Lock size={16} />
              <input
                type="password"
                placeholder={isSignup ? 'Minimal 8 karakter' : 'Masukkan password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>
          </label>

          {notice && <div className="auth-notice">{notice}</div>}

          <button type="submit" className="btn" style={{ width: '100%' }}>
            {isSignup ? 'Buat Akun DapCode' : 'Masuk'}
          </button>
        </form>

        <p className="auth-foot">
          Pembelian lewat <strong>Lynk.id</strong> akan diverifikasi sesuai email akun ini dan otomatis
          muncul di <strong>Dashboard Customer</strong>.
        </p>
      </div>
    </div>
  );
};
