"use strict";

/* =====================================================================
 * app.js — Portfolio de Tinisius
 *
 * Hace dos cosas:
 *   1. Cambia el idioma de la página (español / inglés).
 *   2. Ejecuta la máquina virtual (escrita en C y compilada a
 *      WebAssembly) con los programas de ejemplo.
 *
 * Orden del archivo:
 *   1. Textos traducidos
 *   2. Programas de ejemplo
 *   3. Referencias al HTML y estado
 *   4. Idioma
 *   5. Selección de programa
 *   6. Carga de la máquina virtual
 *   7. Ejecución del programa
 *   8. Inicio
 * ===================================================================== */

/* ---------------------------------------------------------------------
 * 1. TEXTOS TRADUCIDOS
 * Cada elemento del HTML con data-i18n="clave" toma su texto de acá.
 * Las partes entre [corchetes] son placeholders para que completes.
 * --------------------------------------------------------------------- */
const TEXTS = {
  es: {
    // Navegación y encabezado
    nav_about: "Sobre mí",
    nav_projects: "Proyectos",
    nav_contact: "Contacto",
    contact_intro:
      "Si querés hablar de un proyecto, una oportunidad o simplemente charlar, escribime.",
    name: "Agustin, Salemme Alonso",
    tagline:
      "Soy Agustin, estudiante de 3er año de ingenieria informatica, entusiasta de la computacion, dispuesto a aprender y adaptarme a nuevas tecnologias, busco trabajo donde poder analizar problemas y construir soluciones",

    // Sobre mí
    k_career: "Carrera",
    v_career:
      "Ingeniería en informatica — Universidad Nacional de Mar del Plata, 3er año",
    k_gpa: "Promedio",
    v_gpa: "8,16",
    k_goals: "Ambiciones",
    v_goals:
      "Desarrollarme profesionalmente, ganar experiencia y crear proyectos increibles",
    k_interests: "Intereses",
    v_interests: "Arquitectura de computadoras, sistemas, redes, IA",

    // Textos comunes de los proyectos
    repo: "Ver repositorio",
    visit: "Visitar el sitio",
    norepo: "Repositorio próximamente",
    soon: "Video próximamente",

    // Proyecto 1: máquina virtual y su emulador
    p1_t: "Máquina virtual (Tanenbaum)",
    p1_d: "Emulador en C de una computadora basada en la arquitectura de Andrew Tanenbaum: segmentos de memoria, pila, subrutinas, llamadas al sistema y desensamblador. Está compilado a WebAssembly, así que lo que ves abajo es el código C original ejecutándose en tu navegador. Elegí uno de los programas de ejemplo y ejecutalo.",
    e_prog: "Programa",
    e_mem: "Memoria (KiB)",
    e_params: "Parámetros (-p)",
    e_dis: "Mostrar desensamblado (-d)",
    e_run: "Ejecutar",
    e_stdin: "Entrada de teclado (una respuesta por línea)",
    e_asm: "Código assembler",
    e_out: "Salida de la máquina virtual",
    e_loading: "Ejecutando…",
    e_file:
      "Abriste la página como archivo local (file://) y el navegador bloquea la carga. Servila con un servidor local, por ejemplo: python -m http.server, y abrí http://localhost:8000.",
    e_done: "Terminó con código de salida",
    e_novm:
      "No se pudo cargar la máquina virtual (falta vm/vm.js y vm/vm.wasm). Compilalos con vm/build-wasm.",

    // Proyectos 2, 3 y 4
    p2_t: "tinisius.site — mensajería, dashboard y servidor de Minecraft",
    p2_d: "Tinisius.site es una aplicación web de comunicación en tiempo real desarrollada con Node.js, Express, Socket.IO y MongoDB. Permite crear usuarios y salas privadas, enviar mensajes, etc.\n Tambien permite consultar los recursos del sistema de una Raspberry Pi 5 mediante su dashboard.\n También cuenta con una interfaz de encendido de un servidor de Minecraft alojado en la misma Pi5",
    p3_t: "Simulador de naves espaciales (Java)",
    p3_d: "Trabajo práctico grupal en Java con Maven. Naves con tripulación y misiones por turnos sobre un tablero, y un visor paralelo de productores y consumidores con hilos. Aplica los patrones Template Method, Double Dispatch, Observer, MVC, DAO/DTO y monitores para la concurrencia, con interfaz gráfica en Swing.",
    p4_t: "Calculadora (Python)",
    p4_d: "Calculadora de escritorio hecha con Tkinter. Proyecto personal.",
  },

  en: {
    // Navigation and header
    nav_about: "About me",
    nav_projects: "Projects",
    nav_contact: "Contact",
    contact_intro:
      "If you want to talk about a project, an opportunity, or just chat, write to me.",
    name: "Agustin, Salemme Alonso",
    tagline:
      "I am Agustin, a third-year computer engineering student and a computing enthusiast. Eager to learn and adapt to new technologies, I am looking for a position where I can analyze problems and build solutions.",

    // About me
    k_career: "Degree",
    v_career:
      "Computer Engineering — National University of Mar del Plata, 3rd year",
    k_gpa: "GPA",
    v_gpa: "8.16",
    k_goals: "Ambitions",
    v_goals:
      "Develop myself professionally, gain experience and create incredible projects",
    k_interests: "Interests",
    v_interests: "Computer architecture, systems, networks, AI",

    // Shared project texts
    repo: "View repository",
    visit: "Visit the site",
    norepo: "Repository coming soon",
    soon: "Video coming soon",

    // Project 1: virtual machine and its emulator
    p1_t: "Virtual machine (Tanenbaum)",
    p1_d: "A C emulator of a computer based on Andrew Tanenbaum’s architecture: memory segments, stack, subroutines, system calls and a disassembler. It is compiled to WebAssembly, so what you see below is the original C code running in your browser. Pick one of the sample programs and run it.",
    e_prog: "Program",
    e_mem: "Memory (KiB)",
    e_params: "Parameters (-p)",
    e_dis: "Show disassembly (-d)",
    e_run: "Run",
    e_stdin: "Keyboard input (one answer per line)",
    e_asm: "Assembler source",
    e_out: "Virtual machine output",
    e_loading: "Running…",
    e_file:
      "You opened the page as a local file (file://) and the browser blocks loading. Serve it with a local server, e.g. python -m http.server, and open http://localhost:8000.",
    e_done: "Finished with exit code",
    e_novm:
      "The virtual machine could not be loaded (vm/vm.js and vm/vm.wasm are missing). Build them with vm/build-wasm.",

    // Projects 2, 3 and 4
    p2_t: "tinisius.site — messaging, dashboard and Minecraft server",
    p2_d: "Tinisius.site is a real-time communication web application developed using Node.js, Express, Socket.IO, and MongoDB. It allows for the creation of users and private rooms, the sending of messages, and more.\n It also enables the monitoring of system resources on a Raspberry Pi 5 via its dashboard.\n Additionally, it features an interface to start a Minecraft server hosted on that same Raspberry Pi 5.",
    p3_t: "Spaceship simulator (Java)",
    p3_d: "Group project in Java with Maven. Ships with crews and turn-based missions on a board, plus a parallel producer–consumer viewer built with threads. It applies Template Method, Double Dispatch, Observer, MVC, DAO/DTO and monitors for concurrency, with a Swing GUI.",
    p4_t: "Calculator (Python)",
    p4_d: "Desktop calculator built with Tkinter. Personal project.",
  },
};

/* ---------------------------------------------------------------------
 * 2. PROGRAMAS DE EJEMPLO
 * id     -> nombre de los archivos en programs/ (sin extensión)
 * es/en  -> texto que se ve en el selector
 * stdin  -> (opcional) entrada de teclado que se precarga
 * params -> (opcional) parámetros -p que se precargan
 * Para agregar o quitar programas, solo hay que editar esta lista.
 * --------------------------------------------------------------------- */
const PROGRAMS = [
  { id: "1_fibonacci", es: "1_fibonacci", en: "1_fibonacci", stdin: "7\n" },
  { id: "2_bits", es: "2_bits", en: "2_bits", stdin: "37\n" },
  {
    id: "3_factorial_recursivo",
    es: "3_factorial_recursivo",
    en: "3_recursive_factorial",
    stdin: "9\n",
  },
  { id: "4_burbuja_random", es: "4_burbuja_random", en: "4_random_bubble" },
  {
    id: "5_strings",
    es: "5_strings",
    en: "5_strings",
    stdin: "contratenme porfa\n",
  },
];

// Caracter que usa la VM (en lugar de system("cls")) para pedir "limpiar la consola"
const CLEAR_SCREEN = 12;

// Texto interno del error cuando no se puede cargar vm/vm.js
const VM_LOAD_ERROR = "vm.js";

/* ---------------------------------------------------------------------
 * 3. REFERENCIAS AL HTML Y ESTADO
 * --------------------------------------------------------------------- */

// Atajo para buscar un elemento por su id
function byId(id) {
  return document.getElementById(id);
}

const progSelect = byId("prog");
const memInput = byId("mem");
const paramsInput = byId("params");
const disCheck = byId("dis");
const stdinInput = byId("stdin");
const runButton = byId("run");
const asmBox = byId("asm");
const outBox = byId("out");
const statusBox = byId("status");

// Idioma actual de la página ('es' o 'en')
let lang = detectInitialLanguage();

/* ---------------------------------------------------------------------
 * 4. IDIOMA
 * --------------------------------------------------------------------- */

// Elige el idioma al abrir la página: primero el que el usuario guardó
// la última vez, y si no hay ninguno, el idioma de su navegador.
function detectInitialLanguage() {
  let saved = null;
  try {
    saved = localStorage.getItem("lang");
  } catch (e) {
    // Algunos navegadores bloquean localStorage: no pasa nada, seguimos sin él
  }

  const browserLang = (navigator.language || "es").slice(0, 2);
  const candidate = saved || browserLang;

  // Si es un idioma que no tenemos traducido, usamos español
  return TEXTS[candidate] ? candidate : "es";
}

// Cambia el idioma de toda la página
function setLang(newLang) {
  lang = newLang;

  try {
    localStorage.setItem("lang", newLang);
  } catch (e) {
    // Sin localStorage el idioma simplemente no se recuerda
  }

  document.documentElement.lang = newLang;

  // Textos: cada elemento data-i18n="clave" recibe su traducción
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    element.textContent = TEXTS[newLang][element.dataset.i18n];
  });

  // Placeholders de los videos (se muestran mientras el video no exista)
  document.querySelectorAll("[data-ph-key]").forEach(function (element) {
    element.dataset.ph = TEXTS[newLang][element.dataset.phKey];
  });

  // Botones ES / EN: marca como presionado el del idioma activo
  document.querySelectorAll("[data-lang]").forEach(function (button) {
    button.setAttribute("aria-pressed", button.dataset.lang === newLang);
  });

  // Nombres de los programas en el selector
  for (let i = 0; i < progSelect.options.length; i++) {
    progSelect.options[i].textContent = PROGRAMS[i][newLang];
  }
}

/* ---------------------------------------------------------------------
 * 5. SELECCIÓN DE PROGRAMA
 * --------------------------------------------------------------------- */

// Devuelve el programa que está elegido en el selector
function currentProgram() {
  return PROGRAMS[progSelect.selectedIndex];
}

// Se ejecuta al elegir un programa: carga sus valores por defecto,
// limpia la salida anterior y muestra su código assembler.
function selectProgram() {
  const program = currentProgram();

  paramsInput.value = program.params || "";
  stdinInput.value = program.stdin || "";
  outBox.textContent = "";
  statusBox.textContent = "";
  asmBox.textContent = "";

  fetch("programs/" + program.id + ".asm")
    .then(function (response) {
      return response.text();
    })
    .then(function (text) {
      asmBox.textContent = text;
    })
    .catch(function () {
      // Si el .asm no se puede leer, el cuadro queda vacío
    });
}

/* ---------------------------------------------------------------------
 * 6. CARGA DE LA MÁQUINA VIRTUAL
 * vm/vm.js es el código generado por Emscripten. Se descarga recién la
 * primera vez que se ejecuta algo, y después se reutiliza.
 * Al cargarse, define la función global createVM().
 * --------------------------------------------------------------------- */
let vmLoadPromise = null;

function loadVM() {
  // Si ya se está cargando (o ya se cargó), devolvemos la misma promesa
  if (vmLoadPromise) {
    return vmLoadPromise;
  }

  vmLoadPromise = new Promise(function (resolve, reject) {
    const script = document.createElement("script");
    script.src = "vm/vm.js";
    script.onload = resolve;
    script.onerror = function () {
      vmLoadPromise = null; // permite reintentar más tarde
      reject(new Error(VM_LOAD_ERROR));
    };
    document.head.append(script);
  });

  return vmLoadPromise;
}

/* ---------------------------------------------------------------------
 * 7. EJECUCIÓN DEL PROGRAMA
 * --------------------------------------------------------------------- */

// Arma la lista de argumentos de la VM, como si fuera la línea de comandos:
//   vmx programa.vmx m=16 -d -p param1 param2 ...
function buildArguments(vmxName, memoryKiB) {
  const args = [vmxName, "m=" + memoryKiB];

  if (disCheck.checked) {
    args.push("-d");
  }

  const params = paramsInput.value.trim();
  if (params !== "") {
    args.push("-p");
    // Separa por espacios (uno o varios) y agrega cada parámetro
    params.split(/\s+/).forEach(function (param) {
      args.push(param);
    });
  }

  return args;
}

// Devuelve el texto de "Entrada de teclado" convertido a bytes.
// Se agrega un salto de línea final si falta, para que la última
// respuesta quede confirmada como si se hubiera apretado Enter.
function getInputBytes() {
  let text = stdinInput.value.replace(/\r/g, "");
  if (text !== "" && !text.endsWith("\n")) {
    text += "\n";
  }
  return new TextEncoder().encode(text);
}

// Ejecuta la VM una vez y devuelve una promesa con el código de salida.
//   args       -> argumentos de línea de comandos
//   vmxName    -> nombre con el que se guarda el .vmx en el disco virtual
//   vmxBytes   -> contenido del .vmx
//   inputBytes -> bytes que la VM va a leer como si fueran el teclado
//   onChar     -> función que recibe cada caracter que la VM imprime
function executeVM(args, vmxName, vmxBytes, inputBytes, onChar) {
  return new Promise(function (resolve, reject) {
    let nextInput = 0;

    // La VM llama a esta función cada vez que lee un caracter del teclado.
    // Devuelve null cuando no queda entrada (fin de archivo).
    function readKeyboard() {
      if (nextInput >= inputBytes.length) {
        return null;
      }
      const char = inputBytes[nextInput];
      nextInput++;
      onChar(char); // se muestra también en pantalla, como el eco de una terminal
      return char;
    }

    // createVM() crea una máquina virtual nueva (viene de vm/vm.js)
    createVM({
      arguments: args,
      stdin: readKeyboard,
      stdout: onChar,
      stderr: onChar,

      // Antes de arrancar, guarda el .vmx en el disco virtual de la VM
      preRun: [
        function (module) {
          module.FS.writeFile("/" + vmxName, vmxBytes);
        },
      ],

      // Se llama al terminar el programa (con éxito o por error de la VM)
      onExit: resolve,
      onAbort: function () {
        reject(new Error("abort"));
      },
    }).catch(reject);
  });
}

// Se ejecuta al tocar el botón "Ejecutar"
async function run() {
  const texts = TEXTS[lang];
  const program = currentProgram();
  const vmxName = program.id + ".vmx";

  // Los navegadores no dejan cargar archivos desde file://
  if (location.protocol === "file:") {
    statusBox.textContent = texts.e_file;
    return;
  }

  // La memoria tiene que ser un número entero mayor a cero
  const memoryKiB = parseInt(memInput.value, 10);
  if (isNaN(memoryKiB) || memoryKiB <= 0) {
    statusBox.textContent = "m > 0";
    return;
  }

  runButton.disabled = true;
  statusBox.textContent = texts.e_loading;
  outBox.textContent = "";

  // Acá se acumula lo que imprime la VM. La VM corre de principio a fin
  // sin ceder el control, así que la salida se muestra recién al terminar.
  let output = "";
  const decoder = new TextDecoder("utf-8");

  function onChar(code) {
    if (code === CLEAR_SCREEN) {
      output = ""; // el programa pidió limpiar la consola
    } else if (code !== null) {
      // Se decodifica de a un byte, así los caracteres con tilde (UTF-8) salen bien
      output += decoder.decode(Uint8Array.of(code), { stream: true });
    }
  }

  try {
    // 1) Descargar el programa ya traducido (.vmx)
    const response = await fetch("programs/" + vmxName);
    const vmxBytes = new Uint8Array(await response.arrayBuffer());

    // 2) Cargar la máquina virtual (solo la primera vez)
    await loadVM();

    // 3) Ejecutar el programa y mostrar el resultado
    const args = buildArguments(vmxName, memoryKiB);
    const exitCode = await executeVM(
      args,
      vmxName,
      vmxBytes,
      getInputBytes(),
      onChar,
    );

    outBox.textContent = output;
    statusBox.textContent = texts.e_done + " " + exitCode + ".";
  } catch (error) {
    // Mostramos lo que alcanzó a imprimir antes del error, y un mensaje claro
    outBox.textContent = output;
    if (error.message === VM_LOAD_ERROR) {
      statusBox.textContent = texts.e_novm;
    } else {
      statusBox.textContent = String(error.message || error);
    }
  }

  runButton.disabled = false;
}

/* ---------------------------------------------------------------------
 * 8. INICIO
 * --------------------------------------------------------------------- */

// Llenar el selector con los programas (setLang les pone el texto)
PROGRAMS.forEach(function (program) {
  progSelect.add(new Option(program.id));
});

// Botones de idioma
document.querySelectorAll("[data-lang]").forEach(function (button) {
  button.addEventListener("click", function () {
    setLang(button.dataset.lang);
  });
});

progSelect.addEventListener("change", selectProgram);
runButton.addEventListener("click", run);

setLang(lang);
selectProgram();
