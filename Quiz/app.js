const CLAVE_RESPUESTAS = "quiz-regalos-respuestas";
const CLAVE_ADMIN = "4231";

const PREGUNTAS = [
  {
    texto: "Si pudieras recibir cualquier regalo esta Navidad, ¿qué preferirías?",
    opciones: ["Algo que pueda usar todos los días.", "Algo bonito que pueda guardar.", "Algo que siempre haya querido.", "Una sorpresa romántica."],
  },
  { texto: "¿Qué tipo de accesorios te gustan más?", opciones: ["Collares y cadenas.", "Pulseras y anillos.", "Aretes.", "Bolsos y carteras."] },
  { texto: "¿Qué te emociona más cuando recibes un regalo?", opciones: ["Que sea algo que quería desde hace tiempo.", "Que sea algo que tenga un significado especial.", "Que sea algo inesperado.", "Que sea algo que pueda presumir y utilizar."] },
  { texto: "¿Qué prefieres para tu habitación?", opciones: ["Peluches.", "Luces y decoraciones.", "Fotografías y recuerdos.", "Cosas bonitas y elegantes."] },
  { texto: "¿Qué tipo de detalles te gustan más?", opciones: ["Cartas hechas a mano.", "Flores.", "Regalos personalizados.", "Cajitas llenas de sorpresas."] },
  { texto: "¿Qué te gustaría estrenar?", opciones: ["Ropa.", "Tenis.", "Maquillaje.", "Un perfume."] },
  { texto: "¿Qué tipo de regalos te llaman más la atención?", opciones: ["Algo elegante.", "Algo tierno y bonito.", "Algo moderno y aesthetic.", "Algo sencillo, pero especial."] },
  { texto: "Si te regalaran una experiencia, ¿cuál elegirías?", opciones: ["Una cita romántica.", "Una salida de compras.", "Una cena especial.", "Un día lleno de sorpresas."] },
  { texto: "¿Qué regalo te haría decir «no puedo creer que me compraste esto»?", opciones: ["Algo que llevo mucho tiempo queriendo.", "Algo que nunca pensé que me regalarían.", "Algo relacionado con mis gustos.", "Algo que tenga un recuerdo de nosotros."] },
  { texto: "¿Qué prefieres: un regalo grande o varios regalitos?", opciones: ["Un regalo grande.", "Varios regalos pequeños.", "Una combinación de ambos.", "Me da igual, mientras venga de corazón."] },
  { texto: "¿Qué estilo de ropa te gusta más?", opciones: ["Coquette.", "Y2K.", "Elegante.", "Casual.", "Deportivo."] },
  { texto: "¿Qué colores te gustan más para tus accesorios?", opciones: ["Dorado.", "Plateado.", "Rosa.", "Negro.", "Tonos pastel."] },
  { texto: "¿Qué tipo de bolso prefieres?", opciones: ["Pequeño y elegante.", "Grande y práctico.", "Tipo shoulder bag.", "Mochila bonita."] },
  { texto: "¿Qué te gusta más?", opciones: ["Oro.", "Plata.", "Bisutería.", "Depende del diseño."] },
  { texto: "¿Qué tipo de perfume prefieres?", opciones: ["Dulce.", "Floral.", "Fresco.", "Vainilla.", "Aromas intensos."] },
  { texto: "¿Qué tipo de maquillaje utilizas más?", opciones: ["Labiales y gloss.", "Rímel y delineador.", "Rubor y productos para el rostro.", "Maquillaje completo."] },
  { texto: "¿Qué tipo de zapatos te gustan?", opciones: ["Tenis.", "Botas.", "Plataformas.", "Zapatillas."] },
  { texto: "¿Qué prefieres recibir?", opciones: ["Un peluche gigante.", "Un ramo de flores.", "Una joya.", "Una caja sorpresa."] },
  { texto: "¿Qué flores te gustan más?", opciones: ["Rosas.", "Tulipanes.", "Girasoles.", "Margaritas.", "Otras."] },
  { texto: "¿Qué tipo de peluches te gustan?", opciones: ["Ositos.", "Conejitos.", "Personajes.", "Animales."] },
  { texto: "¿Hay algo que lleves mucho tiempo queriendo comprar y todavía no tengas?", abierta: true },
  { texto: "¿Qué cosa has visto últimamente y has dicho «la quiero»?", abierta: true },
  { texto: "¿Qué marca de ropa, maquillaje o accesorios te gusta?", abierta: true },
  { texto: "¿Qué regalo nunca te han dado y te gustaría recibir?", abierta: true },
  { texto: "Si tuvieras que elegir un solo regalo esta Navidad, ¿cuál sería?", abierta: true },
];

const CATEGORIAS_REGALO = [
  { id: "joya", nombre: "una joya de buena calidad que vaya con su estilo", razon: "Sus respuestas apuntan a accesorios que pueda usar y atesorar." },
  { id: "moda", nombre: "una prenda o accesorio de su marca y estilo favorito", razon: "Mencionó moda, marcas o algo que quiere estrenar." },
  { id: "belleza", nombre: "un set de belleza con su perfume o maquillaje favorito", razon: "Sus preferencias de perfume y maquillaje destacan en sus respuestas." },
  { id: "experiencia", nombre: "una cita o experiencia especial preparada solo para esa persona", razon: "Valora los recuerdos, los detalles con significado y compartir momentos." },
  { id: "flores", nombre: "un ramo de sus flores favoritas acompañado de una carta", razon: "Le gustan los detalles románticos, las flores y los gestos personales." },
  { id: "peluche", nombre: "un peluche especial acompañado de una caja de sorpresas", razon: "Prefiere regalos tiernos, sorpresas y detalles que pueda guardar." },
  { id: "deseo", nombre: "ese regalo específico que lleva tiempo queriendo", razon: "Su deseo concreto es la mejor pista para acertar." },
];

const vistas = {
  inicio: document.querySelector("#vista-inicio"),
  quiz: document.querySelector("#vista-quiz"),
  resultados: document.querySelector("#vista-resultados"),
  detalle: document.querySelector("#vista-detalle"),
  salida: document.querySelector("#vista-salida"),
};
const formulario = document.querySelector("#form-quiz");
const nombreInput = document.querySelector("#nombre");
const preguntasContenedor = document.querySelector("#preguntas");
const errorQuiz = document.querySelector("#error-quiz");
const dialogoClave = document.querySelector("#dialogo-clave");
const formularioClave = document.querySelector("#form-clave");
const inputClave = document.querySelector("#clave");
const errorClave = document.querySelector("#error-clave");
let personaPendiente = null;
let respuestasGuardadas = [];

function mostrarVista(nombre) {
  Object.entries(vistas).forEach(([clave, vista]) => {
    vista.hidden = clave !== nombre;
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function obtenerRespuestas() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_RESPUESTAS) || "[]");
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

function crearPreguntas() {
  preguntasContenedor.replaceChildren();
  PREGUNTAS.forEach((pregunta, indice) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "pregunta-3d";
    const legend = document.createElement("legend");
    legend.textContent = `${indice + 1}. ${pregunta.texto}`;
    fieldset.append(legend);

    if (pregunta.abierta) {
      const textarea = document.createElement("textarea");
      textarea.name = `pregunta-${indice}`;
      textarea.maxLength = 400;
      textarea.rows = 3;
      textarea.placeholder = "Escribe aquí tu respuesta...";
      textarea.setAttribute("aria-label", pregunta.texto);
      const contador = document.createElement("span");
      contador.className = "contador";
      contador.textContent = "0 / 400";
      textarea.addEventListener("input", () => {
        contador.textContent = `${textarea.value.length} / 400`;
      });
      fieldset.append(textarea, contador);
    } else {
      const opciones = document.createElement("div");
      opciones.className = "opciones";
      pregunta.opciones.forEach((opcion, opcionIndice) => {
        const label = document.createElement("label");
        label.className = "opcion-3d";
        const input = document.createElement("input");
        input.type = "checkbox";
        input.name = `pregunta-${indice}`;
        input.value = opcion;
        input.id = `pregunta-${indice}-opcion-${opcionIndice}`;
        const texto = document.createElement("span");
        texto.textContent = `${String.fromCharCode(65 + opcionIndice)}) ${opcion}`;
        label.append(input, texto);
        opciones.append(label);
      });
      fieldset.append(opciones);
    }
    preguntasContenedor.append(fieldset);
  });
}

function iniciarQuiz() {
  formulario.reset();
  errorQuiz.hidden = true;
  crearPreguntas();
  mostrarVista("quiz");
  nombreInput.focus();
}

function recogerRespuestas() {
  return PREGUNTAS.map((pregunta, indice) => {
    if (pregunta.abierta) {
      return formulario.querySelector(`textarea[name="pregunta-${indice}"]`).value.trim();
    }
    return Array.from(formulario.querySelectorAll(`input[name="pregunta-${indice}"]:checked`))
      .map((input) => input.value);
  });
}

function renderizarResultados() {
  respuestasGuardadas = obtenerRespuestas();
  const lista = document.querySelector("#lista-resultados");
  lista.replaceChildren();
  document.querySelector("#sin-resultados").hidden = respuestasGuardadas.length > 0;
  respuestasGuardadas.forEach((persona, indice) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "persona-3d";
    boton.textContent = persona.nombre;
    boton.addEventListener("click", () => {
      personaPendiente = indice;
      inputClave.value = "";
      errorClave.hidden = true;
      dialogoClave.showModal();
      inputClave.focus();
    });
    lista.append(boton);
  });
  mostrarVista("resultados");
}

function sugerirRegalo(respuestas) {
  const puntajes = Object.fromEntries(CATEGORIAS_REGALO.map(({ id }) => [id, 0]));
  const texto = respuestas.map((respuesta) => Array.isArray(respuesta) ? respuesta.join(" ") : respuesta).join(" ").toLocaleLowerCase("es");
  const sumarSi = (id, palabras, puntos) => {
    palabras.forEach((palabra) => {
      if (texto.includes(palabra)) puntajes[id] += puntos;
    });
  };

  sumarSi("joya", ["collares", "cadenas", "pulseras", "anillos", "aretes", "joya", "oro", "plata", "dorado", "plateado"], 2);
  sumarSi("moda", ["ropa", "tenis", "botas", "zapatillas", "bolsos", "carteras", "mochila", "marca", "y2k", "coquette", "casual", "deportivo"], 2);
  sumarSi("belleza", ["maquillaje", "perfume", "dulce", "floral", "vainilla", "gloss", "rímel", "labiales"], 2);
  sumarSi("experiencia", ["cita", "cena", "salida", "experiencia", "recuerdo", "fotografías", "significado", "carta"], 2);
  sumarSi("flores", ["flores", "rosas", "tulipanes", "girasoles", "margaritas", "ramo"], 2);
  sumarSi("peluche", ["peluche", "peluches", "ositos", "conejitos", "sorpresa", "cajita"], 2);
  sumarSi("deseo", ["quiero", "queriendo", "la quiero", "me gustaría", "deseo"], 2);
  if (typeof respuestas[24] === "string" && respuestas[24].trim()) puntajes.deseo += 6;

  return CATEGORIAS_REGALO.reduce((mejor, categoria) =>
    puntajes[categoria.id] > puntajes[mejor.id] ? categoria : mejor, CATEGORIAS_REGALO[0]);
}

function mostrarDetalle(persona) {
  document.querySelector("#titulo-detalle").textContent = `Respuestas de ${persona.nombre}`;
  const sugerencia = sugerirRegalo(persona.respuestas);
  document.querySelector("#regalo-recomendado").textContent = sugerencia.nombre;
  document.querySelector("#razon-regalo").textContent = sugerencia.razon;
  const contenedor = document.querySelector("#respuestas-detalle");
  contenedor.replaceChildren();

  PREGUNTAS.forEach((pregunta, indice) => {
    const articulo = document.createElement("article");
    articulo.className = "respuesta";
    const titulo = document.createElement("h3");
    titulo.textContent = `${indice + 1}. ${pregunta.texto}`;
    const respuesta = document.createElement("p");
    const valor = persona.respuestas[indice];
    respuesta.textContent = Array.isArray(valor) && valor.length
      ? valor.join(" · ")
      : (typeof valor === "string" && valor ? valor : "Sin respuesta");
    articulo.append(titulo, respuesta);
    contenedor.append(articulo);
  });
  mostrarVista("detalle");
}

document.querySelector("#btn-empezar").addEventListener("click", iniciarQuiz);
document.querySelector("#btn-resultados").addEventListener("click", renderizarResultados);
document.querySelector("#btn-salir").addEventListener("click", () => mostrarVista("salida"));
document.querySelectorAll("[data-inicio]").forEach((boton) => {
  boton.addEventListener("click", () => mostrarVista("inicio"));
});
document.querySelector("#btn-cancelar").addEventListener("click", () => mostrarVista("inicio"));
document.querySelector("#btn-cancelar-abajo").addEventListener("click", () => mostrarVista("inicio"));
document.querySelector("#btn-volver-resultados").addEventListener("click", renderizarResultados);
document.querySelector("#cerrar-clave").addEventListener("click", () => dialogoClave.close());
dialogoClave.addEventListener("click", (evento) => {
  if (evento.target === dialogoClave) dialogoClave.close();
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nombre = nombreInput.value.trim();
  if (!nombre) {
    errorQuiz.textContent = "Escribe tu nombre para guardar las respuestas.";
    errorQuiz.hidden = false;
    nombreInput.focus();
    return;
  }

  const persona = { nombre, respuestas: recogerRespuestas() };
  try {
    localStorage.setItem(CLAVE_RESPUESTAS, JSON.stringify([...obtenerRespuestas(), persona]));
  } catch {
    errorQuiz.textContent = "No se pudieron guardar las respuestas en este dispositivo.";
    errorQuiz.hidden = false;
    return;
  }

  document.querySelector("#mensaje-inicio").textContent = "¡Tus respuestas quedaron guardadas! Gracias por participar.";
  mostrarVista("inicio");
});

formularioClave.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (inputClave.value !== CLAVE_ADMIN) {
    errorClave.hidden = false;
    inputClave.select();
    return;
  }
  const persona = respuestasGuardadas[personaPendiente];
  dialogoClave.close();
  if (persona) mostrarDetalle(persona);
});
