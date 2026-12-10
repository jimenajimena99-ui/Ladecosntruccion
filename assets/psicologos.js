/* Datos públicos del equipo de La Deconstrucción.
   Para cambiar algo (precio, temas, foto), edita aquí y se actualiza en la página y en el cuestionario.
   foto: archivo en /fotos/ con el id (ej. fotos/camila.webp). Si no existe, se muestran iniciales.
   agenda: liga directa a su agenda en Elo. */
window.ELO_URL = "https://hub.holaelo.app/agendar/la-deconstrucion-o96qjq/";
window.WA_URL = "https://wa.me/message/FCKBBMJKQZRLE1";

window.PSICOLOGOS = [
  {
    id: "jimena", agenda: "https://hub.holaelo.app/agendar/la-deconstrucion-o96qjq/jimena-villazon", nombre: "Jimena Villazón", titulo: "Psicóloga clínica · Directora", cedula: "13302517",
    enfoque: "TCC y ACT", estilo: ["tcc"],
    formacion: "Maestría en Psicología Clínica y Peritaje · Tanatóloga",
    edades: ["adolescentes", "adultos"],
    temas: ["ansiedad", "depresion", "duelo", "trauma", "violencia", "tda", "autoestima", "estres", "decisiones", "familia", "apego"],
    etiquetas: ["Ansiedad y depresión", "TDAH", "Autoestima", "Estrés", "Duelo", "Trauma", "Abuso y violencia"],
    modalidades: { linea: 580, presencial: 640 }, lugares: ["delvalle"], duracion: 60,
    elo: ["Terapia TCC- Jimena", "Terapia TCC- Jimena Col del Valle Presencial"],
    bio: "Integra la Terapia Cognitivo-Conductual con la Terapia de Aceptación y Compromiso para desarrollar herramientas de afrontamiento, ganar flexibilidad psicológica y construir un bienestar que dure."
  },
  {
    id: "camila", agenda: "https://hub.holaelo.app/agendar/la-deconstrucion-o96qjq/camila-rivera", nombre: "Camila Rivera", titulo: "Psicóloga", cedula: "15273701",
    enfoque: "Cognitivo conductual", estilo: ["tcc"],
    edades: ["adolescentes", "adultos"],
    temas: ["ansiedad", "depresion", "autoestima", "estres", "familia", "decisiones"],
    etiquetas: ["Autoestima", "Toma de decisiones", "Estrés", "Habilidades sociales", "Ansiedad y depresión"],
    modalidades: { linea: 580 }, lugares: [], duracion: 60,
    elo: ["Terapia TCC Camila - en linea"],
    bio: "Te ayuda a identificar los pensamientos y conductas que generan malestar y a construir herramientas prácticas para tu día a día. Le encanta bordar, tejer y escribir."
  },
  {
    id: "daniel", agenda: "https://hub.holaelo.app/agendar/la-deconstrucion-o96qjq/daniel-garcia-guerrero", nombre: "Daniel García Guerrero", titulo: "Psicólogo", cedula: "12572323 (supervisora)",
    enfoque: "Cognitivo conductual", estilo: ["tcc"],
    edades: ["adolescentes", "adultos", "mayores"],
    temas: ["ansiedad", "depresion", "duelo", "tda", "apego", "codependencia", "ira", "violencia", "vocacional", "familia"],
    etiquetas: ["Violencia en relaciones", "Codependencia", "TDAH", "Orientación vocacional", "Ira"],
    modalidades: { linea: 580, presencial: 640 }, lugares: ["claveria"], duracion: 60,
    elo: ["Terapia TCC Daniel- en linea", "Terapia TCC Daniel Clavería - presencial"],
    bio: "Trabaja de forma práctica y colaborativa: busca que entiendas lo que te pasa y salgas con herramientas concretas. También acompaña temas de crianza y discapacidad."
  },
  {
    id: "anagaby", agenda: "https://hub.holaelo.app/agendar/la-deconstrucion-o96qjq/ana-gabriela-mora-catro", nombre: "Ana Gabriela Mora Castro", titulo: "Psicóloga", cedula: "15459605",
    enfoque: "Humanista", estilo: ["humanista"],
    edades: ["adolescentes", "adultos", "mayores"], pareja: true,
    temas: ["ansiedad", "depresion", "duelo", "trauma", "violencia", "adicciones", "infertilidad", "ira", "pareja"],
    etiquetas: ["Terapia de pareja", "Duelo", "Adicciones", "Infertilidad", "Ira"],
    modalidades: { linea: 640, presencial: 640 }, lugares: ["irapuato"], duracion: 60, precioPareja: 1280,
    elo: ["Terapia Humanista Individual Ana Gaby", "Terapia Humanista de Pareja"],
    bio: "Ofrece un espacio de escucha, empatía y aceptación que favorece el autoconocimiento y el desarrollo de tus propios recursos. Atiende también a parejas."
  },
  {
    id: "karla", agenda: "https://hub.holaelo.app/agendar/la-deconstrucion-o96qjq/karla-alejandra-rangel-montoya", nombre: "Karla Rangel Montoya", titulo: "Psicóloga", cedula: "14567808",
    enfoque: "Cognitivo conductual", estilo: ["tcc"],
    edades: ["adolescentes15", "adultos", "mayores"],
    temas: ["ansiedad", "depresion", "trauma", "duelo", "apego", "tca", "toc", "tda", "ira", "vocacional", "violencia", "familia"],
    etiquetas: ["TCA", "TOC y TDA", "Autismo", "Orientación vocacional", "Duelo"],
    modalidades: { linea: 700 }, lugares: [], duracion: 50,
    elo: ["Terapia TCC Karla - en linea"],
    bio: "Usa estrategias basadas en evidencia para promover cambios que favorezcan tu bienestar. Atiende adolescentes desde los 15 años acompañados por un tutor."
  },
  {
    id: "paloma", agenda: "https://hub.holaelo.app/agendar/la-deconstrucion-o96qjq/paloma-nazareth-gallegos-sena", nombre: "Paloma Nazareth Gallegos", titulo: "Psicóloga", cedula: "14748582",
    enfoque: "Gestalt, humanista y logoterapia", estilo: ["humanista"],
    edades: ["adultos"],
    temas: ["ansiedad", "depresion", "duelo", "codependencia", "ira", "sentido", "soledad", "decisiones"],
    etiquetas: ["Sentido de vida", "Soledad y aislamiento", "Duelo", "Toma de decisiones"],
    modalidades: { linea: 640, presencial: 640 }, lugares: ["texcoco"], duracion: 60,
    elo: ["Terapia Humanista Paloma- en linea", "Terapia Humanista Texcoco - Presencial"],
    bio: "Promueve el autoconocimiento, la aceptación y la búsqueda de sentido desde una escucha empática."
  },
  {
    id: "mafer", agenda: "https://hub.holaelo.app/agendar/la-deconstrucion-o96qjq/maria-fernanda-gutierrez", nombre: "Mafer Gutiérrez Salazar", titulo: "Psicóloga", cedula: "14991432",
    enfoque: "Integrativo con base TCC", estilo: ["tcc", "integrativo"],
    edades: ["adolescentes", "adultos"],
    temas: ["ansiedad", "depresion", "duelo", "trauma", "apego", "familia", "violencia"],
    etiquetas: ["Apego", "Trauma", "Duelo", "Crianza", "Perspectiva de género"],
    modalidades: { linea: 700, presencial: 800 }, lugares: ["narvarte"], duracion: 50,
    elo: ["Terapia TCC Mafer- en linea", "Terapia TCC Mafer Narvarte - Presencial"],
    bio: "Adapta cada proceso a lo que necesitas, con herramientas basadas en evidencia para identificar y cambiar patrones que generan malestar. Tiene experiencia en pruebas psicométricas."
  },
  {
    id: "fercabrera", agenda: "https://hub.holaelo.app/agendar/la-deconstrucion-o96qjq/maria-fernanda-cabrera", nombre: "María Fernanda Cabrera Peña", titulo: "Psicóloga", cedula: "15694799",
    enfoque: "Cognitivo conductual y sistémico", estilo: ["tcc", "integrativo"],
    edades: ["adolescentes", "adultos", "mayores"],
    temas: ["ansiedad", "depresion", "trauma", "violencia", "familia", "sexualidad", "adicciones", "codependencia"],
    etiquetas: ["Relaciones y familia", "Sexualidad", "Adicciones", "Trauma", "Enfermedades crónicas"],
    modalidades: { linea: 800 }, lugares: [], duracion: 60,
    elo: ["Terapia TCC Fernanda"],
    bio: "Combina la TCC con una mirada sistémica: trabaja tus pensamientos y conductas sin perder de vista tus relaciones y tu contexto."
  },
  {
    id: "sofia", agenda: "https://hub.holaelo.app/agendar/la-deconstrucion-o96qjq/sofia-lopez-robredo", nombre: "Sofía López Robredo", titulo: "Psicóloga", cedula: "14648198",
    enfoque: "Cognitivo conductual", estilo: ["tcc"],
    edades: ["adolescentes", "adultos"],
    temas: ["ansiedad", "depresion", "duelo", "apego", "adicciones", "sexualidad", "infertilidad", "tca", "tda", "toc", "ira", "violencia", "familia", "vocacional"],
    etiquetas: ["TCA", "Perspectiva de género", "Adicciones", "Embarazo e infertilidad", "Sueño"],
    modalidades: { linea: 800 }, lugares: [], duracion: 60,
    elo: ["Terapia TCC Sofia en linea"],
    bio: "Trabaja con estrategias basadas en evidencia para cambiar pensamientos y conductas y mejorar tu calidad de vida."
  }
];

window.LUGARES = {
  delvalle: "Col. del Valle, CDMX",
  narvarte: "Narvarte, CDMX",
  claveria: "Clavería, Azcapotzalco",
  texcoco: "Texcoco, Edo. Méx.",
  irapuato: "Irapuato, Gto."
};

window.TEMAS = [
  ["ansiedad", "Ansiedad o preocupación"], ["depresion", "Tristeza o depresión"], ["duelo", "Duelo o pérdida"],
  ["trauma", "Trauma"], ["violencia", "Violencia o abuso"], ["familia", "Relaciones y familia"], ["pareja", "Terapia de pareja"],
  ["autoestima", "Autoestima"], ["estres", "Estrés"], ["decisiones", "Toma de decisiones"], ["apego", "Apego"],
  ["codependencia", "Codependencia"], ["adicciones", "Adicciones"], ["ira", "Manejo de la ira"], ["tca", "Alimentación (TCA)"],
  ["tda", "Atención (TDA/TDAH)"], ["toc", "TOC"], ["sentido", "Sentido de vida"], ["soledad", "Soledad"],
  ["sexualidad", "Sexualidad"], ["infertilidad", "Embarazo o infertilidad"], ["vocacional", "Orientación vocacional"]
];

window.EDADES = { adolescentes: "Adolescentes", adolescentes15: "Adolescentes (15+)", adultos: "Adultos", mayores: "Adultos mayores" };

window.iniciales = n => n.split(" ").filter(Boolean).slice(0, 2).map(s => s[0]).join("");
window.desde = p => Math.min(...Object.values(p.modalidades));

/* Tarjeta de psicólogo/a, compartida por la página y el cuestionario */
window.tarjeta = function (p, nota) {
  const m = p.modalidades;
  const modos = [m.linea ? "En línea $" + m.linea : "", m.presencial ? "Presencial $" + m.presencial : ""].filter(Boolean).join(" · ");
  const lugar = p.lugares.map(l => LUGARES[l]).join(", ");
  const edades = p.edades.map(e => EDADES[e]).join(", ") + (p.pareja ? ", parejas" : "");
  return `<article class="psi" data-id="${p.id}">
    <div class="foto" data-i="${iniciales(p.nombre)}"><img src="${(window.RAIZ || "")}fotos/${p.id}.webp" alt="Foto de ${p.nombre}" loading="lazy" onerror="this.remove()"></div>
    <div class="psi-body">
    <h3>${p.nombre}</h3><p class="cred">${p.titulo} · Cédula ${p.cedula}</p>
    ${nota ? `<p class="nota">${nota}</p>` : ""}
    <p class="enf-l">Enfoque <b>${p.enfoque}</b></p>
    <ul class="tags">${p.etiquetas.map(t => `<li>${t}</li>`).join("")}</ul>
    <details><summary>Conocer más</summary>
      <p>${p.bio}</p>
      ${p.formacion ? `<p><b>Formación:</b> ${p.formacion}</p>` : ""}
      <p><b>Atiende a:</b> ${edades}</p>
      <p><b>Sesión:</b> ${p.duracion} min · ${modos}${p.precioPareja ? " · Pareja $" + p.precioPareja.toLocaleString("es-MX") : ""}</p>
      ${lugar ? `<p><b>Consultorio:</b> ${lugar}</p>` : ""}
    </details>
    <div class="psi-foot">
      <p class="precio">Desde <b>$${desde(p)}</b> <span>MXN</span></p>
      <p class="modo">${m.linea ? "En línea" : ""}${m.linea && m.presencial ? " · " : ""}${m.presencial ? "Presencial" : ""}</p>
    </div>
    <a class="agendar" href="${p.agenda || ELO_URL}" target="_blank" rel="noopener">Agendar con ${p.nombre.split(" ")[0]} →</a>
    </div>
  </article>`;
};
