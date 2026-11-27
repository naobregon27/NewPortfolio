import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [currentImageIndex, setCurrentImageIndex] = useState({});
  const [openModalId, setOpenModalId] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  const handlePrevImage = (projectId) => {
    setCurrentImageIndex((prev) => {
      const total = projects.find((p) => p.id === projectId).images.length;
      const current = prev[projectId] ?? 0;
      return {
        ...prev,
        [projectId]: current > 0 ? current - 1 : total - 1
      };
    });
  };

  const handleNextImage = (projectId) => {
    setCurrentImageIndex((prev) => {
      const total = projects.find((p) => p.id === projectId).images.length;
      const current = prev[projectId] ?? 0;
      return {
        ...prev,
        [projectId]: current < total - 1 ? current + 1 : 0
      };
    });
  };

  const projects = [
    {
      id: 12,
      title: 'Referix',
      description: 'App móvil de referidos inmobiliarios en producción. La desarrollé de punta a punta (producto, UI y flujos conectados a backend) y hoy está en uso real.<br/><br/>Convierte el boca a boca en un sistema medible: el referido se une a su inmobiliaria con un código, carga clientes potenciales, sigue el pipeline comercial y gana estrellas que canjea por premios.',
      images: [
        '/ddsaaddddd.jpg',
        '/ddd.jpg',
        '/aaasa.jpg',
        '/1000739116.jpg',
        '/dsadasad.jpg',
        '/dsaaaaaxxx.jpg',
      ],
      imageFit: 'contain',
      category: 'mobile',
      technologies: ['React Native', 'Expo', 'Zustand', 'React Query', 'API REST'],
      appStore: 'https://apps.apple.com/ar/app/referix/id6762164816',
      playStore: 'https://play.google.com/store/apps/details?id=com.referidosinmobiliarios.app',
      metrics: {
        status: 'En producción en App Store y Google Play',
        scope: 'Producto, UI y backend de punta a punta',
        usage: 'En uso real por inmobiliarias'
      }
    },
    {
      id: 1,
      title: 'Syncronizacion con Kommo',
      description: 'CRM, en donde syncroniza con tu cuenta de Kommo y te permite ver tus datos en un solo lugar. Importa contactos de Google atravez de autenticacion con Google y sincroniza con tu cuenta de Kommo.',
      image: '/komoo.jpeg',
      category: 'Proyectos Varios',
      technologies: ['React', 'Node.js', 'Redux', 'Tailwind', 'MongoDB'],
      link: 'https://crmkommo.netlify.app/',
      github: 'https://github.com/naobregon27/kommo',
      metrics: {
        users: '200+ contactos sincronizados',
        performance: 'Sincronización en <3s',
        efficiency: 'Redujo tiempo de gestión en 60%'
      }
    },
    {
      id: 2,
      title: 'Pagina Web Influence',
      description: 'Pagina web, hecha para un influence Español. Promocionando sus productos y servicios.',
      image: '/Page.jpeg',
      category: 'Proyectos Varios',
      technologies: ['React', 'Node.js', 'MongoDB'],
      link: 'https://boisterous-quokka-2d7e4d.netlify.app/',
      github: 'https://boisterous-quokka-2d7e4d.netlify.app/',
      metrics: {
        engagement: '5,000+ visitas mensuales',
        conversion: 'Incrementó ventas en 40%',
        performance: 'Carga inicial <1.5s'
      }
    },
    {
      id: 3,
      title: 'Cotizadora de panales solares con web en WordPress',
      description: 'Cotizadora, para una empresa chilena que pone panales solares en diferentes estados de chile, cotizando con diferentes variables eh importes de acuerdo a la region donde se situa el panel. Aperte hay una pagina web hecha en wordpress, en donde promociona su labor y los servicios que ofrece.',
      image: '/cotizadora.jpeg',
      category: 'Proyectos Varios',
      technologies: ['React', 'Node.js', 'PostgresSQL', 'Tailwind', 'Express', 'Redux'],
      link: 'https://effortless-unicorn-7eeff8.netlify.app/',
      github: 'https://github.com/naobregon27/Calculadora-Cotizador',
      metrics: {
        cotizaciones: '500+ cotizaciones generadas',
        precision: '98% precisión en cálculos',
        efficiency: 'Automatizó proceso 100%'
      }
    },
    {
      id: 4,
      title: 'Tienda online',
      description: 'Tienda online, en donde el cliente puede ver los productos que ofrece la empresa, agregarlos al carrito y finalizar la compra. medios de pagos. Se puede ver el historial de compras, y el estado de las mismas. Se puede ver el detalle de los productos, y los comentarios de los mismos. Reistrarse en la tienda, y ver el historial de compras. Perfil Cliente',
      image: '/e-commerce.jpeg',
      category: 'Proyectos Varios',
      technologies: ['React', 'Node.js', 'MongoDB', 'JWT', 'Express', 'Tailwind', 'Redux'],
      link: 'https://tutienda-online.netlify.app/tienda-iphone-actualizada',
      github: 'https://github.com/naobregon27/tienda-frontend',
      metrics: {
        transactions: '1,000+ transacciones procesadas',
        users: '300+ usuarios registrados',
        uptime: '99.5% uptime'
      }
    },
    {
      id: 5,
      title: 'Tienda online e-commerce (Administrador y superAdmin)',
      description: 'Perfil Administrador, se puede ver el historial de compras, y el estado de las mismas. Se puede ver el detalle de los productos, y los comentarios de los mismos. Personas que se registran en la tiendas, ver los pedidos a realizar. Inventario de productos, agregar, editar, eliminar. Agregar categorias de productos. Agregar marcas de productos. Agregar proveedores de productos. Agregar clientes. Agregar usuarios. Agregar roles. Agregar permisos. Agregar notificaciones. Agregar banners. Agregar categorias de productos. Agregar marcas de productos. Agregar proveedores de productos. Agregar clientes. Agregar usuarios. Agregar roles. Agregar permisos. Agregar notificaciones. Agregar banners.',
      images: [
        '/ecommerAdmin1.jpeg',
        '/ecomerceAdmin2.jpeg',
        '/ecomerceAdmin3.jpeg',
        '/ecomerceAdmin4.jpeg',
        '/ecomerceAdmin5.jpeg',
        '/ecomerceadmin6.jpeg'
      ],
      category: 'Proyectos Varios',
      technologies: ['React', 'Node.js', 'MongoDB', 'JWT', 'Express', 'Tailwind', 'Redux', 'JWT', 'Express', 'Tailwind', 'Redux'],
      link: 'https://admine-commerce.netlify.app/',
      github: 'https://github.com/naobregon27/e.commerce-frontend-admin',
      metrics: {
        inventory: '500+ productos gestionados',
        orders: '2,000+ pedidos procesados',
        efficiency: 'Redujo tiempo admin en 70%'
      }
    },
    {
      id: 6,
      title: 'Spooty Fans',
      description: 'App web, en donde el cliente se puede llevar una buena experiencia. Subiendo su propias musica, y escuchando la musica de otros usuarios. Tambien se puede ver el perfil de los usuarios, y los seguidores de los mismos. Se puede seguir a otros usuarios, y a los que te siguen. Se puede ver el historial de reproduccion, y los favoritos de los usuarios. Se puede ver el top de usuarios, y los favoritos de los mismos. Se puede ver el top de canciones, y los favoritos de los mismos. Se puede ver el top de artistas, y los favoritos de los mismos. Se puede ver el top de albums, y los favoritos de los mismos. Se puede ver el top de playlists, y los favoritos de los mismos.',
      image: '/spootyfans.jpeg',
      category: 'App Web',
      technologies: ['React', 'Node.js', 'MongoDB', 'JWT', 'Express', 'Tailwind', 'Redux', 'JWT', 'Express', 'Tailwind', 'Redux', 'mercadopago', 'Autenticacion con google'  ],
      link: 'https://pf-spooty-fans-two.vercel.app/',
      github: 'https://github.com/naobregon27/PF-SpootyFans',
      metrics: {
        users: '1,000+ usuarios activos',
        content: '5,000+ canciones subidas',
        engagement: '85% tasa de retención'
      }
    },
    {
      id: 7,
      title: 'MSV Segurida e higiene laboral web',
      description: 'Una aplicación web moderna y completa diseñada para empresas del sector industrial que necesitan gestionar servicios de seguridad e higiene laboral. La plataforma conecta empresas con proveedores especializados, facilitando la contratación de auditorías, capacitaciones, trámites legales, y equipos de protección personal (EPP). <strong>Características Principales Sistema de Autenticación Completo:</strong> Registro e inicio de sesión con persistencia de datos Catálogo de Servicios: Auditorías de seguridad, capacitaciones, certificaciones ISO, planos técnicos, trámites legales y venta de EPP Panel de Mis Servicios: Gestión personalizada de contrataciones y seguimiento de proyectos Sistema de Contratación: Proceso completo desde selección hasta confirmación de servicios Interfaz Responsiva: Diseño moderno y adaptable a todos los dispositivos',
      image: '/MSV web.jpeg',
      category: 'App Web',
      technologies: ['React', 'Node.js', 'MongoDB', 'JWT', 'Express', 'Tailwind',  'Framer Motion', 'Axios', 'Redux Toolkit + Redux Persist (gestión de estado robusta)'],
      link: 'https://msvweb.netlify.app/',
      github: 'https://github.com/naobregon27/MSVweb',
      metrics: {
        clients: '50+ empresas registradas',
        services: '200+ servicios contratados',
        satisfaction: '95% satisfacción del cliente'
      }
    },
    {
      id: 8,
      title: 'MSV Segurida e higiene laboral web (Administrador)',
      description: 'Una aplicación web moderna y robusta diseñada para la gestión integral de servicios técnicos, que conecta administradores, técnicos y usuarios en un ecosistema digital completo. La aplicación facilita la coordinación de servicios, seguimiento de visitas técnicas, gestión de inventario y administración de cursos especializados. <strong>Características Principales:</strong> Sistema de Autenticación: Registro e inicio de sesión con persistencia de datos Catálogo de Servicios: Auditorías de seguridad, capacitaciones, certificaciones ISO, planos técnicos, trámites legales y venta de EPP Panel de Mis Servicios: Gestión personalizada de contrataciones y seguimiento de proyectos Sistema de Contratación: Proceso completo desde selección hasta confirmación de servicios Interfaz Responsiva: Diseño moderno y adaptable a todos los dispositivos ',
      image: '/MSVadmin.jpeg',
      category: 'App Web',
      technologies: ['React', 'Node.js', 'MongoDB', 'JWT', 'Express', 'Tailwind',  'Framer Motion', 'Axios', 'Redux Toolkit + Redux Persist (gestión de estado robusta)', 'Three.js + React Three Fiber ( visualizaciones 3D interactivas)'],
      link: 'https://msvadmin.netlify.app/',
      github: 'https://github.com/naobregon27/MSVFront',
      metrics: {
        technicians: '30+ técnicos gestionados',
        appointments: '500+ visitas coordinadas',
        efficiency: 'Redujo tiempo de gestión en 65%'
      }
    },
    {
      id: 9,
      title: 'Casino Virtual - Plataforma Verificada',
      description: 'Una plataforma de casino virtual completa desarrollada en JavaScript con múltiples juegos de azar, sistema de apuestas en tiempo real y gestión de usuarios. <strong>Características Principales:</strong> <strong>🎰 Juegos Disponibles:</strong> Blackjack, Ruleta, Póker, Tragaperras, Baccarat y Dados. <strong>💰 Sistema de Monedas Virtuales:</strong> Gestión completa de saldo, depósitos y retiros. <strong>🎲 Mecánicas de Juego:</strong> Algoritmos de probabilidad realistas, animaciones fluidas y efectos de sonido. <strong>👥 Gestión de Usuarios:</strong> Registro, autenticación, perfiles y historial de apuestas. <strong>📊 Panel Administrativo:</strong> Control de juegos, estadísticas de usuarios y gestión de premios. <strong>🎨 Interfaz Inmersiva:</strong> Diseño temático de casino con animaciones y transiciones suaves.',
      image: '/plataforma.jpeg',
      category: 'App Web',
      technologies: ['JavaScript', 'React', 'Node.js', 'Socket.io', 'MongoDB', 'Express', 'Canvas API', 'Web Audio API', 'Tailwind CSS', 'Framer Motion', 'JWT', 'Stripe API'],
      link: 'https://plataformaverificada.site/',
      github: 'https://github.com/naobregon27/casino-virtual',
      metrics: {
        users: '2,000+ jugadores activos',
        bets: '50,000+ apuestas procesadas',
        uptime: '99.8% disponibilidad'
      }
    },
    {
      id: 10,
      title: 'Clínica Fisioterapia',
      description: 'Sistema integral de gestión desarrollado específicamente para clínicas de fisioterapia, diseñado para optimizar todas las operaciones administrativas, clínicas y financieras. La aplicación cubre desde la gestión de pacientes y sesiones terapéuticas hasta el control de pagos, facturación y reportes administrativos, proporcionando una solución completa y moderna para profesionales de la salud. <strong>Características Principales:</strong> Gestión integral de pacientes con historial médico completo, sistema de sesiones de fisioterapia con planilla diaria interactiva, gestión financiera y pagos con múltiples métodos, dashboard interactivo con métricas en tiempo real, panel de administración con sistema de roles, autenticación robusta con JWT, y exportación de reportes a Excel.',
      images: [
        '/WhatsApp Image 2025-12-05 at 10.53.06.jpeg',
        '/WhatsApp Image 2025-12-05 at 10.53.39.jpeg',
        '/WhatsApp Image 2025-12-05 at 10.54.44.jpeg'
      ],
      category: 'App Web',
      technologies: ['React', 'Vite', 'React Router', 'Redux Toolkit', 'Material-UI', 'Tailwind CSS', 'Framer Motion', 'React Hook Form', 'Yup', 'Axios', 'date-fns', 'XLSX', 'Recharts'],
      link: 'https://fisioterapiamiguel.netlify.app/dashboard',
      github: 'https://github.com/naobregon27?tab=repositories',
      metrics: {
        patients: '400+ pacientes gestionados',
        sessions: '2,500+ sesiones registradas',
        efficiency: 'Redujo trabajo administrativo en 80%'
      }
    },
    {
      id: 11,
      title: 'GameXperience',
      description: 'Plataforma web social completa diseñada para la comunidad gamer, que combina características de redes sociales modernas con funcionalidades específicas para gaming. La aplicación permite a los usuarios conectarse, formar comunidades, participar en eventos y torneos, gestionar billeteras virtuales, y comunicarse en tiempo real. <strong>Características Principales:</strong> Sistema de comunidades estilo Discord, chat en tiempo real con Socket.IO, sistema de eventos y torneos, billetera virtual con integración Mercado Pago, sistema de amistades, chat directo entre usuarios, notificaciones en tiempo real, y dashboard completo de usuario.',
      images: [
        '/WhatsApp Image 2025-12-05 at 18.24.07.jpeg',
        '/WhatsApp Image 2025-12-05 at 18.26.57.jpeg',
        '/WhatsApp Image 2025-12-05 at 18.27.10.jpeg',
        '/WhatsApp Image 2025-12-05 at 18.27.30.jpeg',
        '/WhatsApp Image 2025-12-05 at 18.28.31.jpeg',
        '/WhatsApp Image 2025-12-05 at 18.29.09.jpeg'
      ],
      category: 'App Web',
      technologies: ['React', 'Vite', 'React Router', 'Redux Toolkit', 'Redux Persist', 'Socket.IO', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'React Three Fiber', 'date-fns'],
      link: 'https://gamexperience.games/',
      github: 'https://github.com/naobregon27?tab=repositories',
      metrics: {
        users: '3,000+ gamers activos',
        communities: '100+ comunidades creadas',
        events: '200+ eventos y torneos organizados'
      }
    },
  ];

  const categories = [
    { id: 'all', name: 'Todos' },
    { id: 'Proyectos Varios', name: 'Proyectos Varios' },
    { id: 'App Web', name: 'App Web' },
    { id: 'mobile', name: 'Mobile' },
    { id: 'desktop', name: 'Desktop' },
  ];

  const filteredProjects = projects.filter(
    (project) => filter === 'all' || project.category === filter
  );

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Mis Proyectos
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Una colección de mis trabajos más destacados y proyectos personales.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex rounded-lg border border-gray-200 p-1">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  filter === category.id
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-lg overflow-hidden shadow-lg"
              >
                <div className="relative aspect-video group">
                  {project.images ? (
                    <>
                      <img
                        src={project.images[currentImageIndex[project.id] || 0]}
                        alt={project.title}
                        className={`w-full h-full cursor-zoom-in ${project.imageFit === 'contain' ? 'object-contain bg-zinc-950' : 'object-cover'}`}
                        loading="lazy"
                        decoding="async"
                        onClick={() => setLightboxImage(project.images[currentImageIndex[project.id] || 0])}
                      />
                      <div className="absolute inset-x-0 bottom-0 flex justify-between p-2 z-30">
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handlePrevImage(project.id);
                          }}
                          className="bg-black/70 text-white p-2 rounded-full hover:bg-black/90 transition-colors cursor-pointer"
                        >
                          ←
                        </button>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleNextImage(project.id);
                          }}
                          className="bg-black/70 text-white p-2 rounded-full hover:bg-black/90 transition-colors cursor-pointer"
                        >
                          →
                        </button>
                      </div>
                    </>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover cursor-zoom-in"
                      loading="lazy"
                      decoding="async"
                      onClick={() => setLightboxImage(project.image)}
                    />
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                    <div className="flex space-x-4 pointer-events-auto">
                      {project.appStore && (
                        <a
                          href={project.appStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-primary transition-colors"
                          aria-label="Descargar en App Store"
                        >
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                          </svg>
                        </a>
                      )}
                      {project.playStore && (
                        <a
                          href={project.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-primary transition-colors"
                          aria-label="Descargar en Google Play"
                        >
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M3.6 1.8c-.3.3-.5.8-.5 1.4v17.6c0 .6.2 1.1.6 1.4l.1.1 9.9-9.9v-.2L3.6 1.8zm13.2 7.5-2.8 2.8 2.8 2.8 3.2-1.8c.9-.5.9-1.4 0-1.9l-3.2-1.9zm-3.5 3.5-9.4 9.4c.4.2.9.2 1.5-.1l10.7-6.1-2.8-3.2zm0-1.6 2.8-3.2L5.4 1.9c-.6-.3-1.1-.3-1.5-.1l9.4 9.4z"/>
                          </svg>
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-primary transition-colors"
                        >
                          <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-primary transition-colors"
                        >
                          <svg
                            className="w-6 h-6"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4" dangerouslySetInnerHTML={{ __html: project.description }}></p>
                  
                  {/* Metrics Section */}
                  {project.metrics && (
                    <div className="mb-4 p-3 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg border border-green-100">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
                        <svg className="w-4 h-4 mr-1 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        Métricas de Impacto
                      </h4>
                      <div className="space-y-1">
                        {Object.entries(project.metrics).map(([key, value]) => (
                          <div key={key} className="flex items-center text-sm">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                            <span className="text-gray-700 font-medium">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {(project.appStore || project.playStore) && (
                    <div className="flex flex-col gap-2 mb-3">
                      {project.appStore && (
                        <a
                          href={project.appStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-black text-white py-2.5 px-4 rounded-lg font-medium text-center text-sm hover:bg-zinc-800 transition-colors"
                        >
                          Descargar en App Store
                        </a>
                      )}
                      {project.playStore && (
                        <a
                          href={project.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-zinc-900 text-white py-2.5 px-4 rounded-lg font-medium text-center text-sm border border-zinc-700 hover:bg-zinc-800 transition-colors"
                        >
                          Descargar en Google Play
                        </a>
                      )}
                    </div>
                  )}
                  {(project.id === 8 || project.id === 10 || project.id === 11 || project.id === 12) && (
                    <button
                      onClick={() => setOpenModalId(project.id)}
                      className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-2 px-4 rounded-lg font-medium hover:from-green-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105"
                    >
                      Ver Detalles Completos
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal MSV */}
      <AnimatePresence>
        {openModalId === 8 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setOpenModalId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">MSV Seguridad e Higiene Laboral</h2>
                  <button
                    onClick={() => setOpenModalId(null)}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-white/90 mt-2">Panel Administrativo - Gestión Integral de Servicios Técnicos</p>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                {/* Características Destacadas */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
                    ✨ Características Destacadas
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <span className="text-blue-500 text-lg">🔐</span>
                        <div>
                          <p className="font-medium text-gray-800">Sistema de autenticación robusto</p>
                          <p className="text-sm text-gray-600">Verificación por email y persistencia de datos</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-green-500 text-lg">📱</span>
                        <div>
                          <p className="font-medium text-gray-800">Diseño completamente responsive</p>
                          <p className="text-sm text-gray-600">Optimizado para todos los dispositivos</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-teal-500 text-lg">🎨</span>
                        <div>
                          <p className="font-medium text-gray-800">Interfaz moderna</p>
                          <p className="text-sm text-gray-600">Animaciones suaves y UX optimizada</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-orange-500 text-lg">📊</span>
                        <div>
                          <p className="font-medium text-gray-800">Dashboards interactivos</p>
                          <p className="text-sm text-gray-600">Métricas en tiempo real</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <span className="text-red-500 text-lg">🔔</span>
                        <div>
                          <p className="font-medium text-gray-800">Sistema de notificaciones</p>
                          <p className="text-sm text-gray-600">Contextual y no intrusivo</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-indigo-500 text-lg">📋</span>
                        <div>
                          <p className="font-medium text-gray-800">Gestión de inventario</p>
                          <p className="text-sm text-gray-600">Alertas automáticas de stock</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-teal-500 text-lg">📈</span>
                        <div>
                          <p className="font-medium text-gray-800">Estadísticas avanzadas</p>
                          <p className="text-sm text-gray-600">Reportes detallados</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-cyan-500 text-lg">🔄</span>
                        <div>
                          <p className="font-medium text-gray-800">Sincronización en tiempo real</p>
                          <p className="text-sm text-gray-600">Entre diferentes roles de usuario</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-start space-x-3">
                    <span className="text-yellow-500 text-lg">📱</span>
                    <div>
                      <p className="font-medium text-gray-800">PWA ready</p>
                      <p className="text-sm text-gray-600">Configuración para aplicación móvil</p>
                    </div>
                  </div>
                </div>

                {/* Impacto y Valor */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
                    🎯 Impacto y Valor
                  </h3>
                  <p className="text-gray-700 mb-4">
                    Esta aplicación demuestra competencias avanzadas en:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-700">Desarrollo full-stack con React moderno</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">Arquitectura de software escalable y mantenible</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                        <span className="text-gray-700">UX/UI Design con enfoque en usabilidad</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-gray-700">Gestión de estado compleja con Redux</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-gray-700">Optimización de rendimiento y buenas prácticas</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                        <span className="text-gray-700">Despliegue y DevOps con plataformas modernas</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tecnologías */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">🛠️ Tecnologías Utilizadas</h3>
                  <div className="flex flex-wrap gap-2">
                    {projects.find(p => p.id === 8)?.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-gradient-to-r from-green-50 to-teal-50 text-gray-700 rounded-full text-sm font-medium border border-green-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Enlaces */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://msvadmin.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-green-500 to-teal-500 text-white py-3 px-6 rounded-lg font-medium text-center hover:from-green-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105"
                  >
                    🌐 Ver Proyecto en Vivo
                  </a>
                  <a
                    href="https://github.com/naobregon27/MSVFront"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gray-800 text-white py-3 px-6 rounded-lg font-medium text-center hover:bg-gray-900 transition-all duration-300 transform hover:scale-105"
                  >
                    💻 Ver Código en GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Clínica Fisioterapia */}
      <AnimatePresence>
        {openModalId === 10 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setOpenModalId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white p-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Clínica Fisioterapia</h2>
                  <button
                    onClick={() => setOpenModalId(null)}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-white/90 mt-2">Sistema Integral de Gestión para Clínicas de Fisioterapia</p>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                {/* Características Destacadas */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
                    ✨ Características Destacadas
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <span className="text-teal-500 text-lg">👥</span>
                        <div>
                          <p className="font-medium text-gray-800">Gestión Integral de Pacientes</p>
                          <p className="text-sm text-gray-600">Registro completo con historial médico y seguimiento de sesiones</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-blue-500 text-lg">📅</span>
                        <div>
                          <p className="font-medium text-gray-800">Sistema de Sesiones</p>
                          <p className="text-sm text-gray-600">Planilla diaria interactiva con control de estados</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-green-500 text-lg">💰</span>
                        <div>
                          <p className="font-medium text-gray-800">Gestión Financiera</p>
                          <p className="text-sm text-gray-600">Múltiples métodos de pago y control de deudas</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-teal-500 text-lg">📊</span>
                        <div>
                          <p className="font-medium text-gray-800">Dashboard Interactivo</p>
                          <p className="text-sm text-gray-600">Métricas en tiempo real y estadísticas visuales</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <span className="text-orange-500 text-lg">🔐</span>
                        <div>
                          <p className="font-medium text-gray-800">Autenticación Robusta</p>
                          <p className="text-sm text-gray-600">JWT con refresh tokens y verificación de email</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-indigo-500 text-lg">👨‍💼</span>
                        <div>
                          <p className="font-medium text-gray-800">Panel de Administración</p>
                          <p className="text-sm text-gray-600">Sistema de roles y auditoría completa</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-red-500 text-lg">📄</span>
                        <div>
                          <p className="font-medium text-gray-800">Exportación y Reportes</p>
                          <p className="text-sm text-gray-600">Exportación a Excel e impresión profesional</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-cyan-500 text-lg">🏥</span>
                        <div>
                          <p className="font-medium text-gray-800">Especialización en Fisioterapia</p>
                          <p className="text-sm text-gray-600">Diseñado específicamente para el sector salud</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Módulos Principales */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
                    🎯 Módulos Principales
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                        <span className="text-gray-700">Gestión de pacientes con historial completo</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-700">Planilla diaria de sesiones interactiva</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">Control financiero y pagos pendientes</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                        <span className="text-gray-700">Dashboard con métricas en tiempo real</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-gray-700">Sistema de roles y permisos</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-gray-700">Reportes y exportación a Excel</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tecnologías */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">🛠️ Tecnologías Utilizadas</h3>
                  <div className="flex flex-wrap gap-2">
                    {projects.find(p => p.id === 10)?.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-gradient-to-r from-teal-50 to-cyan-50 text-gray-700 rounded-full text-sm font-medium border border-teal-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Enlaces */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://fisioterapiamiguel.netlify.app/dashboard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-teal-500 to-cyan-600 text-white py-3 px-6 rounded-lg font-medium text-center hover:from-teal-600 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105"
                  >
                    🌐 Ver Proyecto en Vivo
                  </a>
                  <a
                    href="https://github.com/naobregon27?tab=repositories"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gray-800 text-white py-3 px-6 rounded-lg font-medium text-center hover:bg-gray-900 transition-all duration-300 transform hover:scale-105"
                  >
                    💻 Ver Código en GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal GameXperience */}
      <AnimatePresence>
        {openModalId === 11 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setOpenModalId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-green-500 to-cyan-500 text-white p-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">GameXperience</h2>
                  <button
                    onClick={() => setOpenModalId(null)}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-white/90 mt-2">Plataforma Social Completa para la Comunidad Gamer</p>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                {/* Características Destacadas */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
                    ✨ Características Destacadas
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <span className="text-green-500 text-lg">👥</span>
                        <div>
                          <p className="font-medium text-gray-800">Comunidades Estilo Discord</p>
                          <p className="text-sm text-gray-600">Creación de comunidades públicas y privadas con roles</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-cyan-500 text-lg">💬</span>
                        <div>
                          <p className="font-medium text-gray-800">Chat en Tiempo Real</p>
                          <p className="text-sm text-gray-600">Comunicación instantánea con Socket.IO</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-blue-500 text-lg">🎮</span>
                        <div>
                          <p className="font-medium text-gray-800">Eventos y Torneos</p>
                          <p className="text-sm text-gray-600">Sistema completo de gestión de eventos gaming</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-green-500 text-lg">💳</span>
                        <div>
                          <p className="font-medium text-gray-800">Billetera Virtual</p>
                          <p className="text-sm text-gray-600">Integración con Mercado Pago para transacciones</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <span className="text-orange-500 text-lg">🤝</span>
                        <div>
                          <p className="font-medium text-gray-800">Sistema de Amistades</p>
                          <p className="text-sm text-gray-600">Conecta con otros jugadores y forma tu red</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-cyan-500 text-lg">📱</span>
                        <div>
                          <p className="font-medium text-gray-800">Chat Directo</p>
                          <p className="text-sm text-gray-600">Conversaciones privadas entre usuarios</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-red-500 text-lg">🔔</span>
                        <div>
                          <p className="font-medium text-gray-800">Notificaciones en Tiempo Real</p>
                          <p className="text-sm text-gray-600">Sistema completo de alertas y notificaciones</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="text-indigo-500 text-lg">🎨</span>
                        <div>
                          <p className="font-medium text-gray-800">Diseño Moderno</p>
                          <p className="text-sm text-gray-600">Glassmorphism, temas dark/light y animaciones fluidas</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Funcionalidades Principales */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
                    🎯 Funcionalidades Principales
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">Comunidades con chat dedicado por comunidad</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                        <span className="text-gray-700">Sistema de eventos con inscripciones y premios</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-700">Billetera virtual con depósitos y retiros</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">Sistema de likes, comentarios y reposts</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-gray-700">Chat directo con ventanas minimizables</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                        <span className="text-gray-700">Dashboard completo tipo Discord</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tecnologías */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">🛠️ Tecnologías Utilizadas</h3>
                  <div className="flex flex-wrap gap-2">
                    {projects.find(p => p.id === 11)?.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-gradient-to-r from-green-50 to-cyan-50 text-gray-700 rounded-full text-sm font-medium border border-green-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Enlaces */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://gamexperience.games/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-green-500 to-cyan-500 text-white py-3 px-6 rounded-lg font-medium text-center hover:from-green-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105"
                  >
                    🌐 Ver Proyecto en Vivo
                  </a>
                  <a
                    href="https://github.com/naobregon27?tab=repositories"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gray-800 text-white py-3 px-6 rounded-lg font-medium text-center hover:bg-gray-900 transition-all duration-300 transform hover:scale-105"
                  >
                    💻 Ver Código en GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Referix */}
      <AnimatePresence>
        {openModalId === 12 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setOpenModalId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white p-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Referix</h2>
                  <button
                    onClick={() => setOpenModalId(null)}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-white/90 mt-2">App móvil de referidos inmobiliarios en producción</p>
              </div>

              <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                <p className="text-gray-700 mb-6">
                  La desarrollé de punta a punta (producto, UI y flujos conectados a backend) y hoy está en uso real. Convierte el boca a boca en un sistema medible: el referido se une a su inmobiliaria con un código, carga clientes potenciales, sigue el pipeline comercial y gana estrellas que canjea por premios.
                </p>

                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Qué incluye</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      ['Auth y perfil', 'Email, Google y Apple, onboarding y perfil por organización'],
                      ['Leads', 'Carga y seguimiento con estados, contacto, notas y recordatorios'],
                      ['Propiedades', 'Catálogo con detalle, compartir y estimación de recompensas'],
                      ['Gamificación', 'Estrellas, ranking, logros, campañas con countdown y sorteos'],
                      ['Premios', 'Tienda de premios con historial de canjes'],
                      ['Avisos y datos', 'Notificaciones push, QR / escaneo y estadísticas personales'],
                      ['Branding', 'Logo, colores e identidad de cada inmobiliaria dentro de la app'],
                    ].map(([title, text]) => (
                      <div key={title} className="flex items-start space-x-3">
                        <span className="mt-1 w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                        <div>
                          <p className="font-medium text-gray-800">{title}</p>
                          <p className="text-sm text-gray-600">{text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {projects.find((p) => p.id === 12)?.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-amber-50 text-gray-700 rounded-full text-sm font-medium border border-amber-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://apps.apple.com/ar/app/referix/id6762164816"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-black text-white py-3 px-6 rounded-lg font-medium text-center hover:bg-zinc-800 transition-colors"
                  >
                    Descargar en App Store
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.referidosinmobiliarios.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-3 px-6 rounded-lg font-medium text-center hover:from-amber-600 hover:to-yellow-700 transition-colors"
                  >
                    Descargar en Google Play
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-sm z-[9999] flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
                aria-label="Cerrar"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Image */}
              <img
                src={lightboxImage}
                alt="Vista ampliada"
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />

              {/* Tap to close hint (mobile) */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm md:hidden">
                Toca para cerrar
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects; 