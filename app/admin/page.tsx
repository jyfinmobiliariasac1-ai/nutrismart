import Link from 'next/link';
import type { CSSProperties } from 'react';

import { supabase } from '../../lib/supabaseClient';

type FoodRow = {
  id: number;
  code: string | null;
  base_code: string | null;
  variant_index: number | null;
  variant_label: string | null;
  variant_note: string | null;
  name: string;
  energy_kcal: number | null;
  energy_kj: number | null;
  water_g: number | null;
  protein_g: number | null;
  fat_g: number | null;
  carbs_total_g: number | null;
  carbs_available_g: number | null;
  fiber_g: number | null;
  calcium_mg: number | null;
  phosphorus_mg: number | null;
  iron_mg: number | null;
  zinc_mg: number | null;
  sodium_mg: number | null;
  potassium_mg: number | null;
  vitamin_a_ug: number | null;
  vitamin_c_mg: number | null;
  thiamine_mg: number | null;
  riboflavin_mg: number | null;
  niacin_mg: number | null;
  folic_acid_ug: number | null;
};

const nutrientColumns: Array<{ key: keyof FoodRow; label: string }> = [
  { key: 'energy_kcal', label: 'kcal' },
  { key: 'energy_kj', label: 'kJ' },
  { key: 'water_g', label: 'Agua' },
  { key: 'protein_g', label: 'Proteína' },
  { key: 'fat_g', label: 'Grasa' },
  { key: 'carbs_total_g', label: 'Carb. totales' },
  { key: 'carbs_available_g', label: 'Carb. disp.' },
  { key: 'fiber_g', label: 'Fibra' },
  { key: 'calcium_mg', label: 'Calcio' },
  { key: 'phosphorus_mg', label: 'Fósforo' },
  { key: 'iron_mg', label: 'Hierro' },
  { key: 'zinc_mg', label: 'Zinc' },
  { key: 'sodium_mg', label: 'Sodio' },
  { key: 'potassium_mg', label: 'Potasio' },
  { key: 'vitamin_a_ug', label: 'Vit. A' },
  { key: 'vitamin_c_mg', label: 'Vit. C' },
  { key: 'thiamine_mg', label: 'B1' },
  { key: 'riboflavin_mg', label: 'B2' },
  { key: 'niacin_mg', label: 'B3' },
  { key: 'folic_acid_ug', label: 'Ác. fólico' },
];

export default async function AdminPage() {
  const { data: foods } = await supabase
    .from('foods')
    .select(`id, code, base_code, variant_index, variant_label, variant_note, name, energy_kcal, energy_kj, water_g, protein_g, fat_g, carbs_total_g, carbs_available_g, fiber_g, calcium_mg, phosphorus_mg, iron_mg, zinc_mg, sodium_mg, potassium_mg, vitamin_a_ug, vitamin_c_mg, thiamine_mg, riboflavin_mg, niacin_mg, folic_acid_ug`)
    .order('base_code', { ascending: true })
    .order('variant_index', { ascending: true })
    .limit(80);

  const rows = (foods ?? []) as FoodRow[];
  const missingRows = rows.filter((food) =>
    nutrientColumns.some((column) => food[column.key] === null || food[column.key] === undefined),
  ).length;
  const variantGroups = new Map<string, number>();
  for (const row of rows) {
    const baseCode = row.base_code ?? row.code ?? 'sin-codigo';
    variantGroups.set(baseCode, (variantGroups.get(baseCode) ?? 0) + 1);
  }
  const repeatedCodeGroups = Array.from(variantGroups.values()).filter((count) => count > 1).length;

  return (
    <main style={mainStyle}>
      <section style={heroStyle}>
        <div>
          <p style={eyebrowStyle}>Panel web</p>
          <h1 style={{ margin: 0, fontSize: 34 }}>NutriSmart — Administración</h1>
          <p style={{ maxWidth: 760, lineHeight: 1.6 }}>
            Revisa alimentos cargados, detecta nutrientes faltantes y valida variantes con el mismo código oficial sin mezclar sus valores nutricionales.
          </p>
        </div>
        <Link href="/admin/users" style={primaryLinkStyle}>Gestionar usuarios</Link>
      </section>

      <section style={gridStyle}>
        <article style={cardStyle}>
          <span style={metricLabelStyle}>Alimentos revisados</span>
          <strong style={metricValueStyle}>{rows.length}</strong>
          <p style={mutedStyle}>Primeros 80 registros cargados en Supabase.</p>
        </article>
        <article style={cardStyle}>
          <span style={metricLabelStyle}>Con datos incompletos</span>
          <strong style={metricValueStyle}>{missingRows}</strong>
          <p style={mutedStyle}>No se deben inventar nutrientes faltantes; se muestran como no disponibles.</p>
        </article>
        <article style={cardStyle}>
          <span style={metricLabelStyle}>Códigos con variantes</span>
          <strong style={metricValueStyle}>{repeatedCodeGroups}</strong>
          <p style={mutedStyle}>Mismo código oficial, distintos registros internos por variante.</p>
        </article>
        <article style={cardStyle}>
          <span style={metricLabelStyle}>Acciones rápidas</span>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
            <Link href="/admin/users" style={secondaryLinkStyle}>Agregar usuario</Link>
            <a href="https://supabase.com/dashboard" style={secondaryLinkStyle}>Abrir Supabase</a>
          </div>
        </article>
      </section>

      <section style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ marginTop: 0 }}>Alimentos cargados</h2>
            <p style={mutedStyle}>Cada fila usa ID interno. El código oficial puede repetirse; la variante evita sobrescribir proteínas, energía y micronutrientes.</p>
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Código oficial</th>
                <th style={thStyle}>Base</th>
                <th style={thStyle}>Variante</th>
                <th style={thStyle}>Alimento</th>
                {nutrientColumns.map((column) => <th key={column.key} style={thStyle}>{column.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((food) => (
                <tr key={food.id}>
                  <td style={tdStyle}>{food.id}</td>
                  <td style={tdStyle}>{food.code ?? '—'}</td>
                  <td style={tdStyle}>{food.base_code ?? '—'}</td>
                  <td style={tdStyle}>{food.variant_label ?? (food.variant_index ? `Variante ${food.variant_index}` : '—')}</td>
                  <td style={tdStyle}>
                    <strong>{food.name}</strong>
                    {food.variant_note ? <p style={{ ...mutedStyle, margin: '4px 0 0' }}>{food.variant_note}</p> : null}
                  </td>
                  {nutrientColumns.map((column) => <td key={column.key} style={tdStyle}>{formatValue(food[column.key])}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

function formatValue(value: number | string | null | undefined) {
  if (value === null || value === undefined) return 'No reportado';
  if (typeof value === 'number') return Number.isInteger(value) ? value : value.toFixed(value >= 10 ? 1 : 2);
  return value;
}

const mainStyle: CSSProperties = { maxWidth: 1180, margin: '0 auto', padding: 24 };
const heroStyle: CSSProperties = { ...cardBase(), display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, background: '#dcedd2' };
const gridStyle: CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, margin: '18px 0' };
const cardStyle: CSSProperties = cardBase();
const eyebrowStyle: CSSProperties = { margin: 0, color: '#2f6f3e', fontWeight: 900, textTransform: 'uppercase' as const, letterSpacing: 1 };
const mutedStyle: CSSProperties = { color: '#56705c', lineHeight: 1.5 };
const metricLabelStyle: CSSProperties = { color: '#56705c', fontWeight: 800 };
const metricValueStyle: CSSProperties = { display: 'block', marginTop: 6, fontSize: 34, color: '#16351f' };
const primaryLinkStyle: CSSProperties = { color: '#ffffff', background: '#2f6f3e', padding: '12px 18px', borderRadius: 14, textDecoration: 'none', fontWeight: 900 };
const secondaryLinkStyle: CSSProperties = { color: '#2f6f3e', border: '1px solid #2f6f3e', padding: '10px 14px', borderRadius: 12, textDecoration: 'none', fontWeight: 800 };
const tableStyle: CSSProperties = { width: '100%', borderCollapse: 'collapse' as const, minWidth: 1900 };
const thStyle: CSSProperties = { textAlign: 'left' as const, padding: 12, background: '#dcedd2', borderBottom: '1px solid #c6d6c0', whiteSpace: 'nowrap' as const };
const tdStyle: CSSProperties = { padding: 12, borderBottom: '1px solid #e0e8dc', verticalAlign: 'top' as const };

function cardBase(): CSSProperties {
  return {
    background: '#ffffff',
    border: '1px solid #d8e1d2',
    borderRadius: 22,
    padding: 22,
    boxShadow: '0 12px 32px rgba(22, 53, 31, 0.06)',
  };
}