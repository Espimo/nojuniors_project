/**
 * NOJUNIORS - Mock Data & App Logic
 * Este archivo contiene todos los datos de prueba y la lógica de la aplicación
 */

// ============================================
// MOCK DATA
// ============================================

const MOCK_DATA = {
  // Usuario actual (simula sesión)
  currentUser: null,
  
  // Usuarios de prueba
  users: {
    juniors: [
      {
        id: 'junior-1',
        email: 'maria.garcia@uc3m.es',
        password: 'demo123',
        role: 'junior',
        firstName: 'María',
        lastName: 'García López',
        phone: '+34 612 345 678',
        university: 'Universidad Carlos III de Madrid',
        degree: 'Ingeniería Informática',
        graduationYear: 2025,
        bio: 'Estudiante apasionada por el desarrollo web y la experiencia de usuario. Busco mi primera oportunidad profesional para aplicar mis conocimientos en proyectos reales.',
        linkedinUrl: 'https://linkedin.com/in/mariagarcia',
        portfolioUrl: 'https://mariagarcia.dev',
        cvUrl: '/assets/cv-maria-garcia.pdf',
        skills: ['React', 'JavaScript', 'HTML/CSS', 'Figma', 'Git'],
        availabilityHours: 20,
        status: 'active',
        onboardingCompleted: true,
        avatar: 'MG',
        createdAt: '2024-09-15'
      },
      {
        id: 'junior-2',
        email: 'carlos.martinez@upm.es',
        password: 'demo123',
        role: 'junior',
        firstName: 'Carlos',
        lastName: 'Martínez Ruiz',
        phone: '+34 623 456 789',
        university: 'Universidad Politécnica de Madrid',
        degree: 'Ciencia de Datos',
        graduationYear: 2024,
        bio: 'Apasionado por el análisis de datos y machine learning. Experiencia en proyectos académicos con Python y SQL.',
        linkedinUrl: 'https://linkedin.com/in/carlosmartinez',
        portfolioUrl: null,
        cvUrl: '/assets/cv-carlos-martinez.pdf',
        skills: ['Python', 'SQL', 'Pandas', 'Machine Learning', 'Power BI'],
        availabilityHours: 15,
        status: 'active',
        onboardingCompleted: true,
        avatar: 'CM',
        createdAt: '2024-10-01'
      },
      {
        id: 'junior-3',
        email: 'laura.fernandez@ucm.es',
        password: 'demo123',
        role: 'junior',
        firstName: 'Laura',
        lastName: 'Fernández Sánchez',
        phone: '+34 634 567 890',
        university: 'Universidad Complutense de Madrid',
        degree: 'Marketing Digital',
        graduationYear: 2025,
        bio: 'Creativa y analítica. Me encanta combinar estrategia con creatividad en campañas de marketing digital.',
        linkedinUrl: 'https://linkedin.com/in/laurafernandez',
        portfolioUrl: 'https://laurafernandez.com',
        cvUrl: '/assets/cv-laura-fernandez.pdf',
        skills: ['Google Ads', 'Meta Ads', 'SEO', 'Analytics', 'Copywriting'],
        availabilityHours: 15,
        status: 'active',
        onboardingCompleted: false,
        avatar: 'LF',
        createdAt: '2024-11-20'
      },
      {
        id: 'junior-4',
        email: 'pablo.jimenez@uab.es',
        password: 'demo123',
        role: 'junior',
        firstName: 'Pablo',
        lastName: 'Jiménez Torres',
        phone: '+34 645 678 901',
        university: 'Universitat Autònoma de Barcelona',
        degree: 'Diseño UX/UI',
        graduationYear: 2024,
        bio: 'Diseñador UX/UI con ojo para el detalle. Creo experiencias digitales centradas en el usuario.',
        linkedinUrl: 'https://linkedin.com/in/pablojimenez',
        portfolioUrl: 'https://pablojimenez.design',
        cvUrl: '/assets/cv-pablo-jimenez.pdf',
        skills: ['Figma', 'Adobe XD', 'UI Design', 'User Research', 'Prototyping'],
        availabilityHours: 20,
        status: 'active',
        onboardingCompleted: true,
        avatar: 'PJ',
        createdAt: '2024-08-10'
      }
    ],
    
    empresas: [
      {
        id: 'empresa-1',
        email: 'hr@techstartup.es',
        password: 'demo123',
        role: 'empresa',
        companyName: 'TechStartup Madrid',
        cif: 'B12345678',
        industry: 'Tecnología',
        size: '20-50 empleados',
        website: 'https://techstartup.es',
        linkedin: 'https://linkedin.com/company/techstartup',
        logoUrl: null,
        contactName: 'Ana Rodríguez',
        contactRole: 'Head of People',
        contactEmail: 'ana@techstartup.es',
        contactPhone: '+34 910 123 456',
        stripeCustomerId: 'cus_test123',
        status: 'active',
        onboardingCompleted: true,
        avatar: 'TS',
        createdAt: '2024-07-01'
      },
      {
        id: 'empresa-2',
        email: 'contacto@dataanalytics.com',
        password: 'demo123',
        role: 'empresa',
        companyName: 'DataAnalytics Pro',
        cif: 'B87654321',
        industry: 'Consultoría',
        size: '10-20 empleados',
        website: 'https://dataanalytics.com',
        linkedin: 'https://linkedin.com/company/dataanalyticspro',
        logoUrl: null,
        contactName: 'Miguel López',
        contactRole: 'CEO',
        contactEmail: 'miguel@dataanalytics.com',
        contactPhone: '+34 911 234 567',
        stripeCustomerId: 'cus_test456',
        status: 'active',
        onboardingCompleted: true,
        avatar: 'DA',
        createdAt: '2024-08-15'
      },
      {
        id: 'empresa-3',
        email: 'rrhh@ecommercegrow.es',
        password: 'demo123',
        role: 'empresa',
        companyName: 'EcommerceGrow',
        cif: 'B11223344',
        industry: 'E-commerce',
        size: '50-100 empleados',
        website: 'https://ecommercegrow.es',
        linkedin: 'https://linkedin.com/company/ecommercegrow',
        logoUrl: null,
        contactName: 'Elena Martín',
        contactRole: 'HR Manager',
        contactEmail: 'elena@ecommercegrow.es',
        contactPhone: '+34 912 345 678',
        stripeCustomerId: 'cus_test789',
        status: 'active',
        onboardingCompleted: true,
        avatar: 'EG',
        createdAt: '2024-06-20'
      }
    ],
    
    admin: {
      id: 'admin-1',
      email: 'admin@nojuniors.es',
      password: 'admin123',
      role: 'admin',
      name: 'Administrador',
      avatar: 'AD'
    }
  },
  
  // Proyectos
  projects: [
    {
      id: 'project-1',
      companyId: 'empresa-1',
      title: 'Desarrollo Frontend Dashboard Analytics',
      description: 'Buscamos un junior para desarrollar el frontend de nuestro nuevo dashboard de analytics. El proyecto incluye la implementación de gráficos interactivos, tablas de datos y filtros avanzados utilizando React y Chart.js.',
      area: 'dev',
      skillsRequired: ['React', 'JavaScript', 'HTML/CSS', 'Chart.js'],
      durationMonths: 3,
      hoursPerWeek: 15,
      compensationMonthly: 300,
      mentorName: 'David García',
      mentorEmail: 'david@techstartup.es',
      mentorAvailability: 2,
      status: 'open',
      createdAt: '2024-12-01',
      approvedAt: '2024-12-02'
    },
    {
      id: 'project-2',
      companyId: 'empresa-2',
      title: 'Análisis de Datos de Clientes',
      description: 'Proyecto de análisis de datos para identificar patrones de comportamiento de clientes. El junior trabajará con Python, SQL y herramientas de visualización para crear informes y dashboards.',
      area: 'data',
      skillsRequired: ['Python', 'SQL', 'Pandas', 'Power BI'],
      durationMonths: 6,
      hoursPerWeek: 20,
      compensationMonthly: 400,
      mentorName: 'Sara Vega',
      mentorEmail: 'sara@dataanalytics.com',
      mentorAvailability: 3,
      status: 'open',
      createdAt: '2024-11-15',
      approvedAt: '2024-11-16'
    },
    {
      id: 'project-3',
      companyId: 'empresa-3',
      title: 'Rediseño UX/UI App Móvil',
      description: 'Rediseño completo de nuestra aplicación móvil de e-commerce. El proyecto incluye investigación de usuarios, wireframes, diseño visual y prototipado interactivo.',
      area: 'design',
      skillsRequired: ['Figma', 'UI Design', 'User Research', 'Prototyping'],
      durationMonths: 3,
      hoursPerWeek: 15,
      compensationMonthly: 350,
      mentorName: 'Carmen Ruiz',
      mentorEmail: 'carmen@ecommercegrow.es',
      mentorAvailability: 2,
      status: 'open',
      createdAt: '2024-12-10',
      approvedAt: '2024-12-11'
    },
    {
      id: 'project-4',
      companyId: 'empresa-3',
      title: 'Estrategia de Marketing Digital',
      description: 'Desarrollar e implementar una estrategia de marketing digital para aumentar la visibilidad de marca. Incluye gestión de redes sociales, campañas de ads y análisis de métricas.',
      area: 'marketing',
      skillsRequired: ['Google Ads', 'Meta Ads', 'SEO', 'Analytics'],
      durationMonths: 6,
      hoursPerWeek: 20,
      compensationMonthly: 350,
      mentorName: 'Roberto Silva',
      mentorEmail: 'roberto@ecommercegrow.es',
      mentorAvailability: 3,
      status: 'in_progress',
      createdAt: '2024-10-01',
      approvedAt: '2024-10-02'
    },
    {
      id: 'project-5',
      companyId: 'empresa-1',
      title: 'API REST Backend Node.js',
      description: 'Desarrollo de APIs REST para nuestra plataforma. El junior trabajará con Node.js, Express y PostgreSQL para crear endpoints seguros y escalables.',
      area: 'dev',
      skillsRequired: ['Node.js', 'Express', 'PostgreSQL', 'REST API'],
      durationMonths: 6,
      hoursPerWeek: 20,
      compensationMonthly: 400,
      mentorName: 'David García',
      mentorEmail: 'david@techstartup.es',
      mentorAvailability: 3,
      status: 'pending_approval',
      createdAt: '2024-12-20',
      approvedAt: null
    }
  ],
  
  // Hitos de proyectos
  milestones: [
    // Project 1 milestones
    { id: 'mile-1-1', projectId: 'project-1', title: 'Setup inicial y diseño de componentes', description: 'Configurar el proyecto React y crear los componentes base del dashboard', expectedDeliverable: 'Repositorio configurado con componentes base', orderNumber: 1, estimatedWeeks: 2 },
    { id: 'mile-1-2', projectId: 'project-1', title: 'Implementación de gráficos', description: 'Integrar Chart.js y crear gráficos de líneas, barras y pie charts', expectedDeliverable: 'Dashboard con gráficos funcionales', orderNumber: 2, estimatedWeeks: 3 },
    { id: 'mile-1-3', projectId: 'project-1', title: 'Tablas y filtros avanzados', description: 'Crear tablas de datos con ordenación, paginación y filtros', expectedDeliverable: 'Tablas interactivas con filtros', orderNumber: 3, estimatedWeeks: 3 },
    { id: 'mile-1-4', projectId: 'project-1', title: 'Pulido final y documentación', description: 'Refinar UI/UX, optimizar rendimiento y documentar código', expectedDeliverable: 'Dashboard completo y documentado', orderNumber: 4, estimatedWeeks: 2 },
    
    // Project 2 milestones
    { id: 'mile-2-1', projectId: 'project-2', title: 'Exploración y limpieza de datos', description: 'Explorar datasets, identificar problemas de calidad y limpiar datos', expectedDeliverable: 'Dataset limpio y documentado', orderNumber: 1, estimatedWeeks: 3 },
    { id: 'mile-2-2', projectId: 'project-2', title: 'Análisis exploratorio', description: 'Realizar análisis exploratorio e identificar patrones iniciales', expectedDeliverable: 'Informe de análisis exploratorio', orderNumber: 2, estimatedWeeks: 4 },
    { id: 'mile-2-3', projectId: 'project-2', title: 'Modelado predictivo', description: 'Crear modelos de segmentación y predicción de comportamiento', expectedDeliverable: 'Modelos entrenados y validados', orderNumber: 3, estimatedWeeks: 6 },
    { id: 'mile-2-4', projectId: 'project-2', title: 'Dashboard y presentación', description: 'Crear dashboard interactivo y presentación de resultados', expectedDeliverable: 'Dashboard Power BI y presentación', orderNumber: 4, estimatedWeeks: 3 },
    
    // Project 3 milestones
    { id: 'mile-3-1', projectId: 'project-3', title: 'Research y benchmark', description: 'Investigación de usuarios y análisis de competencia', expectedDeliverable: 'Informe de research', orderNumber: 1, estimatedWeeks: 2 },
    { id: 'mile-3-2', projectId: 'project-3', title: 'Wireframes y arquitectura', description: 'Crear wireframes de baja fidelidad y definir arquitectura de información', expectedDeliverable: 'Wireframes completos', orderNumber: 2, estimatedWeeks: 3 },
    { id: 'mile-3-3', projectId: 'project-3', title: 'Diseño visual', description: 'Diseño de alta fidelidad siguiendo guía de estilo', expectedDeliverable: 'Diseños en Figma', orderNumber: 3, estimatedWeeks: 4 },
    { id: 'mile-3-4', projectId: 'project-3', title: 'Prototipo interactivo', description: 'Crear prototipo navegable y realizar tests de usabilidad', expectedDeliverable: 'Prototipo Figma + informe tests', orderNumber: 4, estimatedWeeks: 3 },
    
    // Project 4 milestones
    { id: 'mile-4-1', projectId: 'project-4', title: 'Auditoría y estrategia', description: 'Auditar presencia digital actual y definir estrategia', expectedDeliverable: 'Documento de estrategia', orderNumber: 1, estimatedWeeks: 3 },
    { id: 'mile-4-2', projectId: 'project-4', title: 'Setup campañas', description: 'Configurar cuentas publicitarias y lanzar primeras campañas', expectedDeliverable: 'Campañas activas', orderNumber: 2, estimatedWeeks: 4 },
    { id: 'mile-4-3', projectId: 'project-4', title: 'Optimización y contenido', description: 'Optimizar campañas basado en datos y crear calendario de contenido', expectedDeliverable: 'Informe de optimización + calendario', orderNumber: 3, estimatedWeeks: 8 },
    { id: 'mile-4-4', projectId: 'project-4', title: 'Informe final y recomendaciones', description: 'Crear informe de resultados y recomendaciones futuras', expectedDeliverable: 'Informe final completo', orderNumber: 4, estimatedWeeks: 3 }
  ],
  
  // Aplicaciones
  applications: [
    {
      id: 'app-1',
      projectId: 'project-1',
      juniorId: 'junior-1',
      motivationLetter: 'Me apasiona el desarrollo frontend y React es mi tecnología favorita. He trabajado en proyectos académicos similares y creo que puedo aportar valor desde el primer día.',
      status: 'pending',
      appliedAt: '2024-12-15',
      reviewedAt: null
    },
    {
      id: 'app-2',
      projectId: 'project-2',
      juniorId: 'junior-2',
      motivationLetter: 'Como estudiante de Ciencia de Datos, este proyecto es exactamente lo que busco. Tengo experiencia con Python y Pandas, y estoy ansioso por aplicar mis conocimientos en un proyecto real.',
      status: 'accepted',
      appliedAt: '2024-11-20',
      reviewedAt: '2024-11-22'
    },
    {
      id: 'app-3',
      projectId: 'project-3',
      juniorId: 'junior-4',
      motivationLetter: 'El diseño UX/UI es mi pasión. He realizado varios proyectos de rediseño en la universidad y me encantaría aplicar mis habilidades en un proyecto real de e-commerce.',
      status: 'pending',
      appliedAt: '2024-12-18',
      reviewedAt: null
    },
    {
      id: 'app-4',
      projectId: 'project-4',
      juniorId: 'junior-3',
      motivationLetter: 'El marketing digital es mi vocación. Tengo certificaciones en Google Ads y Meta Blueprint, y estoy emocionada por poner en práctica mis conocimientos.',
      status: 'accepted',
      appliedAt: '2024-10-10',
      reviewedAt: '2024-10-12'
    },
    {
      id: 'app-5',
      projectId: 'project-1',
      juniorId: 'junior-2',
      motivationLetter: 'Aunque mi especialidad es data, también tengo experiencia en desarrollo web. Me gustaría ampliar mis habilidades trabajando en frontend.',
      status: 'rejected',
      appliedAt: '2024-12-10',
      reviewedAt: '2024-12-12'
    }
  ],
  
  // Apprenticeships activos
  apprenticeships: [
    {
      id: 'apprenticeship-1',
      projectId: 'project-4',
      juniorId: 'junior-3',
      companyId: 'empresa-3',
      startDate: '2024-10-15',
      endDate: '2025-04-15',
      status: 'active',
      stripeSubscriptionId: 'sub_test123',
      completionPercentage: 45,
      createdAt: '2024-10-12',
      completedAt: null
    }
  ],
  
  // Progreso de hitos en apprenticeships
  apprenticeshipMilestones: [
    { id: 'am-1', apprenticeshipId: 'apprenticeship-1', milestoneId: 'mile-4-1', status: 'approved', completedAt: '2024-11-05', approvedAt: '2024-11-07', approvedBy: 'empresa-3' },
    { id: 'am-2', apprenticeshipId: 'apprenticeship-1', milestoneId: 'mile-4-2', status: 'approved', completedAt: '2024-12-01', approvedAt: '2024-12-03', approvedBy: 'empresa-3' },
    { id: 'am-3', apprenticeshipId: 'apprenticeship-1', milestoneId: 'mile-4-3', status: 'pending', completedAt: null, approvedAt: null, approvedBy: null },
    { id: 'am-4', apprenticeshipId: 'apprenticeship-1', milestoneId: 'mile-4-4', status: 'pending', completedAt: null, approvedAt: null, approvedBy: null }
  ],
  
  // Registro de horas
  timeLogs: [
    { id: 'tl-1', apprenticeshipId: 'apprenticeship-1', date: '2024-12-23', hours: 4, description: 'Análisis de métricas de campaña' },
    { id: 'tl-2', apprenticeshipId: 'apprenticeship-1', date: '2024-12-24', hours: 3, description: 'Creación de contenido para redes' },
    { id: 'tl-3', apprenticeshipId: 'apprenticeship-1', date: '2024-12-26', hours: 5, description: 'Optimización de campañas Google Ads' },
    { id: 'tl-4', apprenticeshipId: 'apprenticeship-1', date: '2024-12-27', hours: 4, description: 'Reunión con mentor y ajustes' }
  ],
  
  // Mensajes/Chat
  messages: [
    { id: 'msg-1', apprenticeshipId: 'apprenticeship-1', senderId: 'junior-3', content: 'Hola Roberto, he terminado el análisis de la primera semana de campañas. ¿Podemos revisar los resultados?', sentAt: '2024-12-20T10:30:00' },
    { id: 'msg-2', apprenticeshipId: 'apprenticeship-1', senderId: 'empresa-3', content: 'Perfecto Laura, los resultados se ven muy bien. Agenda una reunión para mañana a las 11:00.', sentAt: '2024-12-20T11:15:00' },
    { id: 'msg-3', apprenticeshipId: 'apprenticeship-1', senderId: 'junior-3', content: 'Agendado. Te envío el documento con el análisis completo antes de la reunión.', sentAt: '2024-12-20T11:20:00' }
  ],
  
  // Certificados
  certificates: [
    {
      id: 'cert-1',
      apprenticeshipId: 'apprenticeship-completed-1',
      juniorId: 'junior-4',
      certificateUrl: '/assets/certificates/cert-pablo-jimenez.pdf',
      issuedAt: '2024-09-30',
      projectTitle: 'Diseño de Landing Page Corporativa',
      companyName: 'Agencia Creativa XYZ',
      skills: ['Figma', 'UI Design', 'Responsive Design'],
      duration: 3
    }
  ],
  
  // Catálogo de skills
  skills: [
    // Technical - Development
    { id: 'skill-1', name: 'JavaScript', category: 'technical' },
    { id: 'skill-2', name: 'React', category: 'technical' },
    { id: 'skill-3', name: 'Node.js', category: 'technical' },
    { id: 'skill-4', name: 'Python', category: 'technical' },
    { id: 'skill-5', name: 'SQL', category: 'technical' },
    { id: 'skill-6', name: 'HTML/CSS', category: 'technical' },
    { id: 'skill-7', name: 'TypeScript', category: 'technical' },
    { id: 'skill-8', name: 'Git', category: 'technical' },
    { id: 'skill-9', name: 'REST API', category: 'technical' },
    { id: 'skill-10', name: 'PostgreSQL', category: 'technical' },
    { id: 'skill-11', name: 'Express', category: 'technical' },
    { id: 'skill-12', name: 'Chart.js', category: 'technical' },
    
    // Technical - Data
    { id: 'skill-13', name: 'Pandas', category: 'technical' },
    { id: 'skill-14', name: 'Machine Learning', category: 'technical' },
    { id: 'skill-15', name: 'Power BI', category: 'technical' },
    { id: 'skill-16', name: 'Tableau', category: 'technical' },
    { id: 'skill-17', name: 'Excel Avanzado', category: 'technical' },
    
    // Technical - Design
    { id: 'skill-18', name: 'Figma', category: 'technical' },
    { id: 'skill-19', name: 'Adobe XD', category: 'technical' },
    { id: 'skill-20', name: 'UI Design', category: 'technical' },
    { id: 'skill-21', name: 'User Research', category: 'technical' },
    { id: 'skill-22', name: 'Prototyping', category: 'technical' },
    { id: 'skill-23', name: 'Illustrator', category: 'technical' },
    { id: 'skill-24', name: 'Photoshop', category: 'technical' },
    
    // Technical - Marketing
    { id: 'skill-25', name: 'Google Ads', category: 'technical' },
    { id: 'skill-26', name: 'Meta Ads', category: 'technical' },
    { id: 'skill-27', name: 'SEO', category: 'technical' },
    { id: 'skill-28', name: 'Analytics', category: 'technical' },
    { id: 'skill-29', name: 'Copywriting', category: 'technical' },
    { id: 'skill-30', name: 'Email Marketing', category: 'technical' },
    
    // Soft Skills
    { id: 'skill-31', name: 'Comunicación', category: 'soft' },
    { id: 'skill-32', name: 'Trabajo en equipo', category: 'soft' },
    { id: 'skill-33', name: 'Resolución de problemas', category: 'soft' },
    { id: 'skill-34', name: 'Gestión del tiempo', category: 'soft' }
  ],
  
  // Universidades
  universities: [
    { id: 'uni-1', name: 'Universidad Carlos III de Madrid', shortName: 'UC3M', city: 'Madrid', convenio: true },
    { id: 'uni-2', name: 'Universidad Politécnica de Madrid', shortName: 'UPM', city: 'Madrid', convenio: true },
    { id: 'uni-3', name: 'Universidad Complutense de Madrid', shortName: 'UCM', city: 'Madrid', convenio: false },
    { id: 'uni-4', name: 'Universitat Autònoma de Barcelona', shortName: 'UAB', city: 'Barcelona', convenio: true },
    { id: 'uni-5', name: 'Universitat Politècnica de Catalunya', shortName: 'UPC', city: 'Barcelona', convenio: false },
    { id: 'uni-6', name: 'Universidad de Valencia', shortName: 'UV', city: 'Valencia', convenio: false }
  ],
  
  // Stats para admin
  stats: {
    totalJuniors: 127,
    activeJuniors: 89,
    certifiedJuniors: 34,
    totalEmpresas: 28,
    activeEmpresas: 22,
    openProjects: 15,
    inProgressProjects: 12,
    completedProjects: 23,
    mrr: 4200,
    completionRate: 78
  }
};

// ============================================
// HELPER FUNCTIONS
// ============================================

// Obtener datos de empresa por ID
function getCompanyById(companyId) {
  return MOCK_DATA.users.empresas.find(e => e.id === companyId);
}

// Obtener datos de junior por ID
function getJuniorById(juniorId) {
  return MOCK_DATA.users.juniors.find(j => j.id === juniorId);
}

// Obtener proyecto por ID
function getProjectById(projectId) {
  return MOCK_DATA.projects.find(p => p.id === projectId);
}

// Obtener hitos de un proyecto
function getMilestonesByProjectId(projectId) {
  return MOCK_DATA.milestones.filter(m => m.projectId === projectId).sort((a, b) => a.orderNumber - b.orderNumber);
}

// Obtener aplicaciones de un junior
function getApplicationsByJuniorId(juniorId) {
  return MOCK_DATA.applications.filter(a => a.juniorId === juniorId);
}

// Obtener aplicaciones de un proyecto
function getApplicationsByProjectId(projectId) {
  return MOCK_DATA.applications.filter(a => a.projectId === projectId);
}

// Obtener apprenticeship activo de un junior
function getActiveApprenticeshipByJuniorId(juniorId) {
  return MOCK_DATA.apprenticeships.find(a => a.juniorId === juniorId && a.status === 'active');
}

// Obtener apprenticeships de una empresa
function getApprenticeshipsByCompanyId(companyId) {
  return MOCK_DATA.apprenticeships.filter(a => a.companyId === companyId);
}

// Obtener proyectos de una empresa
function getProjectsByCompanyId(companyId) {
  return MOCK_DATA.projects.filter(p => p.companyId === companyId);
}

// Calcular match score entre junior y proyecto
function calculateMatchScore(junior, project) {
  if (!junior || !project) return 0;
  
  let score = 0;
  
  // Skills match (50%)
  const matchingSkills = junior.skills.filter(skill => 
    project.skillsRequired.some(req => req.toLowerCase() === skill.toLowerCase())
  );
  const skillScore = (matchingSkills.length / project.skillsRequired.length) * 50;
  score += skillScore;
  
  // Availability match (30%)
  if (junior.availabilityHours >= project.hoursPerWeek) {
    score += 30;
  } else {
    score += (junior.availabilityHours / project.hoursPerWeek) * 30;
  }
  
  // Random factor for demo (20%)
  score += Math.random() * 20;
  
  return Math.min(Math.round(score), 100);
}

// Obtener proyectos recomendados para un junior
function getRecommendedProjects(juniorId, limit = 3) {
  const junior = getJuniorById(juniorId);
  if (!junior) return [];
  
  const openProjects = MOCK_DATA.projects.filter(p => p.status === 'open');
  
  const projectsWithScore = openProjects.map(project => ({
    ...project,
    company: getCompanyById(project.companyId),
    matchScore: calculateMatchScore(junior, project)
  }));
  
  return projectsWithScore
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, limit);
}

// Formatear fecha
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

// Formatear moneda
function formatCurrency(amount) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
  }).format(amount);
}

// Obtener etiqueta de área
function getAreaLabel(area) {
  const labels = {
    'dev': 'Desarrollo',
    'data': 'Data',
    'design': 'Diseño',
    'marketing': 'Marketing'
  };
  return labels[area] || area;
}

// Obtener clase de badge según área
function getAreaBadgeClass(area) {
  const classes = {
    'dev': 'badge-primary',
    'data': 'badge-success',
    'design': 'badge-secondary',
    'marketing': 'badge-warning'
  };
  return classes[area] || 'badge-gray';
}

// Obtener etiqueta de status
function getStatusLabel(status) {
  const labels = {
    'pending': 'Pendiente',
    'pending_approval': 'En revisión',
    'open': 'Abierto',
    'in_progress': 'En curso',
    'completed': 'Completado',
    'closed': 'Cerrado',
    'accepted': 'Aceptada',
    'rejected': 'Rechazada',
    'active': 'Activo',
    'cancelled': 'Cancelado',
    'approved': 'Aprobado'
  };
  return labels[status] || status;
}

// Obtener clase de badge según status
function getStatusBadgeClass(status) {
  const classes = {
    'pending': 'badge-warning',
    'pending_approval': 'badge-warning',
    'open': 'badge-success',
    'in_progress': 'badge-primary',
    'completed': 'badge-success',
    'closed': 'badge-gray',
    'accepted': 'badge-success',
    'rejected': 'badge-error',
    'active': 'badge-success',
    'cancelled': 'badge-error',
    'approved': 'badge-success'
  };
  return classes[status] || 'badge-gray';
}

// ============================================
// SESSION MANAGEMENT
// ============================================

function setCurrentUser(user) {
  MOCK_DATA.currentUser = user;
  localStorage.setItem('currentUser', JSON.stringify(user));
}

function getCurrentUser() {
  if (MOCK_DATA.currentUser) return MOCK_DATA.currentUser;
  
  const stored = localStorage.getItem('currentUser');
  if (stored) {
    MOCK_DATA.currentUser = JSON.parse(stored);
    return MOCK_DATA.currentUser;
  }
  return null;
}

function logout() {
  MOCK_DATA.currentUser = null;
  localStorage.removeItem('currentUser');
  window.location.href = '../../index.html';
}

function login(email, password) {
  // Check juniors
  const junior = MOCK_DATA.users.juniors.find(j => j.email === email && j.password === password);
  if (junior) {
    setCurrentUser(junior);
    return { success: true, user: junior, redirect: '../junior/dashboard.html' };
  }
  
  // Check empresas
  const empresa = MOCK_DATA.users.empresas.find(e => e.email === email && e.password === password);
  if (empresa) {
    setCurrentUser(empresa);
    return { success: true, user: empresa, redirect: '../empresa/dashboard.html' };
  }
  
  // Check admin
  if (MOCK_DATA.users.admin.email === email && MOCK_DATA.users.admin.password === password) {
    setCurrentUser(MOCK_DATA.users.admin);
    return { success: true, user: MOCK_DATA.users.admin, redirect: '../admin/dashboard.html' };
  }
  
  return { success: false, error: 'Email o contraseña incorrectos' };
}

// ============================================
// UI HELPERS
// ============================================

// Mostrar toast notification
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  
  toast.textContent = message;
  toast.className = `toast ${type} active`;
  
  setTimeout(() => {
    toast.classList.remove('active');
  }, 3000);
}

// Toggle modal
function toggleModal(modalId, show = true) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  
  if (show) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  } else {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Toggle sidebar (mobile)
function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    sidebar.classList.toggle('active');
  }
}

// Toggle dropdown
function toggleDropdown(event) {
  event.stopPropagation();
  const dropdown = event.currentTarget.closest('.dropdown');
  dropdown.classList.toggle('active');
}

// Close all dropdowns when clicking outside
document.addEventListener('click', () => {
  document.querySelectorAll('.dropdown.active').forEach(d => d.classList.remove('active'));
});

// Toggle tabs
function switchTab(tabGroup, tabId) {
  // Update tab buttons
  document.querySelectorAll(`[data-tab-group="${tabGroup}"] .tab`).forEach(tab => {
    tab.classList.toggle('active', tab.dataset.tab === tabId);
  });
  
  // Update tab content
  document.querySelectorAll(`[data-tab-content="${tabGroup}"]`).forEach(content => {
    content.classList.toggle('active', content.id === tabId);
  });
}

// Toggle navbar mobile menu
function toggleNavbar() {
  const nav = document.querySelector('.navbar-nav');
  if (nav) {
    nav.classList.toggle('active');
  }
}

// Render skill tags
function renderSkillTags(skills, container) {
  if (!container) return;
  container.innerHTML = skills.map(skill => `<span class="tag">${skill}</span>`).join('');
}

// Render project cards
function renderProjectCards(projects, container) {
  if (!container) return;
  
  container.innerHTML = projects.map(project => {
    const company = getCompanyById(project.companyId);
    return `
      <div class="project-card card-hover" onclick="viewProject('${project.id}')">
        <div class="project-card-header">
          <div class="project-card-logo">${company?.avatar || 'NA'}</div>
          <div>
            <div class="project-card-title">${project.title}</div>
            <div class="project-card-company">${company?.companyName || 'Empresa'}</div>
          </div>
        </div>
        <div class="project-card-body">
          <p class="text-sm text-gray-600 mb-4">${project.description.substring(0, 120)}...</p>
          <div class="project-card-tags">
            ${project.skillsRequired.map(skill => `<span class="tag">${skill}</span>`).join('')}
          </div>
        </div>
        <div class="project-card-footer">
          <div class="project-card-meta">
            <span>📅 ${project.durationMonths} meses</span>
            <span>⏰ ${project.hoursPerWeek}h/sem</span>
          </div>
          <span class="badge ${getAreaBadgeClass(project.area)}">${getAreaLabel(project.area)}</span>
        </div>
      </div>
    `;
  }).join('');
}

// Initialize page based on user role
function initPage() {
  const user = getCurrentUser();
  
  // Update user info in UI
  const userNameElements = document.querySelectorAll('[data-user-name]');
  const userAvatarElements = document.querySelectorAll('[data-user-avatar]');
  
  if (user) {
    userNameElements.forEach(el => {
      el.textContent = user.firstName || user.companyName || user.name || 'Usuario';
    });
    userAvatarElements.forEach(el => {
      el.textContent = user.avatar || 'U';
    });
  }
}

// Document ready
document.addEventListener('DOMContentLoaded', initPage);

// ============================================
// EXPORT FOR GLOBAL ACCESS
// ============================================

window.MOCK_DATA = MOCK_DATA;
window.getCompanyById = getCompanyById;
window.getJuniorById = getJuniorById;
window.getProjectById = getProjectById;
window.getMilestonesByProjectId = getMilestonesByProjectId;
window.getApplicationsByJuniorId = getApplicationsByJuniorId;
window.getApplicationsByProjectId = getApplicationsByProjectId;
window.getActiveApprenticeshipByJuniorId = getActiveApprenticeshipByJuniorId;
window.getApprenticeshipsByCompanyId = getApprenticeshipsByCompanyId;
window.getProjectsByCompanyId = getProjectsByCompanyId;
window.calculateMatchScore = calculateMatchScore;
window.getRecommendedProjects = getRecommendedProjects;
window.formatDate = formatDate;
window.formatCurrency = formatCurrency;
window.getAreaLabel = getAreaLabel;
window.getAreaBadgeClass = getAreaBadgeClass;
window.getStatusLabel = getStatusLabel;
window.getStatusBadgeClass = getStatusBadgeClass;
window.setCurrentUser = setCurrentUser;
window.getCurrentUser = getCurrentUser;
window.logout = logout;
window.login = login;
window.showToast = showToast;
window.toggleModal = toggleModal;
window.toggleSidebar = toggleSidebar;
window.toggleDropdown = toggleDropdown;
window.switchTab = switchTab;
window.toggleNavbar = toggleNavbar;
window.renderSkillTags = renderSkillTags;
window.renderProjectCards = renderProjectCards;
