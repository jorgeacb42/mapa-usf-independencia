// ============================================================
//  CONFIGURACIÓN — USF Independencia · Colonia Independencia
// ============================================================

window.CONFIG = {
  // Vacíos = MODO PRUEBA (guarda solo en tu navegador).
  // Cuando creemos tu proyecto en Supabase, pegamos acá tu URL y tu anon key.
  SUPABASE_URL: "https://bvupnjrvgkwbdskibpax.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_KHqLe9DtKKze8SHR39VlTA_gp1PTFYs",

  // Aviso manual arriba del mapa (dejá "" para ocultarlo)
  AVISO: "Mapa territorial y comunitario · Colonia Independencia (Modo Prueba)",

  // Modo liviano (ideal para conexiones rurales con poca señal)
  TIEMPO_REAL: false,
  POLL_SEGUNDOS: 90,

  // Mínimo de reportes para pintar una compañía (1 es ideal para zonas rurales)
  MIN_REPORTES: 1,

  // Referencia de inicio de evento o campaña actual
  CORTE_INICIO: "2026-12-13T00:00:00-03:00",
  CORTE_ETIQUETA: "hoy",

  // Opciones activas del formulario
  PREGUNTA_ARBOL: true,   // Sirve también para caminos cortados / árboles caídos
  FOTOS_ARBOL: true,      // Permite adjuntar foto del lugar
  UBICACION_ARBOL: true,
  CONTAR_VISITAS: true,
  PUNTOS_AYUDA: true,     // Para marcar USF, puestos, agua potable o puntos de minga

  // Operadoras celulares en Guairá
  OPERADORAS: ["Tigo", "Personal", "Claro"],
  OPERADORA_COLOR: { Tigo: "#0033a0", Personal: "#00b9ee", Claro: "#da291c" },

  // Enlaces de tu proyecto (actualizá SITIO_URL cuando lo subamos a Vercel/Netlify)
  SITIO_URL: "https://mapa-usf-independencia.vercel.app",
  REPO_URL: "https://github.com/jorgeacb42/mapaemergencia",

  // Créditos y novedades en la pestaña Info
  GRACIAS: "Adaptado para Colonia Independencia y el territorio de la USF Independencia (Calle Mil) a partir del proyecto abierto mapaemergencia.org.",
  NOVEDADES: [
    { fecha: "13/12", titulo: "Versión Colonia Independencia", texto: "Mapa adaptado para relevar estado de servicios, caminos vecinales y puntos de apoyo en Calle Mil y compañías de Independencia." },
    { fecha: "13/12", titulo: "Modo sin conexión", texto: "Si reportás desde una compañía sin señal, el reporte se guarda en el celular y se envía solo al recuperar conexión." }
  ],

  // Textos para compartir por WhatsApp
  TEXTO_COMPARTIR: "Reportá el estado de luz, agua, señal o caminos en tu compañía para mantener actualizado el mapa comunitario de Colonia Independencia:",
  TEXTO_ACTUALIZAR: "¿Cambió la situación en tu compañía? Actualizá tu reporte en el mapa de Colonia Independencia para mantener los datos al día:",

  // WhatsApp para avisos de caminos/árboles caídos (dejá "" si no querés mostrar el botón o poné 595 + número sin el 0)
  ARBOLES_WA: "",

  // Info útil — reemplazá los números locales que correspondan
  INFO: [
    { titulo: "Emergencias", items: [
      { nombre: "Emergencias (Policía / Ambulancia)", tel: "911" },
      { nombre: "Bomberos Voluntarios", tel: "132" },
      { nombre: "Bomberos Voluntarios Col. Carlos Pfannl", tel: "0986808900" },
      { nombre: "WhatsApp de Bomberos Voluntarios Col. Carlos Pfannl", wa: "+595986808900", detalle: "Favor dar detalles del incidente, no exponer a terceros en peligro" },
    ]},
 { titulo: "Salud · Colonia Independencia", items: [
      { nombre: "USF Independencia (Calle Mil)", detalle: "Atención primaria y territorio social en Calle Mil" },
      { nombre: "USF Potrero del Carmen", detalle: "Atención primaria y territorio social en Potrero del Carmen" },
      { nombre: "USF Yvyturuzu (Zorrilla Cue)", detalle: "Atención primaria y territorio social en Zorrilla" },
      { nombre: "USF San Gervasio", detalle: "Atención primaria y territorio social en San Gervasio" },
      { nombre: "USF Santa Cecilia", detalle: "Atención primaria y territorio social en Santa Cecilia" },
      { nombre: "USF Santo Domingo", detalle: "Atención primaria y territorio social en Santo Domingo" },
      { nombre: "USF Yroysa - 7ma Linea", detalle: "Atención primaria y territorio social en Yroysa" },
      { nombre: "USF 13 Linea", detalle: "Atención primaria y territorio social en 13 Linea" },
      { nombre: "USF Pireca", detalle: "Atención primaria y territorio social en Pireca" },
      { nombre: "IPS – Unidad Sanitaria Colonia Independencia", detalle: "Atención y territorio social en Colonia Independencia", tel: "0548265260" },
      { nombre: "Hospital Distrital de Independencia", detalle: "Urgencias 24 h (Línea baja)", tel: "0548265215" },
      { nombre: "Hospital Distrital (Celular)", detalle: "Urgencias 24 h", tel: "0984265645" }
    ]},
    { titulo: "Luz — ANDE", items: [
      { nombre: "Reclamo por falta de energía", tel: "160", detalle: "Opción 1" },
      { nombre: "WhatsApp de ANDE (asistente «Luz»)", wa: "595962160160", detalle: "0962 160 160 · reclamos sin llamar" },
      { nombre: "Cables caídos", detalle: "No te acerques ni los toques. Llamá al 160." }
    ]},
    { titulo: "Municipalidad y Agua", items: [
      { nombre: "Municipalidad de Independencia", tel: "0548265277" },
      { nombre: "Junta de Saneamiento", detalle: "Contactar a la comisión de tu compañía" }
    ]}
  ]
};
