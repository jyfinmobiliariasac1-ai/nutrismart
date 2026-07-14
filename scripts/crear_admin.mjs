import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

function readEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const env = {};
  const content = fs.readFileSync(filePath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const clean = line.trim();
    if (!clean || clean.startsWith('#') || !clean.includes('=')) continue;
    const [key, ...rest] = clean.split('=');
    env[key.trim()] = rest.join('=').trim().replace(/^"|"$/g, '');
  }
  return env;
}

const env = {
  ...readEnvFile(path.resolve(process.cwd(), '.env.local')),
  ...process.env,
};

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL || env.SUPABASE_URL;
const serviceRoleKey = env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error('Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en admin_web/.env.local');
  process.exit(1);
}

const [emailArg, passwordArg, fullNameArg, planArg] = process.argv.slice(2);
const email = emailArg || 'admin@nutriperu.pe';
const password = passwordArg || 'Admin123456*';
const fullName = fullNameArg || 'Administrador NutriPerú';
const plan = planArg || 'premium';

if (password.length < 6) {
  console.error('La contraseña debe tener mínimo 6 caracteres.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: listData, error: listError } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
if (listError) {
  console.error('No se pudo listar usuarios:', listError.message);
  process.exit(1);
}

const existing = listData.users.find((user) => user.email?.toLowerCase() === email.toLowerCase());

if (existing) {
  const { error } = await supabase.auth.admin.updateUserById(existing.id, {
    password,
    email_confirm: true,
    user_metadata: {
      ...existing.user_metadata,
      full_name: fullName,
      role: 'admin',
      plan,
      is_active: true,
      status: 'active',
    },
  });
  if (error) {
    console.error('No se pudo actualizar el admin:', error.message);
    process.exit(1);
  }
  const { error: profileError } = await supabase
    .from('user_profiles')
    .upsert({ id: existing.id, full_name: fullName, role: 'admin', plan, is_active: true }, { onConflict: 'id' });

  if (profileError) {
    console.error('El usuario fue actualizado, pero no se pudo actualizar el perfil:', profileError.message);
    process.exit(1);
  }

  console.log(`Admin actualizado: ${email}`);
  console.log(`Contraseña temporal: ${password}`);
  console.log(`Plan: ${plan}`);
  process.exit(0);
}

const { data: createdData, error } = await supabase.auth.admin.createUser({
  email,
  password,
  email_confirm: true,
  user_metadata: {
    full_name: fullName,
    role: 'admin',
    plan,
    is_active: true,
    status: 'active',
  },
});

if (error) {
  console.error('No se pudo crear el admin:', error.message);
  process.exit(1);
}

if (createdData.user) {
  const { error: profileError } = await supabase
    .from('user_profiles')
    .upsert({ id: createdData.user.id, full_name: fullName, role: 'admin', plan, is_active: true }, { onConflict: 'id' });

  if (profileError) {
    console.error('El usuario fue creado, pero no se pudo crear el perfil:', profileError.message);
    process.exit(1);
  }
}

console.log(`Admin creado: ${email}`);
console.log(`Contraseña temporal: ${password}`);
console.log(`Plan: ${plan}`);
