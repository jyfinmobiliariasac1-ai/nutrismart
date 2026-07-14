import { revalidatePath } from 'next/cache';
import Link from 'next/link';
import type { CSSProperties } from 'react';

import { hasSupabaseAdmin, supabaseAdmin } from '../../../lib/supabaseAdmin';

type AdminProfile = {
  id: string;
  full_name: string | null;
  role: string | null;
  plan: string | null;
  is_active: boolean | null;
};

function normalizeRole(value: FormDataEntryValue | string | null | undefined) {
  return String(value ?? 'user').toLowerCase() === 'admin' ? 'admin' : 'user';
}

function normalizePlan(value: FormDataEntryValue | string | null | undefined, role: string) {
  if (role === 'admin') return 'premium';
  const plan = String(value ?? 'gratuito').toLowerCase();
  if (plan === 'basico' || plan === 'premium') return plan;
  return 'gratuito';
}

async function createUser(formData: FormData) {
  'use server';

  if (!supabaseAdmin) {
    throw new Error('Falta SUPABASE_SERVICE_ROLE_KEY en admin_web/.env.local.');
  }

  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '').trim();
  const fullName = String(formData.get('full_name') ?? '').trim();
  const role = normalizeRole(formData.get('role'));
  const plan = normalizePlan(formData.get('plan'), role);

  if (!email || !password) throw new Error('Correo y contraseña son obligatorios.');

  const { data: createdUserData, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: {
      full_name: fullName,
      role,
      plan,
      is_active: true,
      status: 'active',
    },
  });

  if (error) throw new Error(error.message);

  if (createdUserData.user) {
    const { error: profileError } = await supabaseAdmin.from('user_profiles').upsert(
      {
        id: createdUserData.user.id,
        full_name: fullName,
        role,
        plan,
        is_active: true,
      },
      { onConflict: 'id' },
    );
    if (profileError) throw new Error(profileError.message);
  }

  revalidatePath('/admin/users');
}

async function updateUser(formData: FormData) {
  'use server';

  if (!supabaseAdmin) throw new Error('Falta SUPABASE_SERVICE_ROLE_KEY.');

  const userId = String(formData.get('user_id') ?? '').trim();
  const fullName = String(formData.get('full_name') ?? '').trim();
  const role = normalizeRole(formData.get('role'));
  const plan = normalizePlan(formData.get('plan'), role);
  const password = String(formData.get('password') ?? '').trim();

  if (!userId) throw new Error('Falta el ID del usuario.');

  const { data: existingData, error: getError } = await supabaseAdmin.auth.admin.getUserById(userId);
  if (getError || !existingData.user) throw new Error(getError?.message ?? 'Usuario no encontrado.');

  const payload: Record<string, unknown> = {
    user_metadata: {
      ...(existingData.user.user_metadata ?? {}),
      full_name: fullName,
      role,
      plan,
      is_active: existingData.user.user_metadata?.is_active ?? true,
      status: existingData.user.user_metadata?.status ?? 'active',
    },
  };
  if (password) payload.password = password;

  const { error } = await supabaseAdmin.auth.admin.updateUserById(userId, payload as any);
  if (error) throw new Error(error.message);

  const { error: profileError } = await supabaseAdmin.from('user_profiles').upsert(
    {
      id: userId,
      full_name: fullName,
      role,
      plan,
    },
    { onConflict: 'id' },
  );
  if (profileError) throw new Error(profileError.message);

  revalidatePath('/admin/users');
}

async function setUserActive(formData: FormData) {
  'use server';

  if (!supabaseAdmin) throw new Error('Falta SUPABASE_SERVICE_ROLE_KEY.');

  const userId = String(formData.get('user_id') ?? '').trim();
  const isActive = String(formData.get('is_active') ?? '') === 'true';
  if (!userId) throw new Error('Falta el ID del usuario.');

  const { data: existingData, error: getError } = await supabaseAdmin.auth.admin.getUserById(userId);
  if (getError || !existingData.user) throw new Error(getError?.message ?? 'Usuario no encontrado.');

  const metadata = existingData.user.user_metadata ?? {};
  const role = normalizeRole(String(metadata.role ?? 'user'));
  const plan = normalizePlan(String(metadata.plan ?? 'gratuito'), role);
  const payload: Record<string, unknown> = {
    user_metadata: {
      ...metadata,
      role,
      plan,
      is_active: isActive,
      status: isActive ? 'active' : 'inactive',
    },
  };

  const { error } = await supabaseAdmin.auth.admin.updateUserById(userId, payload as any);
  if (error) throw new Error(error.message);

  const { error: profileError } = await supabaseAdmin
    .from('user_profiles')
    .update({ is_active: isActive })
    .eq('id', userId);
  if (profileError) throw new Error(profileError.message);

  revalidatePath('/admin/users');
}

export default async function UsersPage() {
  if (!hasSupabaseAdmin || !supabaseAdmin) {
    return (
      <main style={mainStyle}>
        <section style={cardStyle}>
          <h1>Usuarios</h1>
          <p style={mutedStyle}>
            Para agregar, modificar o desactivar usuarios debes configurar la clave privada de servicio en <strong>admin_web/.env.local</strong>.
          </p>
          <pre style={codeStyle}>SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key</pre>
          <p style={mutedStyle}>No uses esa clave en Flutter ni con NEXT_PUBLIC_.</p>
          <Link href="/" style={secondaryLinkStyle}>Volver al dashboard</Link>
        </section>
      </main>
    );
  }

  const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 100 });
  const users = data?.users ?? [];
  const userIds = users.map((user) => user.id);
  const { data: profiles } = await supabaseAdmin
    .from('user_profiles')
    .select('id, full_name, role, plan, is_active')
    .in('id', userIds);

  const profileById = new Map<string, AdminProfile>((profiles ?? []).map((profile) => [profile.id, profile as AdminProfile]));
  const activeCount = users.filter((user) => {
    const profile = profileById.get(user.id);
    return profile?.is_active !== false && user.user_metadata?.is_active !== false && user.user_metadata?.status !== 'inactive';
  }).length;

  return (
    <main style={mainStyle}>
      <section style={heroStyle}>
        <div>
          <p style={eyebrowStyle}>Administración Premium</p>
          <h1 style={{ margin: 0, fontSize: 32 }}>Gestión de usuarios</h1>
          <p style={mutedStyle}>Agrega usuarios, modifica rol o plan, y desactiva cuentas desde el panel administrativo.</p>
        </div>
        <Link href="/" style={secondaryLinkStyle}>Dashboard</Link>
      </section>

      <section style={gridStyle}>
        <article style={cardStyle}>
          <h2 style={{ marginTop: 0 }}>Agregar usuario</h2>
          <form action={createUser} style={{ display: 'grid', gap: 12 }}>
            <label style={labelStyle}>Nombre completo<input name="full_name" placeholder="Ej. Juan Pérez" style={inputStyle} /></label>
            <label style={labelStyle}>Correo<input name="email" type="email" placeholder="usuario@correo.com" required style={inputStyle} /></label>
            <label style={labelStyle}>Contraseña temporal<input name="password" type="password" minLength={6} placeholder="mínimo 6 caracteres" required style={inputStyle} /></label>
            <label style={labelStyle}>Rol<select name="role" defaultValue="user" style={inputStyle}><option value="user">Usuario común</option><option value="admin">Administrador</option></select></label>
            <label style={labelStyle}>Plan<select name="plan" defaultValue="gratuito" style={inputStyle}><option value="gratuito">Gratuito</option><option value="basico">Básico</option><option value="premium">Premium</option></select></label>
            <button type="submit" style={buttonStyle}>Crear usuario</button>
            <p style={mutedStyle}>Si eliges rol Administrador, el sistema lo deja automáticamente con plan Premium.</p>
          </form>
        </article>

        <article style={cardStyle}>
          <h2 style={{ marginTop: 0 }}>Resumen</h2>
          <strong style={metricValueStyle}>{users.length}</strong>
          <p style={mutedStyle}>Usuarios listados desde Supabase Auth.</p>
          <strong style={metricValueSmallStyle}>{activeCount} activos</strong>
          <p style={mutedStyle}>Los desactivados quedan marcados como inactive.</p>
          {error && <p style={{ color: '#a83232' }}>Error: {error.message}</p>}
        </article>
      </section>

      <section style={cardStyle}>
        <h2 style={{ marginTop: 0 }}>Usuarios existentes</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Modificar</th>
                <th style={thStyle}>Estado</th>
                <th style={thStyle}>Creado</th>
                <th style={thStyle}>Último acceso</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const profile = profileById.get(user.id);
                const role = normalizeRole(profile?.role ?? user.user_metadata?.role);
                const plan = normalizePlan(profile?.plan ?? user.user_metadata?.plan, role);
                const isActive = profile?.is_active !== false && user.user_metadata?.is_active !== false && user.user_metadata?.status !== 'inactive';
                const fullName = String(profile?.full_name ?? user.user_metadata?.full_name ?? '');

                return (
                  <tr key={user.id}>
                    <td style={tdStyle}>
                      <strong>{user.email ?? 'Sin email'}</strong>
                      <br />
                      <span style={mutedStyle}>{role === 'admin' ? 'Administrador • Premium' : `${formatPlan(plan)} • Usuario común`}</span>
                    </td>
                    <td style={tdStyle}>
                      <form action={updateUser} style={rowFormStyle}>
                        <input type="hidden" name="user_id" value={user.id} />
                        <input name="full_name" defaultValue={fullName} placeholder="Nombre" style={smallInputStyle} />
                        <select name="role" defaultValue={role} style={smallInputStyle}><option value="user">Usuario</option><option value="admin">Admin</option></select>
                        <select name="plan" defaultValue={plan} style={smallInputStyle}><option value="gratuito">Gratuito</option><option value="basico">Básico</option><option value="premium">Premium</option></select>
                        <input name="password" type="password" minLength={6} placeholder="Nueva clave opcional" style={smallInputStyle} />
                        <button type="submit" style={miniButtonStyle}>Guardar</button>
                      </form>
                    </td>
                    <td style={tdStyle}>
                      <span style={isActive ? activeBadgeStyle : inactiveBadgeStyle}>{isActive ? 'Activo' : 'Desactivado'}</span>
                      <form action={setUserActive} style={{ marginTop: 10 }}>
                        <input type="hidden" name="user_id" value={user.id} />
                        <input type="hidden" name="is_active" value={String(!isActive)} />
                        <button type="submit" style={isActive ? dangerButtonStyle : miniButtonStyle}>{isActive ? 'Desactivar' : 'Activar'}</button>
                      </form>
                    </td>
                    <td style={tdStyle}>{formatDate(user.created_at)}</td>
                    <td style={tdStyle}>{formatDate(user.last_sign_in_at)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

function formatPlan(value: string) {
  if (value === 'basico') return 'Básico';
  if (value === 'premium') return 'Premium';
  return 'Gratuito';
}

function formatDate(value?: string | null) {
  if (!value) return '—';
  return new Date(value).toLocaleString('es-PE');
}

const mainStyle: CSSProperties = { maxWidth: 1180, margin: '0 auto', padding: 24 };
const heroStyle: CSSProperties = { ...cardBase(), display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, background: '#dcedd2', marginBottom: 18 };
const gridStyle: CSSProperties = { display: 'grid', gridTemplateColumns: 'minmax(320px, 1.3fr) minmax(260px, 0.7fr)', gap: 16, marginBottom: 18 };
const cardStyle: CSSProperties = cardBase();
const eyebrowStyle: CSSProperties = { margin: 0, color: '#2f6f3e', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1 };
const mutedStyle: CSSProperties = { color: '#56705c', lineHeight: 1.5 };
const labelStyle: CSSProperties = { display: 'grid', gap: 6, color: '#16351f', fontWeight: 800 };
const inputStyle: CSSProperties = { padding: '12px 14px', borderRadius: 12, border: '1px solid #c6d6c0', fontSize: 15 };
const smallInputStyle: CSSProperties = { padding: '9px 10px', borderRadius: 10, border: '1px solid #c6d6c0', fontSize: 14, minWidth: 130 };
const buttonStyle: CSSProperties = { border: 0, borderRadius: 14, padding: '13px 16px', background: '#2f6f3e', color: '#fff', fontWeight: 900, cursor: 'pointer' };
const miniButtonStyle: CSSProperties = { border: 0, borderRadius: 10, padding: '9px 12px', background: '#2f6f3e', color: '#fff', fontWeight: 900, cursor: 'pointer' };
const dangerButtonStyle: CSSProperties = { ...miniButtonStyle, background: '#a83232' };
const secondaryLinkStyle: CSSProperties = { color: '#2f6f3e', border: '1px solid #2f6f3e', padding: '10px 14px', borderRadius: 12, textDecoration: 'none', fontWeight: 800 };
const metricValueStyle: CSSProperties = { display: 'block', marginTop: 6, fontSize: 42, color: '#16351f' };
const metricValueSmallStyle: CSSProperties = { display: 'block', marginTop: 14, fontSize: 24, color: '#16351f' };
const codeStyle: CSSProperties = { background: '#eef4ea', padding: 14, borderRadius: 12, overflowX: 'auto' };
const rowFormStyle: CSSProperties = { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' };
const tableStyle: CSSProperties = { width: '100%', borderCollapse: 'collapse', minWidth: 980 };
const thStyle: CSSProperties = { textAlign: 'left', padding: 12, background: '#dcedd2', borderBottom: '1px solid #c6d6c0' };
const tdStyle: CSSProperties = { padding: 12, borderBottom: '1px solid #e0e8dc', verticalAlign: 'top' };
const activeBadgeStyle: CSSProperties = { display: 'inline-block', padding: '6px 10px', borderRadius: 999, background: '#dcedd2', color: '#1f5f31', fontWeight: 900 };
const inactiveBadgeStyle: CSSProperties = { display: 'inline-block', padding: '6px 10px', borderRadius: 999, background: '#f7d8d8', color: '#8a1f1f', fontWeight: 900 };

function cardBase(): CSSProperties {
  return {
    background: '#ffffff',
    border: '1px solid #d8e1d2',
    borderRadius: 22,
    padding: 22,
    boxShadow: '0 12px 32px rgba(22, 53, 31, 0.06)',
  };
}
