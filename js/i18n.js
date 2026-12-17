// Textos del CV en español e inglés.
const STORAGE_KEY = 'cv-lang';

const translations = {
  es: {
    toolbarLabel: 'Idioma y acciones del documento',
    pdf: 'Descargar PDF',
    role: 'Desarrollador Full Stack · Founder de Kodena',
    summary: 'Resumen',
    sumRole: 'Desarrollador Full Stack',
    sumStack: 'React • TypeScript • Supabase • Java/Spring',
    sumItems: [
      'Construyo aplicaciones web de punta a punta: interfaces en React y TypeScript, APIs en Node.js (Express, Hono) y Java (Spring Boot), y bases de datos PostgreSQL.',
      'Founder de Kodena, startup de Lima que crea webs, agentes con IA y apps a medida para pymes y empresas.',
      'Trabajo con Supabase (Auth, RLS, migraciones SQL), despliegue en Vercel y Cloudflare Workers, y pruebas con Vitest y JUnit.'
    ],
    education: 'Educación',
    degree: 'Bachiller en Ingeniería de Software (en progreso)',
    eduPlace: 'Lima, Perú',
    eduDate: '2022 – 2027 (graduación estimada)',
    eduItems: [
      'Proyecto en equipo: Inn Control, frontend en TypeScript de un sistema de gestión hotelera.'
    ],
    experience: 'Experiencia',
    expRole: 'Founder',
    expPlace: 'Lima, Perú',
    expDate: 'Oct 2026 – Presente',
    expItems: [
      'Fundé Kodena, startup de Lima que crea webs, agentes con IA, sistemas de reservas y pedidos y apps a medida para pymes y empresas, con una demo previa y reportes semanales.',
      'Desarrollo con el equipo la plataforma comercial de Woodland Perú (Corporación Wood Land Peru S.A.C.), nuestro primer cliente, iniciada en la Hackatón Transforma+ MIPYME 2026: web pública en React 19 y Vite, API con Hono sobre Cloudflare Workers, Teca (asistente para cotizar por chat) y sistema interno de pedidos e inventario (woodlandpe.com).',
      'Construí el modelo de datos en Supabase con migraciones SQL, políticas RLS, inventario transaccional y acceso del personal con Supabase Auth, con pruebas de migraciones y permisos en Vitest y PGlite.',
      'Desarrollo una plataforma que conecta pymes de Lima con clientes cercanos (mapa, reservas y pedidos) con Next.js 16, Drizzle ORM y PostgreSQL.'
    ],
    projects: 'Proyectos',
    projects_list: [
      {
        name: 'Woodland Perú',
        role: 'Plataforma comercial para una empresa de teca, con Kodena',
        place: 'Lima, Perú',
        date: 'Oct 2026 – Presente',
        items: [
          'Web con catálogo de colecciones y regalos, Teca (asistente para cotizar por chat) y sistema interno de pedidos e inventario; iniciada en la Hackatón Transforma+ MIPYME 2026 (woodlandpe.com).',
          'Stack: React 19, Vite, Hono, Cloudflare Workers, Supabase (Auth, RLS), Vitest.'
        ]
      },
      {
        name: 'El Gordito',
        role: 'Agente de pedidos para una pollería',
        place: 'Lima, Perú',
        date: 'Oct 2026 – Nov 2026',
        items: [
          'Chat web para que los clientes de una pollería de San Miguel hagan su pedido sin hacer cola; el pedido confirmado llega a los paneles de caja y de cocina.',
          'Tres perfiles con sus propias cuentas (cliente, caja y cocina), códigos QR por mesa y un mozo de voz construido con ElevenLabs.',
          'Stack: Node.js, Express, PostgreSQL (PGlite en local, Supabase en producción), Vercel.'
        ]
      },
      {
        name: 'Aula 20',
        role: 'Propuesta de rediseño del home de una academia preuniversitaria',
        place: 'Lima, Perú',
        date: 'Nov 2026',
        items: [
          'Concepto “Marca tu ingreso”: el visitante elige su universidad y ve sus ciclos, preparación, resultados y sedes, con modo claro y oscuro e intranet de demostración.',
          'Stack: React 19, Vite, TypeScript, Tailwind CSS, Vitest.'
        ]
      },
      {
        name: 'Academia Vonex',
        role: 'Landing para una academia preuniversitaria',
        place: 'Lima, Perú',
        date: 'Nov 2026',
        items: [
          'Página en un solo archivo, sin dependencias, con selector de universidad y ciclo, precios por modalidad, buscador de sedes y formulario de información.',
          'Stack: HTML, CSS, JavaScript.'
        ]
      }
    ],
    skills: 'Habilidades técnicas',
    skillRows: [
      ['Lenguajes', 'TypeScript, JavaScript, Java, C#, Python, SQL, HTML, CSS'],
      ['Frontend', 'React, Next.js, Vue, Vite, Tailwind CSS'],
      ['Backend', 'Node.js, Express, Hono, Spring Boot, ASP.NET Core, APIs REST'],
      ['Bases de datos', 'PostgreSQL, Supabase (Auth, RLS), MySQL, Drizzle ORM, JDBC'],
      ['Despliegue y herramientas', 'Vercel, Cloudflare Workers, Netlify, Git, Maven'],
      ['Pruebas', 'Vitest, JUnit']
    ],
    languages: 'Idiomas',
    langItems: ['Español — Nativo', 'Inglés — Intermedio'],
    events: 'Eventos',
    eventItems: ['Hackatón Transforma+ MIPYME 2026 — participante con el equipo de Kodena']
  },

  en: {
    toolbarLabel: 'Language and document actions',
    pdf: 'Download PDF',
    role: 'Full Stack Developer · Founder of Kodena',
    summary: 'Summary',
    sumRole: 'Full Stack Developer',
    sumStack: 'React • TypeScript • Supabase • Java/Spring',
    sumItems: [
      'I build web applications end to end: React and TypeScript interfaces, APIs in Node.js (Express, Hono) and Java (Spring Boot), and PostgreSQL databases.',
      'Founder of Kodena, a Lima startup that builds websites, AI agents and custom apps for small businesses and companies.',
      'I work with Supabase (Auth, RLS, SQL migrations), deploy to Vercel and Cloudflare Workers, and test with Vitest and JUnit.'
    ],
    education: 'Education',
    degree: 'B.S. in Software Engineering (in progress)',
    eduPlace: 'Lima, Peru',
    eduDate: '2022 – 2027 (expected graduation)',
    eduItems: [
      'Team project: Inn Control, a TypeScript frontend for a hotel management system.'
    ],
    experience: 'Experience',
    expRole: 'Founder',
    expPlace: 'Lima, Peru',
    expDate: 'Oct 2026 – Present',
    expItems: [
      'Founded Kodena, a Lima startup that builds websites, AI agents, booking and ordering systems and custom apps for small businesses and companies, with an upfront demo and weekly reports.',
      'Building, with the team, the commercial platform for Woodland Perú (Corporación Wood Land Peru S.A.C.), our first client, started at the Transforma+ MIPYME 2026 Hackathon: public website in React 19 and Vite, API with Hono on Cloudflare Workers, Teca (a chat assistant for quotes) and an internal orders and inventory system (woodlandpe.com).',
      'Built the Supabase data model with SQL migrations, RLS policies, transactional inventory and staff access through Supabase Auth, with migration and permission tests in Vitest and PGlite.',
      'Developing a platform that connects small businesses in Lima with nearby customers (map, bookings and orders) using Next.js 16, Drizzle ORM and PostgreSQL.'
    ],
    projects: 'Projects',
    projects_list: [
      {
        name: 'Woodland Perú',
        role: 'Commercial platform for a teak company, with Kodena',
        place: 'Lima, Peru',
        date: 'Oct 2026 – Present',
        items: [
          'Website with a catalog of collections and gifts, Teca (a chat assistant for quotes) and an internal orders and inventory system; started at the Transforma+ MIPYME 2026 Hackathon (woodlandpe.com).',
          'Stack: React 19, Vite, Hono, Cloudflare Workers, Supabase (Auth, RLS), Vitest.'
        ]
      },
      {
        name: 'El Gordito',
        role: 'Ordering agent for a chicken restaurant',
        place: 'Lima, Peru',
        date: 'Oct 2026 – Nov 2026',
        items: [
          'Web chat that lets customers of a restaurant in San Miguel order without queuing; confirmed orders reach the cashier and kitchen panels.',
          'Three profiles with their own accounts (customer, cashier and kitchen), QR codes per table and a voice waiter built with ElevenLabs.',
          'Stack: Node.js, Express, PostgreSQL (PGlite locally, Supabase in production), Vercel.'
        ]
      },
      {
        name: 'Aula 20',
        role: 'Homepage redesign proposal for a university prep academy',
        place: 'Lima, Peru',
        date: 'Nov 2026',
        items: [
          '“Mark your admission” concept: visitors pick their university and see its courses, preparation, results and campuses, with light and dark mode and a demo intranet.',
          'Stack: React 19, Vite, TypeScript, Tailwind CSS, Vitest.'
        ]
      },
      {
        name: 'Academia Vonex',
        role: 'Landing page for a university prep academy',
        place: 'Lima, Peru',
        date: 'Nov 2026',
        items: [
          'Single-file page with no dependencies: university and course selector, prices by payment plan, campus finder and an information form.',
          'Stack: HTML, CSS, JavaScript.'
        ]
      }
    ],
    skills: 'Technical skills',
    skillRows: [
      ['Languages', 'TypeScript, JavaScript, Java, C#, Python, SQL, HTML, CSS'],
      ['Frontend', 'React, Next.js, Vue, Vite, Tailwind CSS'],
      ['Backend', 'Node.js, Express, Hono, Spring Boot, ASP.NET Core, REST APIs'],
      ['Databases', 'PostgreSQL, Supabase (Auth, RLS), MySQL, Drizzle ORM, JDBC'],
      ['Deployment and tools', 'Vercel, Cloudflare Workers, Netlify, Git, Maven'],
      ['Testing', 'Vitest, JUnit']
    ],
    languages: 'Languages',
    langItems: ['Spanish — Native', 'English — Intermediate'],
    events: 'Events',
    eventItems: ['Transforma+ MIPYME 2026 Hackathon — participant with the Kodena team']
  }
};

export const availableLanguages = Object.keys(translations);

export function getTranslations(language) {
  return translations[language] ?? translations.es;
}

export function getSavedLanguage() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (availableLanguages.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (availableLanguages.includes(saved)) return saved;
  } catch {}
  return 'es';
}

export function saveLanguage(language) {
  try { localStorage.setItem(STORAGE_KEY, language); } catch {}
}
