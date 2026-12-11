/* i18n strings + content data for Andrés Camilo Gonzalez portfolio.
   Single source of truth for ES (default) / EN. Keep both objects in parity. */
'use strict';

const I18N = {
  es: {
    meta: {
      title: 'Andrés Gonzalez — Desarrollo de Software a Medida en Colombia',
      description: 'Andrés Camilo Gonzalez: desarrollo de software a medida, sistemas empresariales, aplicaciones web, APIs e integraciones con Vue.js y .NET 8. Basado en Neiva, Colombia.'
    },
    a11y: { skip: 'Saltar al contenido principal' },
    brand: { sub: 'Software a medida' },
    nav: {
      home: 'Inicio', services: 'Servicios', experience: 'Experiencia', projects: 'Proyectos', contact: 'Contacto',
      cta: 'Hablemos',
      aria: 'Navegación principal', ariaMobile: 'Menú móvil', ariaFooter: 'Pie de página',
      menu: { open: 'Abrir menú', close: 'Cerrar menú' }
    },
    hero: {
      eyebrow: 'Desarrollo de software a medida',
      titleA: 'Transformo ideas y procesos en',
      titleB: 'software que impulsa negocios.',
      lead: 'Diseño y desarrollo soluciones digitales a medida para empresas que quieren optimizar sus procesos, automatizar tareas y crecer con tecnología.',
      ctaPrimary: 'Hablemos de tu proyecto',
      ctaSecondary: 'Explorar proyectos',
      point1: 'Más de 5 años construyendo software empresarial',
      point2: 'Experiencia en salud, logística y contabilidad',
      point3: 'Frontend y backend: Vue.js + .NET 8',
      badge: '+5 años de experiencia',
      photoAlt: 'Andrés Camilo Gonzalez, desarrollador de software',
      diagramTitle: 'Arquitectura de punta a punta',
      diagramLabel: 'Diagrama: interfaz web conectada a API .NET 8 y base de datos SQL Server',
      diagFrontend: 'Interfaces', diagBackend: 'Servicios REST', diagData: 'Datos',
      metaLocation: 'Neiva, Colombia',
      metaRemote: 'Trabajo remoto con clientes en EE. UU.'
    },
    stats: {
      yearsLabel: 'Años de experiencia', industriesLabel: 'Sectores', stackLabel: 'Stack principal', focusLabel: 'Enfoque',
      industries: 'Salud · Logística · Contabilidad',
      focus: 'Software empresarial a medida'
    },
    services: {
      kicker: 'Servicios', title: 'Lo que puedo construir para tu negocio',
      lead: 'Soluciones completas, de la interfaz al backend: diseñadas alrededor de tus procesos reales, no de plantillas genéricas.',
      cta: 'Consultar este servicio'
    },
    experience: {
      kicker: 'Experiencia', title: 'Trayectoria profesional',
      lead: 'Más de cinco años desarrollando software para operaciones reales: gestión clínica, finanzas, logística y contabilidad.',
      current: 'Actualidad'
    },
    projects: {
      kicker: 'Proyectos seleccionados', title: 'Tipos de solución que he construido',
      lead: 'Cada proyecto parte de un problema operativo concreto. Estas categorías reflejan trabajo real en salud, logística y finanzas.',
      note: 'Las ilustraciones de esta sección son representaciones abstractas de las categorías de software, no capturas de productos reales ni material confidencial de empleadores anteriores.',
      stackLabel: 'Tecnologías'
    },
    stack: {
      kicker: 'Tecnología', title: 'Stack técnico',
      lead: 'Herramientas reales y probadas en producción, elegidas según el problema — no por moda.'
    },
    contact: {
      kicker: 'Contacto',
      title: '¿Tienes un proceso que necesita una mejor solución?',
      lead: 'Cuéntame qué necesita tu negocio. Podemos construir una solución a medida que se adapte a tus objetivos.',
      emailLabel: 'Correo', phoneLabel: 'Teléfono',
      location: 'Neiva, Colombia — trabajo remoto para clientes en Colombia y EE. UU.'
    },
    form: {
      title: 'Cuéntame tu proyecto',
      note: 'Al enviar, se abrirá tu aplicación de correo o WhatsApp con el mensaje listo. Este sitio no almacena ni envía datos por un servidor propio.',
      name: 'Nombre *', namePh: 'Tu nombre',
      email: 'Correo electrónico *',
      company: 'Empresa (opcional)', companyPh: 'Nombre de tu empresa',
      type: 'Tipo de proyecto *',
      message: '¿Qué necesita tu negocio? *',
      messagePh: 'Describe brevemente el proceso, sistema o problema que quieres resolver…',
      submitEmail: 'Enviar por correo',
      submitWhatsapp: 'Enviar por WhatsApp',
      errName: 'Ingresa tu nombre.',
      errEmailEmpty: 'Ingresa tu correo electrónico.',
      errEmailInvalid: 'Ingresa un correo válido.',
      errType: 'Selecciona el tipo de proyecto.',
      errMessage: 'Cuéntame brevemente qué necesita tu negocio.',
      statusOk: 'Perfecto. Abriendo tu aplicación para enviar el mensaje…',
      mailSubject: 'Nuevo proyecto de software — {type}',
      waText: 'Hola Andrés, soy {name}. Me interesa: {type}. {message}'
    },
    footer: {
      tagline: 'Software a medida para impulsar negocios',
      rights: 'Neiva, Colombia',
      built: 'Desarrollo de software a medida · Sistemas empresariales · Aplicaciones web'
    },
    social: { github: 'GitHub de Andrés Gonzalez', email: 'Enviar correo a Andrés Gonzalez' },
    noscript: { services: 'Activa JavaScript para ver los servicios en detalle o escríbeme directamente a andresgvelasquezdev@gmail.com.' }
  },
  en: {
    meta: {
      title: 'Andrés Gonzalez — Custom Software Development in Colombia',
      description: 'Andrés Camilo Gonzalez: custom software development, business management systems, web applications, APIs and integrations with Vue.js and .NET 8. Based in Neiva, Colombia.'
    },
    a11y: { skip: 'Skip to main content' },
    brand: { sub: 'Custom software' },
    nav: {
      home: 'Home', services: 'Services', experience: 'Experience', projects: 'Projects', contact: 'Contact',
      cta: "Let's talk",
      aria: 'Main navigation', ariaMobile: 'Mobile menu', ariaFooter: 'Footer',
      menu: { open: 'Open menu', close: 'Close menu' }
    },
    hero: {
      eyebrow: 'Custom software development',
      titleA: 'Turning ideas and business processes into',
      titleB: 'software that drives growth.',
      lead: 'I design and build custom digital solutions for businesses looking to optimize operations, automate workflows, and grow through technology.',
      ctaPrimary: "Let's discuss your project",
      ctaSecondary: 'Explore projects',
      point1: '5+ years building business software',
      point2: 'Experience in healthcare, logistics and accounting',
      point3: 'Frontend and backend: Vue.js + .NET 8',
      badge: '5+ years of experience',
      photoAlt: 'Andrés Camilo Gonzalez, software developer',
      diagramTitle: 'End-to-end architecture',
      diagramLabel: 'Diagram: web interface connected to a .NET 8 API and SQL Server database',
      diagFrontend: 'Interfaces', diagBackend: 'REST services', diagData: 'Data',
      metaLocation: 'Neiva, Colombia',
      metaRemote: 'Remote work with clients in the US'
    },
    stats: {
      yearsLabel: 'Years of experience', industriesLabel: 'Industries', stackLabel: 'Core stack', focusLabel: 'Focus',
      industries: 'Healthcare · Logistics · Accounting',
      focus: 'Custom business software'
    },
    services: {
      kicker: 'Services', title: 'What I can build for your business',
      lead: 'Complete solutions, from interface to backend — designed around your real processes, not generic templates.',
      cta: 'Ask about this service'
    },
    experience: {
      kicker: 'Experience', title: 'Professional journey',
      lead: 'More than five years building software for real operations: clinical management, finance, logistics and accounting.',
      current: 'Present'
    },
    projects: {
      kicker: 'Selected work', title: 'Types of solutions I have built',
      lead: 'Every project starts with a concrete operational problem. These categories reflect real work in healthcare, logistics and finance.',
      note: 'The illustrations in this section are abstract representations of software categories — not screenshots of real products or confidential material from previous employers.',
      stackLabel: 'Technologies'
    },
    stack: {
      kicker: 'Technology', title: 'Technical stack',
      lead: 'Real tools proven in production, chosen for the problem — not the hype.'
    },
    contact: {
      kicker: 'Contact',
      title: 'Does your business need a better software solution?',
      lead: "Tell me what your business needs. Let's build a custom solution that fits your goals.",
      emailLabel: 'Email', phoneLabel: 'Phone',
      location: 'Neiva, Colombia — remote work for clients in Colombia and the US'
    },
    form: {
      title: 'Tell me about your project',
      note: 'Submitting opens your email or WhatsApp app with the message ready to send. This site does not store or send data through its own server.',
      name: 'Name *', namePh: 'Your name',
      email: 'Email address *',
      company: 'Company (optional)', companyPh: 'Your company name',
      type: 'Project type *',
      message: 'What does your business need? *',
      messagePh: 'Briefly describe the process, system or problem you want to solve…',
      submitEmail: 'Send by email',
      submitWhatsapp: 'Send via WhatsApp',
      errName: 'Please enter your name.',
      errEmailEmpty: 'Please enter your email address.',
      errEmailInvalid: 'Please enter a valid email address.',
      errType: 'Please select a project type.',
      errMessage: 'Please briefly describe what your business needs.',
      statusOk: 'Great. Opening your app to send the message…',
      mailSubject: 'New software project — {type}',
      waText: "Hi Andrés, I'm {name}. I'm interested in: {type}. {message}"
    },
    footer: {
      tagline: 'Custom software that drives business growth',
      rights: 'Neiva, Colombia',
      built: 'Custom software development · Business systems · Web applications'
    },
    social: { github: "Andrés Gonzalez's GitHub", email: 'Email Andrés Gonzalez' },
    noscript: { services: 'Enable JavaScript to see services in detail, or email me directly at andresgvelasquezdev@gmail.com.' }
  }
};

/* ---------- Content data (bilingual fields: {es, en}) ---------- */

const SERVICES = [
  {
    id: 'custom', icon: 'layers',
    title: { es: 'Software a medida', en: 'Custom Software' },
    desc: { es: 'Aplicaciones pensadas para la operación real de tu empresa: tus procesos, tus reglas y tus usuarios, no una plantilla adaptada a la fuerza.', en: 'Applications designed around your company’s real operation: your processes, your rules and your users — not a forced-fit template.' }
  },
  {
    id: 'web', icon: 'browser',
    title: { es: 'Aplicaciones web', en: 'Web Applications' },
    desc: { es: 'Aplicaciones modernas, escalables y responsivas para equipos internos y clientes, con interfaces claras y buen rendimiento en cualquier dispositivo.', en: 'Modern, scalable, responsive applications for internal teams and customers, with clear interfaces and strong performance on any device.' }
  },
  {
    id: 'management', icon: 'grid',
    title: { es: 'Sistemas de gestión empresarial', en: 'Business Management Systems' },
    desc: { es: 'Plataformas administrativas, contables, de salud y operativas que ordenan la información y reducen el trabajo manual entre áreas.', en: 'Administrative, accounting, healthcare and operational platforms that organize information and reduce manual work across teams.' }
  },
  {
    id: 'api', icon: 'api',
    title: { es: 'APIs e integraciones', en: 'API Development & Integrations' },
    desc: { es: 'Servicios backend seguros y integraciones entre tus sistemas actuales para que los datos fluyan sin doble digitación ni errores.', en: 'Secure backend services and integrations between your existing systems so data flows without double entry or errors.' }
  },
  {
    id: 'automation', icon: 'bolt',
    title: { es: 'Automatización de procesos', en: 'Process Automation' },
    desc: { es: 'Convierte tareas repetitivas en flujos automáticos y confiables, y libera tiempo de tu equipo para el trabajo que sí genera valor.', en: 'Turn repetitive tasks into reliable automatic workflows, and free your team’s time for work that actually creates value.' }
  },
  {
    id: 'dashboards', icon: 'chart',
    title: { es: 'Dashboards y analítica', en: 'Dashboards & Analytics' },
    desc: { es: 'Paneles por rol que convierten los datos de tu operación en información útil para decidir con rapidez y con contexto.', en: 'Role-based dashboards that turn your operational data into useful information to decide quickly, with context.' }
  }
];

const EXPERIENCE = [
  {
    company: 'Clínica Virgen Guadalupe — Texas, US',
    role: { es: 'Desarrollador Backend', en: 'Backend Developer' },
    period: { es: 'Enero 2024 — Actualidad', en: 'January 2024 — Present' },
    current: true,
    stack: ['.NET 8', 'Vue.js', 'REST APIs'],
    bullets: {
      es: [
        'Desarrollo de interfaces para un sistema clínico y contable enfocado en gestión médica.',
        'Integración de módulos complejos con APIs diseñadas con .NET y Vue.js.',
        'Optimización de la comunicación entre servicios y mejora de flujos de pacientes y procesos administrativos.',
        'Componentes reutilizables, validaciones avanzadas y lógica dinámica para procesos médicos y de facturación.'
      ],
      en: [
        'Developed interfaces for a clinical and accounting system focused on medical management.',
        'Integrated complex modules with APIs designed using .NET and Vue.js.',
        'Optimized communication between services and improved patient and administrative workflows.',
        'Built reusable components, advanced validations, and dynamic logic for medical and billing processes.'
      ]
    }
  },
  {
    company: 'Tu Clínica Hispana — Texas, US',
    role: { es: 'Desarrollador Backend', en: 'Backend Developer' },
    period: { es: 'Mayo 2023 — Enero 2024', en: 'May 2023 — January 2024' },
    current: false,
    stack: ['Vue.js', 'REST APIs', 'JavaScript'],
    bullets: {
      es: [
        'Desarrollo de soluciones web a medida para pymes y proyectos independientes.',
        'Creación de dashboards interactivos para la toma de decisiones del negocio.',
        'Integración de APIs externas y optimización del rendimiento de aplicaciones existentes.',
        'Sistema de monitoreo financiero que contribuyó a mejorar aproximadamente un 40 % la eficiencia de procesos internos.'
      ],
      en: [
        'Developed custom web solutions for SMEs and independent projects.',
        'Created interactive dashboards for business decision-making.',
        'Integrated external APIs and optimized existing application performance.',
        'Implemented a financial monitoring system that contributed to approximately 40% improvement in internal process efficiency.'
      ]
    }
  },
  {
    company: 'Cootranshuila — Neiva, Colombia',
    role: { es: 'Desarrollador Backend', en: 'Backend Developer' },
    period: { es: 'Febrero 2020 — Mayo 2023', en: 'February 2020 — May 2023' },
    current: false,
    stack: ['Vue.js', 'TypeScript', 'JavaScript'],
    bullets: {
      es: [
        'Lideré el desarrollo frontend de software logístico y contable.',
        'Construí dashboards por rol con Vue.js para operación y finanzas.',
        'Colaboré con equipos backend en la optimización de venta de tiquetes, gestión de rutas y conciliación financiera.',
        'Ayudé a reducir gastos operativos y aumentar la rentabilidad al eliminar dependencia de plataformas de terceros.'
      ],
      en: [
        'Led frontend development for logistics and accounting software.',
        'Built role-specific dashboards using Vue.js.',
        'Collaborated with backend teams to optimize ticket sales, route management, and financial reconciliation.',
        'Helped reduce operating expenses and increase profitability by eliminating dependencies on third-party platforms.'
      ]
    }
  }
];

const PROJECTS = [
  {
    visual: 'health',
    category: { es: 'Gestión en salud', en: 'Healthcare management' },
    title: { es: 'Sistema clínico y contable', en: 'Clinical & accounting system' },
    desc: { es: 'Plataforma para la gestión médica y administrativa de una clínica: flujo de pacientes, módulos contables y de facturación conectados mediante APIs, con validaciones y lógica dinámica propias del sector salud.', en: 'A platform for a clinic’s medical and administrative management: patient flow, accounting and billing modules connected through APIs, with validations and dynamic logic specific to healthcare.' },
    stack: ['Vue.js', '.NET 8', 'REST APIs'],
    metric: null
  },
  {
    visual: 'finance',
    category: { es: 'Finanzas y monitoreo', en: 'Finance & monitoring' },
    title: { es: 'Monitoreo financiero y dashboards', en: 'Financial monitoring & dashboards' },
    desc: { es: 'Sistema de monitoreo financiero y paneles interactivos para que la dirección siga la operación en tiempo real y tome decisiones con datos, no con intuición.', en: 'A financial monitoring system and interactive dashboards so management can follow operations in real time and decide with data, not guesswork.' },
    stack: ['Vue.js', 'JavaScript', 'REST APIs'],
    metric: { value: '~40%', label: { es: 'mejora en la eficiencia de procesos internos', en: 'improvement in internal process efficiency' } }
  },
  {
    visual: 'logistics',
    category: { es: 'Logística y transporte', en: 'Logistics & transportation' },
    title: { es: 'Logística, tiquetes y conciliación', en: 'Logistics, ticketing & reconciliation' },
    desc: { es: 'Software logístico y contable para una cooperativa de transporte: venta de tiquetes, gestión de rutas y conciliación financiera en una sola plataforma propia, sin comisiones a terceros.', en: 'Logistics and accounting software for a transportation cooperative: ticket sales, route management and financial reconciliation in a single owned platform, with no third-party commissions.' },
    stack: ['Vue.js', 'TypeScript', 'REST APIs'],
    metric: null
  },
  {
    visual: 'custom',
    category: { es: 'Aplicaciones empresariales a medida', en: 'Custom business applications' },
    title: { es: 'Sistemas internos para pymes', en: 'Internal systems for SMEs' },
    desc: { es: 'Soluciones web internas construidas alrededor de la operación de cada negocio: menos hojas de cálculo sueltas, menos trabajo repetitivo y procesos ordenados en un solo lugar.', en: 'Internal web solutions built around each business’s operation: fewer loose spreadsheets, less repetitive work, and processes organized in one place.' },
    stack: ['Angular', 'React', 'Vue.js', '.NET 8'],
    metric: null
  }
];

const STACK_GROUPS = [
  {
    id: 'frontend',
    title: { es: 'Frontend', en: 'Frontend' },
    items: ['Vue.js', 'React', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
    note: null
  },
  {
    id: 'backend',
    title: { es: 'Backend', en: 'Backend' },
    items: ['.NET 8', 'C#', 'Entity Framework Core', 'REST APIs'],
    note: null
  },
  {
    id: 'database',
    title: { es: 'Base de datos', en: 'Database' },
    items: ['SQL Server'],
    note: { es: 'Modelado y acceso a datos para sistemas empresariales con Entity Framework Core.', en: 'Data modeling and access for business systems with Entity Framework Core.' }
  },
  {
    id: 'infra',
    title: { es: 'Infraestructura y arquitectura', en: 'Infrastructure & Architecture' },
    items: ['Docker', 'GitHub Actions', 'Linux', 'Clean Architecture', 'JWT'],
    note: null
  }
];

const PROJECT_TYPE_KEYS = SERVICES.map(s => s.id).concat(['other']);
const PROJECT_TYPES = {
  es: { custom: 'Software a medida', web: 'Aplicación web', management: 'Sistema de gestión empresarial', api: 'API e integraciones', automation: 'Automatización de procesos', dashboards: 'Dashboards y analítica', other: 'Otro / aún no lo sé' },
  en: { custom: 'Custom software', web: 'Web application', management: 'Business management system', api: 'API & integrations', automation: 'Process automation', dashboards: 'Dashboards & analytics', other: "Other / not sure yet" }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { I18N, SERVICES, EXPERIENCE, PROJECTS, STACK_GROUPS, PROJECT_TYPES, PROJECT_TYPE_KEYS };
}
