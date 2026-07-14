export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>NutriSmart — Tablas Peruanas de Alimentos en tu bolsillo</title>
        <meta
          name="description"
          content="NutriSmart: la única app con datos oficiales del INS/CENAN. Busca alimentos peruanos, calcula nutrientes por gramos reales, compara y registra tus comidas. Descarga gratis."
        />
        <meta name="keywords" content="nutrición perú, alimentos peruanos, tabla peruana, INS/CENAN, calorías quinua, proteína camote, app nutrición peruana" />
        <meta name="author" content="NutriSmart" />
        <meta name="theme-color" content="#16351f" />

        <meta property="og:title" content="NutriSmart — Tablas Peruanas en tu bolsillo" />
        <meta
          property="og:description"
          content="Busca cualquier alimento peruano, calcula nutrientes según los gramos que realmente comes. Datos oficiales del INS/CENAN."
        />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_PE" />
        <meta property="og:site_name" content="NutriSmart" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="NutriSmart — Tablas Peruanas en tu bolsillo" />
        <meta
          name="twitter:description"
          content="La única app con datos oficiales del INS/CENAN. Alimentos peruanos reales, no estimaciones gringas."
        />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{
          margin: 0,
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          background: '#f6f8f3',
          color: '#16351f',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        }}
      >
        {children}
      </body>
    </html>
  );
}
