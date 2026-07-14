import Link from 'next/link';
import type { CSSProperties } from 'react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header
        style={{
          borderBottom: '1px solid #d8e1d2',
          background: '#ffffff',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <nav
          style={{
            maxWidth: 1180,
            margin: '0 auto',
            padding: '16px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Link
              href="/admin"
              style={{ color: '#16351f', textDecoration: 'none', fontWeight: 900, fontSize: 20 }}
            >
              NutriSmart Admin
            </Link>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                textTransform: 'uppercase' as const,
                letterSpacing: 1,
                color: '#2f6f3e',
                background: '#dcedd2',
                padding: '4px 10px',
                borderRadius: 10,
              }}
            >
              Panel interno
            </span>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <Link href="/" style={linkStyle} title="Ver landing page pública">
              🏠 Landing
            </Link>
            <Link href="/admin" style={linkStyle}>
              Dashboard
            </Link>
            <Link href="/admin/users" style={linkStyle}>
              Usuarios
            </Link>
          </div>
        </nav>
      </header>
      {children}
    </>
  );
}

const linkStyle: CSSProperties = {
  color: '#2f6f3e',
  textDecoration: 'none',
  fontWeight: 700,
};