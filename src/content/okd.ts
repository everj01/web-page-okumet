/*
  Contenido de la web. Todo lo que hay aquí sale de la documentación y del código del
  proyecto (okd-frontend/doc/PROYECTO.md, modelos y servicios de okd-backend). No hay
  precios, métricas, clientes ni integraciones inventadas: el modelo de negocio todavía
  no define planes ni límites de uso.

  Excepción: `extension` adelanta la extensión de navegador "Okumet Document Access",
  todavía en desarrollo. Es solo presentación: el enlace de descarga no apunta a nada real.
*/

export const marca = {
  nombre: 'Okumet Document',
  descriptor: 'Gestión documental para estudios de abogados',
  descripcion:
    'Clientes, expedientes, documentos, movimientos y agenda en un solo espacio de trabajo por estudio. Los PDF se leen página por página y responden preguntas citando de dónde sale cada respuesta.',
}

export const navegacion = [
  { etiqueta: 'El problema', ancla: '#problema' },
  { etiqueta: 'Cómo funciona', ancla: '#flujo' },
  { etiqueta: 'Documentos', ancla: '#lectura' },
  { etiqueta: 'Módulos', ancla: '#modulos' },
  { etiqueta: 'Accesos', ancla: '#accesos' },
]

export const hero = {
  eyebrow: 'Sistema de gestión para estudios jurídicos',
  titulo: ['El expediente en el centro.', 'Todo lo demás, a su alrededor.'],
  entrada:
    'Un caso se reparte entre escritos, clientes, actuaciones y plazos. Okumet Document los mantiene colgados del mismo expediente, y lee los documentos que le subes para que no tengas que abrirlos todos.',
  acciones: {
    primaria: { etiqueta: 'Entrar al sistema', href: '/app' },
    secundaria: { etiqueta: 'Ver cómo funciona', href: '#flujo' },
  },
  // Carátula ilustrativa: los campos son los reales del modelo Expediente.
  caratula: {
    rotulo: 'Expediente',
    estado: 'En trámite',
    campos: [
      { campo: 'Materia', valor: 'Familia' },
      { campo: 'Juzgado', valor: 'Juzgado de Familia' },
      { campo: 'Cliente', valor: 'Persona natural · DNI' },
      { campo: 'Responsable', valor: 'Abogado asignado' },
    ],
    colgados: [
      { etiqueta: 'Documentos', detalle: 'PDF con texto extraído' },
      { etiqueta: 'Movimientos', detalle: 'bitácora de actuaciones' },
      { etiqueta: 'Agenda', detalle: 'audiencias y plazos' },
    ],
  },
}

export const problema = {
  indice: '01',
  rotulo: 'El problema',
  titulo: 'Un caso no cabe en una carpeta.',
  parrafos: [
    'Un estudio necesita saber, al mismo tiempo, qué casos tiene abiertos, qué documentos pertenecen a cada uno, a quién representa y qué plazo vence primero. Esa información suele vivir repartida entre carpetas compartidas, correos y hojas de cálculo.',
    'El resultado es conocido: documentos que hay que abrir completos para saber qué dicen, plazos que solo recuerda quien los anotó y expedientes cuyo estado real depende de a quién se le pregunte.',
  ],
  preguntas: [
    'Cuál es el último escrito presentado en este expediente.',
    'Qué vence esta semana y de quién es la responsabilidad.',
    'Qué dice exactamente la resolución de sesenta páginas que llegó ayer.',
    'Quién del estudio puede ver este caso.',
  ],
}

export const flujo = {
  indice: '02',
  rotulo: 'Cómo funciona',
  titulo: 'De un PDF a un expediente al día.',
  entrada:
    'El recorrido de un documento dentro del sistema, desde que se sube hasta que sus datos entran al expediente.',
  pasos: [
    {
      numero: '1',
      titulo: 'El documento entra por el expediente',
      texto:
        'Los PDF no van a un repositorio suelto: se suben a un expediente concreto, con su nombre, tamaño y número de páginas. Desde ahí se clasifican con etiquetas de color.',
    },
    {
      numero: '2',
      titulo: 'Se extrae el texto, página por página',
      texto:
        'El servidor lee el PDF y guarda el texto separado por página. Ese texto completo se queda dentro del servidor: no se expone en las respuestas del sistema.',
    },
    {
      numero: '3',
      titulo: 'Resumen, campos clave y preguntas',
      texto:
        'Sobre ese texto el sistema redacta un resumen para quien todavía no ha abierto el documento, detecta los datos del expediente que el documento permite leer y responde preguntas sobre su contenido.',
    },
    {
      numero: '4',
      titulo: 'El abogado decide qué se aplica',
      texto:
        'Los datos detectados llegan como propuesta, con su nivel de confianza y la página donde se leyeron. Se marca por defecto solo lo que rellena un hueco vacío; sobrescribir un dato existente es decisión del abogado.',
    },
  ],
}

export const lectura = {
  indice: '03',
  rotulo: 'Lectura de documentos',
  titulo: 'Una respuesta sin página es media respuesta.',
  entrada:
    'La lectura automática solo sirve si se puede verificar. Cada afirmación viene con el número de página en la que se leyó, y cada dato detectado con el grado de certeza con que se detectó.',
  // Regla que el propio sistema aplica al leer documentos.
  regla: 'Nunca inventes una cita: en materia legal una página equivocada es peor que no citar ninguna.',
  consulta: {
    rotulo: 'Consulta sobre el documento',
    pregunta: '¿Qué plazo concede la resolución y desde cuándo se cuenta?',
    respuesta:
      'La resolución concede un plazo para absolver el traslado, contado desde el día siguiente de la notificación. La fecha de notificación aparece en la parte final del documento.',
    paginas: [3, 4, 11],
    nota: 'Si el documento no contiene la respuesta, el sistema lo dice en lugar de deducirla, y no cita ninguna página.',
  },
  extraccion: {
    rotulo: 'Datos detectados',
    campos: [
      { campo: 'Código', confianza: 'alta', pagina: 1 },
      { campo: 'Materia', confianza: 'alta', pagina: 1 },
      { campo: 'Juzgado', confianza: 'media', pagina: 2 },
      { campo: 'Fecha de inicio', confianza: 'baja', pagina: null },
    ],
    niveles: [
      { nivel: 'Alta', texto: 'se leyó literalmente en el documento' },
      { nivel: 'Media', texto: 'se desprende con claridad, pero no está escrito así' },
      { nivel: 'Baja', texto: 'es una inferencia; hay que revisarla a mano' },
    ],
    extras: [
      {
        titulo: 'Partes',
        texto: 'quién interviene y en qué calidad: demandante, demandado, tercero, procurador.',
      },
      {
        titulo: 'Fechas clave',
        texto: 'audiencias, plazos y vencimientos, con una descripción corta y su página.',
      },
    ],
  },
}

export const modulos = {
  indice: '04',
  rotulo: 'Módulos',
  titulo: 'Lo que el estudio administra.',
  items: [
    {
      clave: 'Expedientes',
      resumen: 'El caso judicial y el centro del sistema.',
      detalle:
        'Código, título, materia, juzgado, cliente y abogado responsable. El estado avanza entre abierto, en trámite, archivado y cerrado. De cada expediente cuelgan sus documentos, sus movimientos y sus eventos de agenda.',
    },
    {
      clave: 'Clientes',
      resumen: 'Personas naturales o jurídicas representadas por el estudio.',
      detalle:
        'Se identifican por DNI o RUC, con autocompletado de datos desde fuentes externas al momento de registrarlos.',
    },
    {
      clave: 'Documentos',
      resumen: 'Los PDF del expediente, ya leídos.',
      detalle:
        'Texto extraído por página, resumen automático, detección de campos clave y consultas con cita de página. Clasificables con etiquetas de color.',
    },
    {
      clave: 'Movimientos',
      resumen: 'La bitácora de actuaciones del expediente.',
      detalle: 'Cada actuación queda registrada como línea de tiempo del proceso.',
    },
    {
      clave: 'Agenda',
      resumen: 'Audiencias, vencimientos, plazos y reuniones.',
      detalle:
        'Con recordatorios por correo configurables. Un evento puede estar ligado a un expediente o ser independiente.',
    },
    {
      clave: 'Usuarios y roles',
      resumen: 'Administrador, abogado y asistente.',
      detalle: 'El rol decide qué expedientes ve cada persona y qué puede administrar.',
    },
    {
      clave: 'Mi negocio',
      resumen: 'Los datos del estudio.',
      detalle:
        'Razón social, RUC, logo y configuración, incluidos los correos que reciben copia de las notificaciones.',
    },
  ],
}

export const agenda = {
  indice: '05',
  rotulo: 'Agenda',
  titulo: 'Los plazos que el proceso impone.',
  entrada:
    'No es un calendario genérico: los tipos de evento son los del trámite judicial, y cada uno puede ir ligado al expediente al que pertenece.',
  tipos: [
    'Audiencia',
    'Vencimiento',
    'Plazo para absolver',
    'Plazo para apelar',
    'Actuación de prueba',
    'Sentencia de 1.ª instancia',
    'Sentencia de 2.ª instancia',
    'Reunión',
  ],
  estados: ['Pendiente', 'Realizado', 'Cancelado'],
  nota: 'Los recordatorios salen por correo, con copia a las direcciones que configure el administrador del estudio.',
}

export const accesos = {
  indice: '06',
  rotulo: 'Accesos',
  titulo: 'Cada estudio ve solo lo suyo. Cada rol, solo lo que le toca.',
  entrada:
    'Varios estudios usan la misma plataforma, pero un estudio nunca ve datos de otro: usuarios, clientes, expedientes, documentos y agenda pertenecen siempre a un estudio concreto.',
  roles: [
    {
      rol: 'Administrador',
      alcance: 'Vista completa',
      texto: 'Además administra los usuarios y los datos del negocio.',
    },
    {
      rol: 'Abogado',
      alcance: 'Sus expedientes',
      texto: 'Ve únicamente los expedientes donde figura como responsable.',
    },
    {
      rol: 'Asistente',
      alcance: 'Vista completa',
      texto: 'Sin acceso a la administración de usuarios ni del negocio.',
    },
  ],
  garantias: [
    {
      titulo: 'Verificación de correo',
      texto: 'Una cuenta nueva no obtiene acceso completo hasta verificar su dirección.',
    },
    {
      titulo: 'Historial de accesos',
      texto: 'Quedan registrados los inicios y cierres de sesión, con la IP desde la que se hicieron.',
    },
    {
      titulo: 'Soporte separado',
      texto:
        'La cuenta de soporte técnico es independiente de los estudios: revisa información para atender una incidencia sin mezclarse con los usuarios del estudio.',
    },
    {
      titulo: 'El texto no sale del servidor',
      texto: 'El contenido completo de los documentos se usa dentro del servidor y nunca se devuelve al exterior.',
    },
  ],
}

export const extension = {
  indice: '07',
  rotulo: 'Extensión',
  titulo: 'Okumet Document Access, para el navegador.',
  entrada:
    'Una extensión para Chrome y navegadores basados en Chromium que, con el consentimiento y la verificación del titular de la cuenta, conecta el SINOE del usuario con Okumet Document para sincronizar documentos y notificaciones.',
  nota: 'En preparación. Todavía no está disponible para descargar.',
  accion: { etiqueta: 'Descargar la extensión', href: '#' },
}

export const cierre = {
  indice: '08',
  rotulo: 'Empezar',
  titulo: 'Un espacio de trabajo por estudio.',
  texto:
    'El acceso se organiza por estudio y por rol. Hoy no hay planes de suscripción ni límites por cantidad de usuarios o expedientes.',
  acciones: {
    primaria: { etiqueta: 'Registrar el estudio', href: '/app/registro' },
    secundaria: { etiqueta: 'Ya tengo cuenta', href: '/app' },
  },
}

export const footer = {
  columnas: [
    {
      titulo: 'Producto',
      enlaces: [
        { etiqueta: 'El problema', href: '#problema' },
        { etiqueta: 'Cómo funciona', href: '#flujo' },
        { etiqueta: 'Lectura de documentos', href: '#lectura' },
        { etiqueta: 'Módulos', href: '#modulos' },
      ],
    },
    {
      titulo: 'Sistema',
      enlaces: [
        { etiqueta: 'Agenda y plazos', href: '#agenda' },
        { etiqueta: 'Accesos y roles', href: '#accesos' },
      ],
    },
    {
      titulo: 'Acceso',
      enlaces: [
        { etiqueta: 'Entrar', href: '/app' },
        { etiqueta: 'Registrar estudio', href: '/app/registro' },
      ],
    },
  ],
}
