import type { Project } from '../types/project';

// Base raw de los repositorios públicos en GitHub
const MOVIE_APP_RAW = 'https://raw.githubusercontent.com/Nano-DevCode/movie-app-react-native/main/assets/readme-images';
const VUE_ECOMMERCE_RAW = 'https://raw.githubusercontent.com/Nano-DevCode/vue-3-ecommerce/main/assets/readme-images';
const LARAVEL_BLOG_RAW = 'https://raw.githubusercontent.com/Nano-DevCode/Laravel12Blog/main/docs/screenshots';
const TIENDITA_RAW = 'https://raw.githubusercontent.com/Nano-DevCode/Tiendita/main/docs';
const TIENDITA_ASSETS_RAW = 'https://raw.githubusercontent.com/Nano-DevCode/Tiendita/main/assets/readme-images';
const TIENDITA_INFO_RAW = 'https://raw.githubusercontent.com/Nano-DevCode/Tiendita/main/info';
const SOPORTE_BACKEND_RAW = 'https://raw.githubusercontent.com/Nano-DevCode/soporte-tecnico-backend/master/docs/images';
const SOPORTE_FRONTEND_RAW = 'https://raw.githubusercontent.com/Nano-DevCode/soporte-tecnico-frontend/main/docs/screenshots';
const CORE_BACKEND_RAW = 'https://raw.githubusercontent.com/Nano-DevCode/nestjs-backend-core/main/docs/screenshots';
const CORE_FRONTEND_RAW = 'https://raw.githubusercontent.com/Nano-DevCode/react-frontend-core/main/docs/screenshots';

export const projects: Project[] = [
  {
    id: 'sistema-mesa-de-ayuda-e-inventario-ti',
    title: 'Sistema de Mesa de Ayuda e Inventario TI',
    tagline: 'Aplicación web para gestionar solicitudes de soporte técnico, inventario y seguimiento de incidencias.',
    description:
      'Aplicación web desarrollada durante mi residencia profesional en el Instituto Tecnológico de Oaxaca (TecNM / ITO) para gestionar solicitudes de soporte técnico, inventario y seguimiento de incidencias. Permite registrar reportes de fallas, asignar responsabilidades al personal de soporte, consultar un historial de cambios para facilitar la auditoría de tickets y activos, y mantener el control de existencias de equipos y consumibles. Desarrollé la arquitectura backend completa con NestJS y PostgreSQL, e integré el cliente web con React para reflejar actualizaciones en tiempo real entre los usuarios.',
    highlights: [
      'Gestión de solicitudes de soporte técnico, asignación de técnicos y control de estados',
      'Inventario de equipos de cómputo, consumibles y control de transferencias',
      'Historial de cambios para facilitar la auditoría de tickets y movimientos de activos',
      'Actualización en tiempo real con Socket.io para que el personal visualice cambios al instante',
      'Mecanismos para evitar conflictos cuando varios usuarios actualizan información simultáneamente',
      'Transacciones explícitas con TypeORM QueryRunner para asegurar la consistencia en movimientos de inventario',
      'Suite de 998 pruebas automatizadas organizadas en 143 suites con Jest',
      'Contenerización con Docker multi-stage y proxy Nginx para el entorno institucional'
    ],
    tags: [
      { name: 'NestJS', category: 'backend' },
      { name: 'TypeScript', category: 'backend' },
      { name: 'PostgreSQL', category: 'database' },
      { name: 'Redis', category: 'database' },
      { name: 'TypeORM', category: 'backend' },
      { name: 'MinIO S3', category: 'devops' },
      { name: 'React', category: 'frontend' },
      { name: 'TanStack Query', category: 'frontend' },
      { name: 'Zustand', category: 'frontend' },
      { name: 'Socket.io', category: 'frontend' },
      { name: 'Tailwind CSS', category: 'frontend' },
      { name: 'Jest (998 pruebas / 143 suites)', category: 'backend' },
      { name: 'Docker', category: 'devops' }
    ],
    githubUrl: 'https://github.com/Nano-DevCode/soporte-tecnico-backend',
    secondaryGithubUrl: 'https://github.com/Nano-DevCode/soporte-tecnico-frontend',
    liveUrl: undefined,
    images: {
      thumbnail: `${SOPORTE_BACKEND_RAW}/00-system-architecture-overview.png`,
      gallery: [
        `${SOPORTE_BACKEND_RAW}/00-system-architecture-overview.png`,
        `${SOPORTE_BACKEND_RAW}/03-database-erd.png`,
        `${SOPORTE_BACKEND_RAW}/08-data-storage-concurrency.png`,
        `${SOPORTE_BACKEND_RAW}/07-async-queues-workers.png`,
        `${SOPORTE_BACKEND_RAW}/06-telegram-bot.png`,
        `${SOPORTE_FRONTEND_RAW}/02-dashboard/01-dashboard-overview.png`,
        `${SOPORTE_FRONTEND_RAW}/03-tickets/01-current-tickets-list.png`,
        `${SOPORTE_FRONTEND_RAW}/03-tickets/06-ticket-detail-view.png`,
        `${SOPORTE_FRONTEND_RAW}/04-sla/01-sla-dashboard-view.png`,
        `${SOPORTE_FRONTEND_RAW}/05-audit/02-audit-diff-dialog.png`,
        `${SOPORTE_FRONTEND_RAW}/06-equipments/01-equipments-catalog.png`,
        `${SOPORTE_FRONTEND_RAW}/11-ui-features/01-dark-mode-theme.png`
      ]
    },
    featured: true,
    technicalDetails: {
      architecturePattern:
        'Arquitectura backend modular con separación de responsabilidades. El backend organiza los módulos de autenticación, tickets, activos, inventario y auditoría con inyección de dependencias. El frontend estructura vistas y componentes reutilizables por dominio operativo.',
      stateAndDataManagement:
        'Base de datos relacional PostgreSQL con TypeORM. Se implementó control de concurrencia optimista para evitar conflictos en tickets simultáneos, transacciones explícitas con QueryRunner en movimientos de inventario, y caché en memoria y rate limiting con Redis. Almacenamiento de evidencias multimedia con MinIO S3. En frontend, gestión de estado y sincronización reactiva con TanStack Query y Zustand.',
      keyChallenges: [
        'Evitar conflictos cuando varios usuarios actualizan tickets o transfieren equipos simultáneamente mediante validación de versiones y transacciones atómicas.',
        'Mantener la interfaz sincronizada en tiempo real para el equipo de soporte técnico sin sobrecargar la red ni generar datos desactualizados.',
        'Asegurar la confiabilidad de los flujos de negocio mediante pruebas automatizadas continuas y empaquetado reproducible en contenedores Docker.'
      ],
      engineeringDecisions: [
        'Separación de la lógica en backend (NestJS) y cliente web (React) para permitir evolución independiente de servicios y consumo ágil de la API.',
        'Cobertura de 998 pruebas automatizadas en 143 suites con Jest, aislando componentes con dobles de prueba para prevenir fallos en cambios futuros.',
        'Uso de WebSockets (Socket.io) combinado con TanStack Query para actualizar la información en pantalla al momento en que ocurren eventos.'
      ]
    }
  },
  {
    id: 'plataforma-core-empresarial',
    title: 'Plataforma Core Empresarial — Backend & Frontend Web',
    tagline: 'Plataforma SaaS empresarial modular con NestJS, Prisma 7, PostgreSQL, Redis, BullMQ y React 19',
    status: 'in_progress',
    statusLabel: 'En Construcción',
    description:
      'Plataforma integral empresarial en construcción activa debido a su alta envergadura y alcance arquitectónico. El backend modular (NestJS) y el frontend web (React) se encuentran plenamente estructurados y operativos, respaldados por una suite de 627 pruebas automatizadas en 119 suites (Jest). Incluye autenticación multifactor (2FA/TOTP), control de acceso jerárquico RBAC, explorador de archivos S3 con escaneo antivirus ClamAV en tiempo real, auditoría inmutable con visor JSON Diff, procesamiento asíncrono con BullMQ y WebSockets. La aplicación móvil complementaria (sistema-phone) se encuentra en etapa preliminar de desarrollo.',
    highlights: [
      'Backend modular en NestJS con Prisma ORM 7, réplicas de lectura en PostgreSQL y Redis',
      'Frontend web moderno en React 19 con Tailwind CSS v4, Zustand y TanStack Query / Table',
      'Suite de 627 pruebas automatizadas en 119 suites con Jest (100% de éxito en servicios críticos)',
      'Doble factor de autenticación (2FA/TOTP) desacoplado con InputOTP y códigos de respaldo cifrados',
      'Control de acceso basado en roles jerárquicos (RBAC) con guardias y directivas dinámicas',
      'Almacenamiento de archivos en S3 con análisis antivirus en tiempo real mediante ClamAV',
      'Trazabilidad y auditoría inmutable con visor interactivo de diferencias de estado (JSON Diff)',
      'Procesamiento en segundo plano con BullMQ y notificaciones en tiempo real vía WebSockets',
      'Orquestación de infraestructura local con Docker Compose (13 servicios interconectados)',
      'Cliente móvil complementario (sistema-phone con Expo) en etapa preliminar de desarrollo'
    ],
    tags: [
      { name: 'NestJS', category: 'backend' },
      { name: 'TypeScript', category: 'backend' },
      { name: 'React 19', category: 'frontend' },
      { name: 'Tailwind CSS v4', category: 'frontend' },
      { name: 'Prisma ORM 7', category: 'backend' },
      { name: 'PostgreSQL', category: 'database' },
      { name: 'Redis', category: 'database' },
      { name: 'BullMQ', category: 'backend' },
      { name: 'Jest (627 pruebas / 119 suites)', category: 'backend' },
      { name: 'S3 / ClamAV Antivirus', category: 'devops' },
      { name: 'Docker Compose', category: 'devops' },
      { name: 'Socket.io', category: 'backend' }
    ],
    githubUrl: 'https://github.com/Nano-DevCode/nestjs-backend-core',
    secondaryGithubUrl: 'https://github.com/Nano-DevCode/react-frontend-core',
    liveUrl: undefined,
    images: {
      thumbnail: `${CORE_FRONTEND_RAW}/1.1.png`,
      gallery: [
        `${CORE_FRONTEND_RAW}/1.1.png`,
        `${CORE_FRONTEND_RAW}/8.1.png`,
        `${CORE_FRONTEND_RAW}/6.1.png`,
        `${CORE_FRONTEND_RAW}/2.1.png`,
        `${CORE_FRONTEND_RAW}/3.1.png`,
        `${CORE_FRONTEND_RAW}/4.1.png`,
        `${CORE_FRONTEND_RAW}/5.2.png`,
        `${CORE_FRONTEND_RAW}/7.1.png`,
        `${CORE_FRONTEND_RAW}/9.1.png`,
        `${CORE_BACKEND_RAW}/1.1.png`,
        `${CORE_BACKEND_RAW}/2.8.png`,
        `${CORE_BACKEND_RAW}/3.1.png`
      ]
    },
    featured: true,
    technicalDetails: {
      architecturePattern:
        'Arquitectura modular en NestJS e interfaz React 19 con separación estricta entre capas de presentación, lógica de estado y transporte de red. Tareas intensivas desacopladas hacia workers BullMQ sobre Redis. Comunicación bidireccional en tiempo real con WebSockets.',
      stateAndDataManagement:
        'Persistencia en PostgreSQL con Prisma ORM 7 y soporte de réplicas de lectura. Redis como memoria compartida para sesiones activas, rate limiting y colas de trabajo. En frontend, TanStack Query v5 para sincronización de servidor y Zustand para estado local.',
      keyChallenges: [
        'Gestionar la complejidad de una plataforma de gran escala manteniendo módulos independientes y fácilmente mantenibles.',
        'Garantizar la estabilidad de flujos críticos mediante 627 pruebas automatizadas en Jest previniendo regresiones.',
        'Integrar escaneo antivirus en streaming con ClamAV en almacenamiento S3 sin comprometer la latencia de la aplicación.'
      ],
      engineeringDecisions: [
        'Separación limpia entre el backend (nestjs-backend-core) y el cliente web (react-frontend-core) para desarrollo y despliegues independientes.',
        'Implementación de doble factor de autenticación (2FA/TOTP) completamente desacoplado con códigos de respaldo cifrados.',
        'Desarrollo priorizado del core backend y panel web administrativo antes de culminar el cliente móvil (sistema-phone, actualmente en fase inicial).'
      ]
    }
  },
  {
    id: 'nexus-bank-apx-java',
    title: 'NexusBank APX Core — Motor Transaccional Bancario (Java & Spring Boot)',
    tagline: 'Simulador bancario con arquitectura en capas ASO/APX, transferencias SPEI con bloqueo pesimista, CEP XML, batch Control-M y 27 pruebas en JUnit 5.',
    description:
      'Motor transaccional bancario inspirado en la arquitectura corporativa BBVA APX + ASO, desarrollado con Java 25 (Virtual Threads) y Spring Boot 4. Implementa una separación estricta de capas gobernada por pruebas automatizadas de reflexión: capa de exposición REST/XML (ASO), interceptor AOP de ciclo de vida y manejo de errores mediante ThreadLocal Advices (APX Context), orquestadores transaccionales (@Transactional APX Trx) y librerías de acceso a datos con SQL explícito vía JdbcTemplate (APX Lib). Incluye transferencias SPEI protegidas contra doble gasto mediante bloqueo pesimista (SELECT ... FOR UPDATE) e Idempotency-Key, emisión de Comprobantes Electrónicos de Pago (CEP Banxico en XML), ejecución de procesos batch nocturnos estilo Control-M, publicación de eventos hacia Kafka con enmascaramiento de datos sensibles (PII) y pipeline CI/CD para Jenkins, SonarQube y Red Hat OpenShift.',
    highlights: [
      'Separación estricta de capas ASO (REST Controller + Java Records @Valid) y APX (Transacciones @Transactional y Librerías JdbcTemplate)',
      'Motor AOP (@Around ApxExecutionAspect) que administra ThreadLocal<List<Advice>>, audita tiempos de ejecución y dispara Rollback automático ante errores de negocio (BBE001–BBE006)',
      'Transferencias SPEI con bloqueo pesimista en base de datos (SELECT ... FOR UPDATE) y validación de cabecera X-Idempotency-Key para prevenir cobros duplicados',
      'Generación de Comprobantes Electrónicos de Pago (CEP Banxico) en formato XML y proceso batch nocturno de cálculo de intereses (Control-M NightlyBatchTrx)',
      'Publicación de eventos de movimientos SPEI (KafkaEventLib) con enmascaramiento automático de cuentas bancarias (PII Masking) en logs y payloads',
      'Suite de 27 pruebas automatizadas en 7 clases con JUnit 5, Mockito (@Mock / @InjectMocks), cobertura JaCoCo y pruebas de gobierno arquitectónico por reflexión',
      'Pipeline declarativo Jenkinsfile con Quality Gate en SonarQube, Dockerfile multi-stage con ZGC non-root y manifiestos para Red Hat OpenShift'
    ],
    tags: [
      { name: 'Java 25 (Virtual Threads)', category: 'backend' },
      { name: 'Spring Boot 4', category: 'backend' },
      { name: 'Arquitectura BBVA APX / ASO', category: 'backend' },
      { name: 'Spring JDBC / SQL (Modo Oracle)', category: 'database' },
      { name: 'Spring AOP / ThreadLocal Advices', category: 'backend' },
      { name: 'REST JSON & CEP XML', category: 'backend' },
      { name: 'JUnit 5, Mockito & JaCoCo (27 pruebas)', category: 'backend' },
      { name: 'Maven', category: 'devops' },
      { name: 'Jenkins & SonarQube', category: 'devops' },
      { name: 'OpenShift & Docker', category: 'devops' }
    ],
    githubUrl: 'https://github.com/Nano-DevCode/nexus-bank-apx-java',
    liveUrl: undefined,
    images: {
      thumbnail: '/nexus-bank-apx-preview.svg',
      gallery: [
        '/nexus-bank-apx-preview.svg',
        '/nexus-bank-apx-architecture.svg'
      ]
    },
    featured: true,
    technicalDetails: {
      architecturePattern:
        'Arquitectura bancaria multicapa ASO + APX. La capa ASO expone endpoints REST JSON y XML validando contratos con Java Records (@Valid), delegando exclusivamente a la capa de Transacciones APX (SpeiTransferTrx, AccountQueryTrx, NightlyBatchTrx), las cuales consumen interfaces de Librerías APX (AccountLib, KafkaEventLib) sin acoplarse a la implementación ni a JdbcTemplate.',
      stateAndDataManagement:
        'Persistencia relacional mediante SQL explícito con Spring JdbcTemplate (jdbcUtils) sobre esquema compatible con modo Oracle. Control de concurrencia pesimista (SELECT balance FROM accounts WHERE account_number = ? FOR UPDATE) y tabla de claves de idempotencia (idempotency_keys) para garantizar atomicidad ACID y evitar condiciones de carrera en transferencias simultáneas.',
      keyChallenges: [
        'Garantizar que ninguna capa superior (ASO o Transacciones) viole las reglas de arquitectura inyectando directamente JdbcTemplate o implementaciones concretas de librerías.',
        'Manejar errores de negocio bancario sin ensuciar la lógica con excepciones manuales, recolectando códigos BBE001–BBE006 en un contexto ThreadLocal que dispara Rollback transaccional automático vía Spring AOP.',
        'Prevenir el doble gasto en transferencias SPEI concurrentes y proteger la privacidad de los números de cuenta en bitácoras y eventos asíncronos.'
      ],
      engineeringDecisions: [
        'Implementación de ArchitectureGovernanceTest con reflexión en JUnit 5 para fallar el build automáticamente si un controlador o transacción viola el aislamiento de capas ASO/APX.',
        'Uso de Virtual Threads de Java y recolector ZGC en contenedor Alpine JRE non-root junto con manifiestos Deployment, Service y Route para Red Hat OpenShift.',
        'Integración de consola web interactiva de diagnóstico ASO/APX y documentación OpenAPI/Swagger para facilitar pruebas de transferencia, batch Control-M y consulta de CEP XML.'
      ]
    }
  },
  {
    id: 'tiendita-ia-pos',
    title: 'Tiendita Inteligente IA — Punto de Venta con Visión Artificial',
    tagline: 'Punto de venta y control de inventario con YOLOv8, ONNX DirectML y ByteTrack',
    description:
      'Sistema de punto de venta y control de inventario que utiliza visión por computadora para identificar productos automáticamente a través de una cámara web. Emplea un modelo YOLOv8 entrenado para detectar productos de abarrotes (97.1% mAP@50 en validación sobre el dataset propio del proyecto, pesos MiModelo_YOLO_BEST.pt), exportado a ONNX y acelerado con DirectML (~21 FPS en GPU AMD Radeon RX 6600M con DirectML). Combina seguimiento de objetos con ByteTrack para rastrear artículos en movimiento y evitar cobros duplicados. Cuenta con control de existencias en tiempo real, alertas sonoras asíncronas, interfaz para el cajero y emisión de tickets de compra estructurados.',
    highlights: [
      'Inferencia de visión artificial acelerada por GPU mediante ONNX Runtime y DirectML (~21 FPS en GPU AMD Radeon RX 6600M con DirectML)',
      '97.1% mAP@50 en validación sobre el dataset propio del proyecto (pesos MiModelo_YOLO_BEST.pt)',
      'Rastreo visual multi-objeto con ByteTrack para evitar duplicación de cobros en pantalla',
      'Filtrado por nivel de confianza y persistencia temporal para reducir falsos positivos',
      'Actualización inmediata de existencias y control de productos agotados',
      'Interfaz visual clara para el operador de caja con emisión automática de comprobantes de venta'
    ],
    tags: [
      { name: 'YOLOv8', category: 'ai' },
      { name: 'Computer Vision', category: 'ai' },
      { name: 'ONNX DirectML', category: 'ai' },
      { name: 'Python', category: 'backend' },
      { name: 'OpenCV', category: 'ai' },
      { name: 'ByteTrack', category: 'ai' },
      { name: 'NumPy', category: 'ai' },
      { name: 'JSON Storage', category: 'database' }
    ],
    githubUrl: 'https://github.com/Nano-DevCode/Tiendita',
    liveUrl: undefined,
    images: {
      thumbnail: `${TIENDITA_RAW}/screenshot_pos.png`,
      gallery: [
        `${TIENDITA_RAW}/screenshot_pos.png`,
        `${TIENDITA_ASSETS_RAW}/screenshot_deteccion_doble.png`,
        `${TIENDITA_RAW}/screenshot_inventario.png`,
        `${TIENDITA_RAW}/screenshot_borrado.png`,
        `${TIENDITA_RAW}/screenshot_ticket.png`,
        `${TIENDITA_RAW}/screenshot_recibo.png`,
        `${TIENDITA_RAW}/metricas_entrenamiento.png`,
        `${TIENDITA_RAW}/matriz_confusion.png`,
        `${TIENDITA_RAW}/curva_precision_recall.png`,
        `${TIENDITA_RAW}/predicciones_validacion.jpg`,
        `${TIENDITA_INFO_RAW}/results.png`,
        `${TIENDITA_INFO_RAW}/labels.jpg`
      ]
    },
    featured: true,
    technicalDetails: {
      architecturePattern:
        'Arquitectura modular dividida en subsistema de inferencia (ONNX con DirectML), motor de seguimiento visual (ByteTrack), gestión de inventario y renderizado de la interfaz gráfica sobre el stream de video.',
      stateAndDataManagement:
        'Control de inventario en archivo estructurado JSON con actualización inmediata al registrar cobros. Cola de alertas de audio en hilos secundarios desacoplados para no interrumpir el bucle de procesamiento de video.',
      keyChallenges: [
        'Reducir detecciones erróneas ocasionadas por sombras o iluminación variable combinando umbrales de confianza con validación durante varios fotogramas consecutivos.',
        'Lograr ~21 FPS en GPU AMD Radeon RX 6600M con DirectML sin depender de instalaciones pesadas de PyTorch en producción.',
        'Manejar oclusiones momentáneas cuando la mano del cliente o cajero cubre parcialmente el producto mediante el seguimiento continuo de IDs con ByteTrack.'
      ],
      engineeringDecisions: [
        'Exportar el modelo entrenado a formato ONNX para ejecutarlo de manera ligera y portable en diferentes plataformas con DirectML.',
        'Manejar la reproducción de sonidos y alertas en un hilo independiente para evitar retrasos en el procesamiento del video en vivo.',
        'Diseñar una vista clara en pantalla con indicadores de estado de escaneo, existencias y total acumulado para facilitar la lectura del usuario.'
      ]
    }
  },
  {
    id: 'laravel-12-blog-cms',
    title: 'Laravel CMS & Blog Reactivo',
    tagline: 'Sistema de gestión de contenidos y blog interactivo con Livewire Volt y Pest Tests',
    description:
      'Sistema de gestión de contenidos (CMS) y blog interactivo construido con Laravel y PHP. Incorpora reactividad en el servidor sin necesidad de un framework SPA independiente gracias a Livewire Volt y Alpine.js: búsqueda instantánea con debounce, sistema de comentarios, me gusta y guardado de artículos. Incluye panel de administración con control de acceso por roles y permisos (Spatie RBAC), estadísticas de publicaciones, exportación de reportes a CSV y una suite de 44 pruebas automatizadas con Pest PHP.',
    highlights: [
      'Desarrollo con Laravel, PHP con tipado estricto y base de datos MySQL',
      'Reactividad en el servidor con Livewire Volt y Alpine.js para interacciones fluidas',
      'Control de acceso por roles y permisos con Spatie Permission (Administrador, Redactor y Lector)',
      'Panel de administración con métricas, gestión de artículos, usuarios y categorías',
      'Búsqueda en tiempo real, guardado de artículos en lectura privada y sistema de comentarios',
      'Exportación de reportes a CSV compatibles con Excel (UTF-8 con BOM)',
      'Suite de 44 pruebas automatizadas y 116 aserciones con Pest PHP'
    ],
    tags: [
      { name: 'Laravel', category: 'backend' },
      { name: 'PHP', category: 'backend' },
      { name: 'Livewire Volt', category: 'frontend' },
      { name: 'MySQL', category: 'database' },
      { name: 'Tailwind CSS', category: 'frontend' },
      { name: 'Pest PHP', category: 'backend' },
      { name: 'Spatie RBAC', category: 'backend' },
      { name: 'Alpine.js', category: 'frontend' }
    ],
    githubUrl: 'https://github.com/Nano-DevCode/Laravel12Blog',
    liveUrl: undefined,
    images: {
      thumbnail: `${LARAVEL_BLOG_RAW}/01-home-hero.png`,
      gallery: [
        `${LARAVEL_BLOG_RAW}/01-home-hero.png`,
        `${LARAVEL_BLOG_RAW}/01-home-grid.png`,
        `${LARAVEL_BLOG_RAW}/02-search-filter.png`,
        `${LARAVEL_BLOG_RAW}/03-post-detail-header.png`,
        `${LARAVEL_BLOG_RAW}/03-post-detail-content.png`,
        `${LARAVEL_BLOG_RAW}/04-post-comments-discussion.png`,
        `${LARAVEL_BLOG_RAW}/05-reading-list-bookmarks.png`,
        `${LARAVEL_BLOG_RAW}/06-newsletter-box.png`,
        `${LARAVEL_BLOG_RAW}/07-admin-dashboard-light.png`,
        `${LARAVEL_BLOG_RAW}/08-admin-dashboard-dark.png`,
        `${LARAVEL_BLOG_RAW}/09-admin-posts-table.png`,
        `${LARAVEL_BLOG_RAW}/10-admin-users-table.png`,
        `${LARAVEL_BLOG_RAW}/11-admin-roles-permissions.png`,
        `${LARAVEL_BLOG_RAW}/12-admin-categories-table.png`
      ]
    },
    featured: true,
    technicalDetails: {
      architecturePattern:
        'Arquitectura MVC de Laravel complementada con componentes Livewire Volt. Controladores administrativos independientes para el panel de gestión y modelos Eloquent con relaciones bien definidas.',
      stateAndDataManagement:
        'Base de datos relacional MySQL con migraciones y seeders estructurados. Livewire gestiona el estado reactivo entre cliente y servidor, con SQLite en memoria para la ejecución rápida de pruebas unitarias.',
      keyChallenges: [
        'Implementar búsqueda y filtros reactivos con debounce para evitar consultas excesivas a la base de datos mientras el usuario escribe.',
        'Garantizar el aislamiento de permisos para que los redactores únicamente puedan editar y publicar sus propios contenidos sin acceder a la administración global.',
        'Generar descargas de reportes CSV con codificación UTF-8 BOM para evitar problemas de caracteres especiales en hojas de cálculo.'
      ],
      engineeringDecisions: [
        'Elección de Pest PHP para crear una suite de pruebas clara, legible y rápida que cubre flujos de autenticación, permisos y componentes reactivos.',
        'Uso de Livewire Volt (Single-File Components) con Tailwind CSS para reducir la duplicación de código y simplificar el mantenimiento.',
        'Inclusión de acceso demo con un clic para facilitar la revisión técnica de los distintos roles sin necesidad de registrarse manualmente.'
      ]
    }
  },
  {
    id: 'vue-3-ecommerce',
    title: 'TechStore — Vue 3 E-Commerce',
    tagline: 'Tienda en línea interactiva con Vue 3, TypeScript, Pinia y Vuetify 3',
    description:
      'Tienda en línea desarrollada con Vue 3 y TypeScript enfocada en la venta de periféricos y accesorios de tecnología. Cuenta con un catálogo interactivo con filtros combinados por categoría y rango de precio, carrito de compras persistente con cálculo automático de impuestos y cupones, lista de deseos y una pasarela de pago simulada (tarjeta interactiva, transferencia bancaria y pago en tienda) con generación de comprobantes de compra descargables.',
    highlights: [
      'Desarrollo con Vue 3 Composition API (<script setup>) y Vite',
      'Gestión de estado global con Pinia y persistencia en LocalStorage',
      'Diseño responsivo con Vuetify 3 y soporte para modo claro y oscuro',
      'Filtros en tiempo real por precio, categorías y ordenamiento',
      'Proceso de checkout en pasos con validación de formularios y tarjeta interactiva',
      'Cálculo dinámico de cupones de descuento, impuestos y generación de comprobantes'
    ],
    tags: [
      { name: 'Vue 3', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Pinia', category: 'frontend' },
      { name: 'Vuetify 3', category: 'frontend' },
      { name: 'Vite', category: 'frontend' },
      { name: 'Vue Router', category: 'frontend' },
      { name: 'VueUse', category: 'frontend' },
      { name: 'LocalStorage', category: 'database' }
    ],
    githubUrl: 'https://github.com/Nano-DevCode/vue-3-ecommerce',
    liveUrl: undefined,
    images: {
      thumbnail: `${VUE_ECOMMERCE_RAW}/01-1-home-hero-banner.png`,
      gallery: [
        `${VUE_ECOMMERCE_RAW}/01-1-home-hero-banner.png`,
        `${VUE_ECOMMERCE_RAW}/02-1-catalogo-completo.png`,
        `${VUE_ECOMMERCE_RAW}/04-1-detalle-producto.png`,
        `${VUE_ECOMMERCE_RAW}/05-1-wishlist-drawer.png`,
        `${VUE_ECOMMERCE_RAW}/06-1-carrito-compras.png`,
        `${VUE_ECOMMERCE_RAW}/06-2-cupon-aplicado.png`,
        `${VUE_ECOMMERCE_RAW}/07-1-checkout-envio.png`,
        `${VUE_ECOMMERCE_RAW}/07-2-checkout-tarjeta.png`,
        `${VUE_ECOMMERCE_RAW}/07-3-checkout-spei.png`,
        `${VUE_ECOMMERCE_RAW}/08-1-comprobante-encabezado.png`,
        `${VUE_ECOMMERCE_RAW}/08-2-comprobante-articulos-totales.png`,
        `${VUE_ECOMMERCE_RAW}/03-1-tema-claro.png`,
        `${VUE_ECOMMERCE_RAW}/03-2-tema-oscuro.png`
      ]
    },
    featured: true,
    technicalDetails: {
      architecturePattern:
        'Arquitectura basada en componentes reutilizables con Composition API, separando vistas de catálogo y checkout de los stores de negocio en Pinia.',
      stateAndDataManagement:
        'Estado global en Pinia dividido por módulos (catálogo, carrito, favoritos). Persistencia sincronizada con LocalStorage mediante VueUse para conservar el estado de compra tras recargas.',
      keyChallenges: [
        'Sincronizar de forma reactiva los cálculos de subtotales, descuentos promocionales e impuestos en el carrito sin inconsistencias numéricas.',
        'Implementar validaciones en tiempo real para números de tarjeta bancaria, formato de fecha de vencimiento y códigos de seguridad con detección automática de emisor.',
        'Mantener filtros fluidos en el catálogo de productos combinando búsqueda textual, slider de precios y categorías.'
      ],
      engineeringDecisions: [
        'Uso de TypeScript en modo estricto en todos los componentes y stores para evitar errores de tipo en tiempo de ejecución.',
        'Uso de useLocalStorage de VueUse para gestionar el almacenamiento local de forma declarativa sin código repetitivo.',
        'Diseño de un flujo de compra interactivo sin requerir cuentas de pago reales, ideal para demostraciones técnicas completas.'
      ]
    }
  },
  {
    id: 'movie-app-react-native',
    title: 'Movie App',
    tagline: 'Explorador de películas y series multiplataforma con Expo & NativeWind',
    description:
      'Aplicación móvil multiplataforma desarrollada con React Native y Expo para consultar estrenos, tendencias cinematográficas y detalles de películas consumiendo la API de The Movie Database (TMDB). Ofrece navegación fluida entre categorías, visualización de fichas técnicas y reparto, guardado de favoritos en el dispositivo, soporte para orientación horizontal/vertical y adaptación automática al tema claro u oscuro del sistema.',
    highlights: [
      'Consumo de la API de The Movie Database (TMDB) con manejo de estados de carga y error',
      'Navegación fluida y estructurada con Expo Router',
      'Listas optimizadas para scroll fluido con carga diferida de imágenes',
      'Diseño responsivo adaptable a orientación vertical y horizontal (landscape)',
      'Soporte para tema claro y oscuro sincronizado con el sistema mediante NativeWind',
      'Almacenamiento local para lista de favoritos del usuario'
    ],
    tags: [
      { name: 'React Native', category: 'mobile' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Expo SDK', category: 'mobile' },
      { name: 'REST API', category: 'backend' },
      { name: 'NativeWind / Tailwind', category: 'frontend' },
      { name: 'AsyncStorage / MMKV', category: 'database' }
    ],
    githubUrl: 'https://github.com/Nano-DevCode/movie-app-react-native',
    liveUrl: undefined, // Proyecto móvil nativo
    images: {
      thumbnail: `${MOVIE_APP_RAW}/home-dark.png`,
      gallery: [
        `${MOVIE_APP_RAW}/home-dark.png`,
        `${MOVIE_APP_RAW}/home-light.png`,
        `${MOVIE_APP_RAW}/detail-dark.png`,
        `${MOVIE_APP_RAW}/detail-light.png`,
        `${MOVIE_APP_RAW}/favorites-dark.png`,
        `${MOVIE_APP_RAW}/horizontal-scroll.png`,
        `${MOVIE_APP_RAW}/cast-scroll.png`,
        `${MOVIE_APP_RAW}/landscape-dark.png`
      ]
    },
    featured: true,
    technicalDetails: {
      architecturePattern:
        'Estructura modular orientada a pantallas y componentes reutilizables, separando el consumo de la API REST mediante servicios auxiliares.',
      stateAndDataManagement:
        'Manejo de estado de peticiones y respuestas mediante hooks personalizados, y persistencia local para la lista de películas favoritas.',
      keyChallenges: [
        'Optimizar el rendimiento en listas extensas y carruseles de imágenes de alta resolución evitando tirones en el scroll.',
        'Adaptar el diseño de la interfaz cuando el usuario gira el dispositivo a modo horizontal sin desbordamientos de pantalla.',
        'Manejar estados de desconexión o fallas en la API mostrando vistas de reserva (fallbacks) claras.'
      ],
      engineeringDecisions: [
        'Uso de Expo Router para una navegación declarativa y mantenible basada en estructura de archivos.',
        'Tipado completo con TypeScript para todos los modelos de datos provenientes de la API de TMDB.',
        'Estilos utilitarios con NativeWind para mantener coherencia de diseño y facilitar el soporte de temas.'
      ]
    }
  }
];
