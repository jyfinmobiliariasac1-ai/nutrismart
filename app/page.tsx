'use client';

import type { CSSProperties } from 'react';

const colors = {
  green950: '#16351f',
  green800: '#2f6f3e',
  green600: '#3d8f4e',
  green200: '#dcedd2',
  green100: '#eaf3e5',
  bg: '#f6f8f3',
  white: '#ffffff',
  muted: '#56705c',
  outline: '#d8e1d2',
  gold: '#c7852c',
  goldLight: '#f5e6c8',
};

const container: CSSProperties = {
  maxWidth: 1180,
  margin: '0 auto',
  padding: '0 24px',
};

const sectionStyle: CSSProperties = {
  ...container,
  paddingTop: 80,
  paddingBottom: 80,
};

const cardBase: CSSProperties = {
  background: colors.white,
  border: `1px solid ${colors.outline}`,
  borderRadius: 22,
  padding: 28,
  boxShadow: '0 12px 32px rgba(22, 53, 31, 0.06)',
};

const chipStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  fontSize: 12,
  fontWeight: 700,
  textTransform: 'uppercase' as const,
  letterSpacing: 1.2,
  color: colors.green800,
  background: colors.green200,
  padding: '6px 14px',
  borderRadius: 30,
};

const primaryBtn: CSSProperties = {
  display: 'inline-block',
  color: colors.white,
  background: colors.green800,
  padding: '14px 28px',
  borderRadius: 16,
  textDecoration: 'none',
  fontWeight: 800,
  fontSize: 16,
  border: 'none',
  cursor: 'pointer',
  textAlign: 'center' as const,
};

const secondaryBtn: CSSProperties = {
  ...primaryBtn,
  color: colors.green800,
  background: colors.white,
  border: `2px solid ${colors.green800}`,
};

export default function LandingPage() {
  return (
    <>
      <Nav />
      <Hero />
      <Features />
      <HowItWorks />
      <Plans />
      <PaymentSection />
      <DownloadSection />
      <Affiliates />
      <Faq />
      <FinalCta />
      <Footer />
    </>
  );
}

function Nav() {
  const link = (href: string, label: string) => (
    <a href={href} style={{ color: colors.green950, textDecoration: 'none', fontWeight: 600, fontSize: 15, padding: '6px 4px' }}>
      {label}
    </a>
  );

  return (
    <header style={{
      borderBottom: `1px solid ${colors.outline}`,
      background: 'rgba(255,255,255,0.85)',
      backdropFilter: 'blur(12px)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <nav style={{
        ...container,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        paddingTop: 16,
        paddingBottom: 16,
        flexWrap: 'wrap',
      }}>
        <a href="#" style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          color: colors.green950,
          textDecoration: 'none',
          fontWeight: 900,
          fontSize: 22,
        }}>
          <span style={{ fontSize: 28 }}>🥗</span>
          NutriSmart
        </a>

        <div className="nav-links-desktop" style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
          {link('#funciones', 'Funciones')}
          {link('#planes', 'Planes')}
          {link('#descargar', 'Descargar')}
          {link('#afiliados', 'Afiliados')}
          {link('#faq', 'FAQ')}
          <a href="#descargar" style={{ ...primaryBtn, padding: '10px 20px', fontSize: 14, borderRadius: 12 }}>
            Obtener App →
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section style={{
      ...sectionStyle,
      paddingTop: 60,
      paddingBottom: 60,
      background: `linear-gradient(160deg, ${colors.bg} 0%, ${colors.green200} 100%)`,
    }}>
      <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto' }}>
        <span style={chipStyle}>🇵🇪 Datos oficiales del INS/CENAN</span>

        <h1 style={{
          margin: '20px 0 0',
          fontSize: 'clamp(36px, 5vw, 56px)',
          fontWeight: 900,
          lineHeight: 1.15,
          letterSpacing: '-0.5px',
        }}>
          Conoce{' '}
          <span style={{ color: colors.green800 }}>exactamente qué hay</span>
          {' '}en tu plato
        </h1>

        <p style={{
          margin: '20px auto 0',
          maxWidth: 580,
          fontSize: 18,
          lineHeight: 1.7,
          color: colors.muted,
        }}>
          Busca cualquier alimento peruano, calcula nutrientes según los gramos que realmente comes,
          compara opciones y registra tus 4 comidas diarias. Todo con la fuente oficial del INS/CENAN,
          sin inventos ni estimaciones gringas.
        </p>

        <div style={{
          display: 'flex',
          gap: 14,
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginTop: 32,
        }}>
          <a href="#descargar" style={primaryBtn}>
            Obtener NutriSmart gratis →
          </a>
          <a href="#funciones" style={secondaryBtn}>
            Ver funciones
          </a>
        </div>

        <p style={{ marginTop: 24, fontSize: 14, color: colors.muted }}>
          🔬 Basado en las <strong>Tablas Peruanas de Composición de Alimentos</strong> ·
          Cientos de alimentos · Gratuito para consultas básicas
        </p>

        <div style={{
          marginTop: 40,
          background: colors.white,
          border: `1px solid ${colors.outline}`,
          borderRadius: 28,
          padding: '40px 20px 20px',
          boxShadow: '0 20px 60px rgba(22, 53, 31, 0.10)',
          maxWidth: 600,
          marginLeft: 'auto',
          marginRight: 'auto',
        }}>
          <div style={{
            background: colors.green950,
            borderRadius: 16,
            padding: 20,
            color: colors.white,
            fontSize: 14,
            textAlign: 'center' as const,
          }}>
            <p style={{ margin: 0, fontWeight: 800, fontSize: 16 }}>📱 NutriSmart</p>
            <p style={{ margin: '6px 0 0', opacity: 0.7 }}>
              Busca · Calcula · Compara · Registra · Comparte
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
              gap: 8,
              marginTop: 16,
            }}>
              {['🔍 Buscar', '📊 Comparar', '📅 Mi Día', '📱 QR'].map((label) => (
                <div key={label} style={{
                  background: 'rgba(255,255,255,0.12)',
                  borderRadius: 10,
                  padding: '12px 8px',
                  fontWeight: 700,
                  fontSize: 13,
                }}>
                  {label}
                </div>
              ))}
            </div>
          </div>
          <p style={{ marginTop: 12, fontSize: 13, color: colors.muted, textAlign: 'center' as const }}>
            <strong>Descarga directa disponible</strong> · Próximamente en Google Play
          </p>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: '🔍',
    title: 'Buscar alimentos peruanos',
    desc: 'Encuentra quinua, maca, camu camu, lúcuma, paiche y cientos de alimentos que ninguna app internacional incluye.',
  },
  {
    icon: '⚖️',
    title: 'Calcular por tus gramos',
    desc: 'Pon los gramos que realmente consumes y obtén nutrientes exactos. Nada de porciones genéricas.',
  },
  {
    icon: '📊',
    title: 'Comparar lado a lado',
    desc: '¿Quinua o arroz? ¿Papa o camote? Compara calorías, proteínas, fibra y micronutrientes en segundos.',
  },
  {
    icon: '📅',
    title: 'Registrar tu día',
    desc: 'Desayuno, almuerzo, cena y snack. Lleva el control diario de tus macros con comida peruana real.',
  },
  {
    icon: '📱',
    title: 'Escanear QR nutricional',
    desc: 'Lee códigos QR de alimentos, platos o menús y obtén la información al instante.',
  },
  {
    icon: '✨',
    title: 'Generar QR para compartir',
    desc: 'Crea un QR con los nutrientes de un alimento en gramos específicos. Ideal para nutricionistas y restaurantes.',
  },
];

function Features() {
  return (
    <section id="funciones" style={{ ...sectionStyle, background: colors.white }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <span style={chipStyle}>Funciones</span>
        <h2 style={{ margin: '14px 0 0', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900 }}>
          Todo lo que necesitas para conocer tu alimentación
        </h2>
        <p style={{ maxWidth: 560, margin: '12px auto 0', color: colors.muted, lineHeight: 1.6 }}>
          Seis funciones que cubren desde la consulta rápida hasta el registro diario completo.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 20,
      }}>
        {features.map((f) => (
          <div key={f.title} style={cardBase}>
            <span style={{ fontSize: 32 }}>{f.icon}</span>
            <h3 style={{ margin: '14px 0 6px', fontSize: 20, fontWeight: 800 }}>{f.title}</h3>
            <p style={{ margin: 0, color: colors.muted, lineHeight: 1.6, fontSize: 15 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const steps = [
  {
    num: '1',
    title: 'Busca tu alimento',
    desc: 'Escribe "quinua", "pollo", "palta" o cualquier alimento peruano. Resultados en segundos desde la base oficial del INS.',
  },
  {
    num: '2',
    title: 'Ajusta tus gramos',
    desc: 'Indica cuántos gramos realmente comiste. La app calcula los nutrientes exactos por regla de tres.',
  },
  {
    num: '3',
    title: 'Registra o comparte',
    desc: 'Guarda la comida en "Mi Día" con desayuno, almuerzo, cena y snack, o genera un QR para compartir.',
  },
];

function HowItWorks() {
  return (
    <section style={{ ...sectionStyle, background: colors.green100 }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <span style={chipStyle}>Así de simple</span>
        <h2 style={{ margin: '14px 0 0', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900 }}>
          Tres pasos, cero complicaciones
        </h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: 24,
      }}>
        {steps.map((s) => (
          <div key={s.num} style={{ textAlign: 'center', ...cardBase }}>
            <div style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              background: colors.green800,
              color: colors.white,
              fontSize: 26,
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
            }}>
              {s.num}
            </div>
            <h3 style={{ margin: '18px 0 6px', fontSize: 20, fontWeight: 800 }}>{s.title}</h3>
            <p style={{ margin: 0, color: colors.muted, lineHeight: 1.6, fontSize: 15 }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const plans = [
  {
    name: 'Gratuito',
    price: '0',
    badge: 'Entrada',
    features: ['🔍 Buscar alimentos', '📊 Comparación básica', '👤 Perfil de usuario'],
    missing: ['Mi Día', 'QR'],
    cta: 'Empezar gratis',
    href: '#descargar',
    highlight: false,
  },
  {
    name: 'Básico',
    price: '20',
    badge: 'Popular',
    features: [
      '✅ Todo lo del plan Gratuito',
      '📅 Mi Día — registro de comidas',
      '📱 Escanear QR nutricional',
      '✨ Generar QR básico',
    ],
    cta: 'Activar Básico',
    href: '#pago',
    highlight: true,
  },
  {
    name: 'Premium',
    price: '30',
    badge: 'Avanzado',
    features: [
      '✅ Todo lo del plan Básico',
      '✨ QR ilimitado',
      '📈 Reportes nutricionales',
      '📊 Comparación avanzada',
    ],
    cta: 'Activar Premium',
    href: '#pago',
    highlight: false,
  },
];

function Plans() {
  return (
    <section id="planes" style={{ ...sectionStyle, background: colors.white }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <span style={chipStyle}>Planes</span>
        <h2 style={{ margin: '14px 0 0', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900 }}>
          Elige tu plan, sin trampas
        </h2>
        <p style={{ maxWidth: 560, margin: '12px auto 0', color: colors.muted, lineHeight: 1.6 }}>
          Plan gratuito útil de verdad. Sin ads. Sin tarjeta de crédito. Actualiza cuando necesites más.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 20,
        alignItems: 'stretch',
      }}>
        {plans.map((plan) => (
          <div key={plan.name} style={{
            ...cardBase,
            border: plan.highlight ? `2px solid ${colors.green800}` : `1px solid ${colors.outline}`,
            position: 'relative' as const,
            display: 'flex',
            flexDirection: 'column' as const,
          }}>
            {plan.highlight && (
              <div style={{
                position: 'absolute' as const,
                top: -14,
                left: '50%',
                transform: 'translateX(-50%)',
                background: colors.gold,
                color: colors.white,
                padding: '4px 18px',
                borderRadius: 20,
                fontSize: 13,
                fontWeight: 800,
              }}>
                Más popular
              </div>
            )}

            <span style={chipStyle}>{plan.badge}</span>

            <h3 style={{ margin: '14px 0 0', fontSize: 24, fontWeight: 900 }}>{plan.name}</h3>

            <div style={{ marginTop: 12 }}>
              <span style={{ fontSize: 40, fontWeight: 900 }}>S/ {plan.price}</span>
              <span style={{ color: colors.muted, fontSize: 16 }}>/mes</span>
            </div>

            <p style={{ color: colors.muted, fontSize: 14, marginTop: 4 }}>
              Pago mensual · Cancela cuando quieras
            </p>

            <ul style={{ marginTop: 24, padding: 0, listStyle: 'none', flex: 1 }}>
              {plan.features.map((f) => (
                <li key={f} style={{
                  padding: '8px 0',
                  fontSize: 15,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}>
                  <span style={{ color: colors.green800, fontWeight: 700 }}>✓</span>
                  {f}
                </li>
              ))}
              {plan.missing?.map((m) => (
                <li key={m} style={{
                  padding: '8px 0',
                  fontSize: 15,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  opacity: 0.5,
                }}>
                  <span>—</span>
                  {m} <span style={{ fontSize: 12 }}>(planes superiores)</span>
                </li>
              ))}
            </ul>

            <a href={plan.href} style={{
              ...(plan.highlight ? primaryBtn : secondaryBtn),
              marginTop: 20,
              display: 'block',
              textAlign: 'center' as const,
            }}>
              {plan.cta}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function PaymentSection() {
  return (
    <section id="pago" style={{ ...sectionStyle, background: colors.green100 }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <span style={chipStyle}>Pago 100% peruano</span>
        <h2 style={{ margin: '14px 0 0', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900 }}>
          Paga con Yape o Plin
        </h2>
        <p style={{ maxWidth: 600, margin: '12px auto 0', color: colors.muted, lineHeight: 1.6, fontSize: 16 }}>
          Sin tarjeta de crédito ni pasarelas internacionales. Pagas desde tu app de confianza
          y al instante te activamos tu plan. Así de simple.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 24,
        maxWidth: 900,
        margin: '0 auto',
      }}>
        <div style={{ ...cardBase, textAlign: 'center' as const }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🟡</div>
          <h3 style={{ margin: 0, fontSize: 22, fontWeight: 900 }}>Yape</h3>
          <div style={{
            background: colors.white,
            borderRadius: 16,
            padding: 12,
            marginTop: 16,
            border: `2px dashed ${colors.outline}`,
          }}>
            <img
              src="/qr/yape.png"
              alt="Código QR Yape NutriSmart"
              style={{
                width: '100%',
                maxWidth: 240,
                height: 'auto',
                display: 'block',
                margin: '0 auto',
                borderRadius: 12,
              }}
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
                const fallback = target.nextElementSibling as HTMLElement | null;
                if (fallback) fallback.style.display = 'block';
              }}
            />
            <div style={{ display: 'none', padding: 20, fontSize: 14, color: colors.muted }}>
              <p style={{ margin: 0, fontWeight: 700, color: colors.green950, fontSize: 16 }}>
                Paga con Yape
              </p>
              <p style={{ margin: '8px 0 0' }}>
                Número: <strong>997 051 720</strong>
              </p>
            </div>
          </div>
          <ol style={{ textAlign: 'left' as const, marginTop: 16, fontSize: 14, color: colors.muted, lineHeight: 1.8, paddingLeft: 20 }}>
            <li>Abre Yape y escanea el QR</li>
            <li>Ingresa S/20 (Básico) o S/30 (Premium)</li>
            <li>Escríbenos a WhatsApp confirmando tu pago</li>
            <li>Te activamos tu plan en minutos 🤝</li>
          </ol>
        </div>

        <div style={{ ...cardBase, textAlign: 'center' as const }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔵</div>
          <h3 style={{ margin: 0, fontSize: 22, fontWeight: 900 }}>Plin</h3>
          <div style={{
            background: colors.white,
            borderRadius: 16,
            padding: 12,
            marginTop: 16,
            border: `2px dashed ${colors.outline}`,
          }}>
            <img
              src="/qr/plin.png"
              alt="Código QR Plin NutriSmart"
              style={{
                width: '100%',
                maxWidth: 240,
                height: 'auto',
                display: 'block',
                margin: '0 auto',
                borderRadius: 12,
              }}
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
                const fallback = target.nextElementSibling as HTMLElement | null;
                if (fallback) fallback.style.display = 'block';
              }}
            />
            <div style={{ display: 'none', padding: 20, fontSize: 14, color: colors.muted }}>
              <p style={{ margin: 0, fontWeight: 700, color: colors.green950, fontSize: 16 }}>
                Paga con Plin
              </p>
              <p style={{ margin: '8px 0 0' }}>
                Número: <strong>997 051 720</strong>
              </p>
            </div>
          </div>
          <ol style={{ textAlign: 'left' as const, marginTop: 16, fontSize: 14, color: colors.muted, lineHeight: 1.8, paddingLeft: 20 }}>
            <li>Abre Plin y escanea el QR</li>
            <li>Ingresa S/20 (Básico) o S/30 (Premium)</li>
            <li>Escríbenos a WhatsApp confirmando tu pago</li>
            <li>Te activamos tu plan en minutos 🤝</li>
          </ol>
        </div>
      </div>

      <div style={{
        textAlign: 'center' as const,
        marginTop: 32,
        padding: 20,
        background: colors.white,
        borderRadius: 16,
        maxWidth: 600,
        marginLeft: 'auto',
        marginRight: 'auto',
        border: `1px solid ${colors.outline}`,
      }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: 16 }}>
          📱 ¿Tienes dudas? Escríbenos directo
        </p>
        <a
          href="https://wa.me/51997051720?text=Quiero%20suscribirme%20a%20NutriSmart"
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...primaryBtn, background: '#25D366', marginTop: 12, display: 'inline-block' }}
        >
          Escribir a WhatsApp →
        </a>
      </div>
    </section>
  );
}

function DownloadSection() {
  return (
    <section id="descargar" style={{ ...sectionStyle, background: colors.white }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <span style={chipStyle}>Descarga</span>
        <h2 style={{ margin: '14px 0 0', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900 }}>
          Descarga NutriSmart gratis
        </h2>
        <p style={{ maxWidth: 560, margin: '12px auto 0', color: colors.muted, lineHeight: 1.6 }}>
          La app está disponible para Android. Instálala directamente desde este sitio
          mientras completamos la publicación en Google Play.
        </p>
      </div>

      <div style={{
        maxWidth: 500,
        margin: '0 auto',
        ...cardBase,
        textAlign: 'center' as const,
      }}>
        <div style={{ fontSize: 64, marginBottom: 8 }}>📲</div>
        <h3 style={{ margin: 0, fontSize: 22, fontWeight: 900 }}>Android APK</h3>
        <p style={{ color: colors.muted, fontSize: 14, marginTop: 8, lineHeight: 1.6 }}>
          Versión 1.0.0 · Peso: ~25 MB<br />
          Compatible con Android 8.0+
        </p>

        <div style={{ marginTop: 12, fontSize: 13, color: colors.muted }}>
          <p style={{ margin: 0 }}>🔒 App segura · Sin permisos innecesarios</p>
          <p style={{ margin: '4px 0 0' }}>🔓 Modo invitado disponible sin registro</p>
        </div>

        <a
          href="/api/download-apk"
          style={{ ...primaryBtn, marginTop: 20, display: 'inline-block', fontSize: 18, padding: '16px 36px' }}
        >
          📥 Descargar NutriSmart gratis
        </a>

        <p style={{ marginTop: 14, fontSize: 12, color: colors.muted }}>
          Al descargar aceptas nuestros{' '}
          <a href="#" style={{ color: colors.green800 }}>términos y condiciones</a>.
        </p>

        <div style={{
          marginTop: 20,
          padding: 16,
          background: colors.goldLight,
          borderRadius: 12,
          fontSize: 13,
          color: colors.green950,
          lineHeight: 1.6,
        }}>
          <strong>⚠️ ¿No puedes instalar APK?</strong><br />
          En Android, ve a <em>Ajustes → Seguridad → Instalar apps desconocidas</em>
          y permite la instalación desde tu navegador o gestor de archivos.
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 16,
        maxWidth: 600,
        margin: '24px auto 0',
      }}>
        <div style={{ ...cardBase, textAlign: 'center' as const, padding: 20 }}>
          <span style={{ fontSize: 32 }}>🆓</span>
          <h4 style={{ margin: '8px 0 4px', fontSize: 16, fontWeight: 800 }}>Plan Gratuito</h4>
          <p style={{ margin: 0, fontSize: 13, color: colors.muted }}>Busca y compara sin pagar</p>
        </div>
        <div style={{ ...cardBase, textAlign: 'center' as const, padding: 20 }}>
          <span style={{ fontSize: 32 }}>📱</span>
          <h4 style={{ margin: '8px 0 4px', fontSize: 16, fontWeight: 800 }}>Sin registro</h4>
          <p style={{ margin: 0, fontSize: 13, color: colors.muted }}>Usa en modo invitado al instante</p>
        </div>
        <div style={{ ...cardBase, textAlign: 'center' as const, padding: 20 }}>
          <span style={{ fontSize: 32 }}>📊</span>
          <h4 style={{ margin: '8px 0 4px', fontSize: 16, fontWeight: 800 }}>Datos oficiales</h4>
          <p style={{ margin: 0, fontSize: 13, color: colors.muted }}>Tablas del INS/CENAN</p>
        </div>
      </div>
    </section>
  );
}

function Affiliates() {
  return (
    <section id="afiliados" style={{
      ...sectionStyle,
      background: colors.green950,
      color: colors.white,
      textAlign: 'center' as const,
    }}>
      <span style={{
        ...chipStyle,
        background: 'rgba(255,255,255,0.15)',
        color: colors.white,
      }}>
        Programa de afiliados
      </span>

      <h2 style={{ margin: '18px 0 0', fontSize: 'clamp(30px, 5vw, 44px)', fontWeight: 900 }}>
        Gana <span style={{ color: colors.gold }}>50% de comisión</span> recurrente
      </h2>

      <p style={{
        maxWidth: 600,
        margin: '16px auto 0',
        fontSize: 18,
        lineHeight: 1.7,
        opacity: 0.85,
      }}>
        ¿Eres nutricionista, coach fitness, creador de contenido o simplemente tienes una comunidad
        que se preocupa por su alimentación? Refiere usuarios a NutriSmart y gana el <strong>50%</strong> de
        cada suscripción mensual que generes. Para siempre, mientras el usuario siga suscrito.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: 16,
        maxWidth: 600,
        margin: '28px auto 0',
      }}>
        {[
          { label: 'Por cada Básico', value: 'S/ 10/mes' },
          { label: 'Por cada Premium', value: 'S/ 15/mes' },
          { label: '10 suscriptores', value: 'S/ 100-150/mes' },
          { label: '50 suscriptores', value: 'S/ 500-750/mes' },
        ].map((item) => (
          <div key={item.label} style={{
            background: 'rgba(255,255,255,0.08)',
            borderRadius: 16,
            padding: 18,
          }}>
            <p style={{ margin: 0, fontSize: 13, opacity: 0.7 }}>{item.label}</p>
            <p style={{ margin: '6px 0 0', fontSize: 22, fontWeight: 900 }}>{item.value}</p>
          </div>
        ))}
      </div>

      <a
        href="https://wa.me/51997051720?text=Quiero%20ser%20afiliado%20NutriSmart"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          ...primaryBtn,
          background: colors.gold,
          marginTop: 28,
        }}
      >
        Quiero ser afiliado →
      </a>

      <p style={{ marginTop: 16, fontSize: 13, opacity: 0.6 }}>
        Sin inversión · Sin mínimo de ventas · Kit de contenidos incluido · Pago mensual
      </p>
    </section>
  );
}

const faqs = [
  {
    q: 'Ya uso MyFitnessPal, ¿para qué necesito otra app?',
    a: 'MyFitnessPal, Yazio y FatSecret usan bases de datos americanas/europeas. Busca "quinua", "lúcuma", "chupe de camarones" — no aparecen, o aparecen versiones incorrectas. NutriSmart usa exclusivamente las Tablas Peruanas oficiales del INS/CENAN. Si tu comida es peruana, necesitas datos peruanos.',
  },
  {
    q: '¿Los datos son confiables o son inventados?',
    a: 'Son 100% oficiales. Vienen de las Tablas Peruanas de Composición de Alimentos del Instituto Nacional de Salud (INS/CENAN). Si un nutriente no está reportado en la fuente oficial, la app dice "Dato no disponible". No estimamos, no promediamos, no inventamos.',
  },
  {
    q: '¿Vale la pena pagar S/ 20 al mes?',
    a: 'Una consulta con nutricionista cuesta entre S/ 50 y S/ 150 por sesión. Por S/ 20 al mes tienes registro diario de comidas, escaneo y generación de QR, y comparación de alimentos al instante, 24/7. Además, si cocinas para tu familia, la app se paga sola en mejores decisiones alimentarias.',
  },
  {
    q: '¿Cómo descargo la app si no está en Google Play?',
    a: 'Descargas el archivo APK directamente desde esta página. En Android, ve a Ajustes → Seguridad → Instalar apps desconocidas y permite la instalación desde tu navegador. Es seguro — la app no pide permisos innecesarios. Una vez publicada en Google Play, podrás actualizar desde allí.',
  },
  {
    q: '¿Cómo funciona el programa de afiliados?',
    a: 'Te registras como afiliado, recibes tu enlace único de referido, lo compartes con tu audiencia (redes sociales, consultas, talleres, WhatsApp). Cada persona que se suscriba a un plan de pago usando tu enlace te genera el 50% de comisión todos los meses. Sin límite de referidos, sin mínimo de ventas.',
  },
];

function Faq() {
  return (
    <section id="faq" style={{ ...sectionStyle, background: colors.bg }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <span style={chipStyle}>Preguntas frecuentes</span>
        <h2 style={{ margin: '14px 0 0', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900 }}>
          Lo que todos preguntan
        </h2>
      </div>

      <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {faqs.map((faq) => (
          <details key={faq.q} style={{ ...cardBase, cursor: 'pointer' }}>
            <summary style={{
              fontWeight: 800,
              fontSize: 17,
              color: colors.green950,
              listStyle: 'none',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              {faq.q}
              <span style={{ fontSize: 14, color: colors.green800 }}>▼</span>
            </summary>
            <p style={{ margin: '14px 0 0', color: colors.muted, lineHeight: 1.7, fontSize: 15 }}>
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="cta-final" style={{
      ...sectionStyle,
      background: `linear-gradient(160deg, ${colors.green200} 0%, ${colors.bg} 100%)`,
      textAlign: 'center' as const,
    }}>
      <h2 style={{ margin: 0, fontSize: 'clamp(28px, 4vw, 38px)', fontWeight: 900 }}>
        Las Tablas Peruanas en tu bolsillo
      </h2>
      <p style={{ maxWidth: 520, margin: '14px auto 0', fontSize: 17, lineHeight: 1.7, color: colors.muted }}>
        Descarga NutriSmart gratis, empieza con el plan gratuito y descubre exactamente qué nutrientes
        aporta cada alimento peruano que consumes.
      </p>

      <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginTop: 28 }}>
        <a href="#descargar" style={{ ...primaryBtn, fontSize: 18, padding: '16px 36px' }}>
          📥 Descargar App gratis →
        </a>
        <a href="#pago" style={secondaryBtn}>
          Ver formas de pago
        </a>
      </div>

      <p style={{ marginTop: 18, fontSize: 13, color: colors.muted }}>
        Paga con Yape o Plin · Plan gratuito disponible sin tarjeta
      </p>
    </section>
  );
}

function Footer() {
  const footerLink = (href: string, label: string) => (
    <a href={href} style={{ color: colors.muted, textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>
      {label}
    </a>
  );

  return (
    <footer style={{
      ...sectionStyle,
      background: colors.green950,
      color: colors.white,
      paddingTop: 48,
      paddingBottom: 48,
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 32,
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 24 }}>🥗</span>
            <span style={{ fontWeight: 900, fontSize: 20 }}>NutriSmart</span>
          </div>
          <p style={{ margin: 0, fontSize: 14, opacity: 0.7, lineHeight: 1.6 }}>
            Herramienta educativa e informativa. No reemplaza evaluación nutricional profesional ni diagnóstico médico.
          </p>
        </div>

        <div>
          <p style={{ fontWeight: 800, margin: '0 0 12px', fontSize: 14 }}>Navegar</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {footerLink('#funciones', 'Funciones')}
            {footerLink('#planes', 'Planes')}
            {footerLink('#descargar', 'Descargar')}
            {footerLink('#afiliados', 'Afiliados')}
            {footerLink('#faq', 'Preguntas frecuentes')}
          </div>
        </div>

        <div>
          <p style={{ fontWeight: 800, margin: '0 0 12px', fontSize: 14 }}>Legal</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {footerLink('#', 'Términos y condiciones')}
            {footerLink('#', 'Política de privacidad')}
            <span style={{ fontSize: 13, opacity: 0.5 }}>
              Fuente: Tablas Peruanas de Composición de Alimentos — INS/CENAN
            </span>
          </div>
        </div>

        <div>
          <p style={{ fontWeight: 800, margin: '0 0 12px', fontSize: 14 }}>Contacto</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <a
              href="https://wa.me/51997051720"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: colors.white, textDecoration: 'none', fontSize: 14, opacity: 0.7 }}
            >
              📱 WhatsApp: +51 997 051 720
            </a>
          </div>
          <a
            href="#afiliados"
            style={{
              display: 'inline-block',
              marginTop: 12,
              color: colors.gold,
              fontWeight: 700,
              fontSize: 14,
              textDecoration: 'none',
            }}
          >
            Hazte afiliado →
          </a>
        </div>
      </div>

      <div style={{
        borderTop: `1px solid rgba(255,255,255,0.1)`,
        marginTop: 32,
        paddingTop: 20,
        textAlign: 'center' as const,
        fontSize: 13,
        opacity: 0.5,
      }}>
        © 2026 NutriSmart · Todos los derechos reservados · Hecho en Perú 🇵🇪
      </div>
    </footer>
  );
}
