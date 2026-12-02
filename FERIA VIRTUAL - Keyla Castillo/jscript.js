/* ==========================================================================
   BANCO DE 20 PREGUNTAS (IA Generativa y Asistentes Virtuales)
   ========================================================================== */

const bancoPreguntas = [
    {
        pregunta: "¿Cual es la funcion principal de un asistente virtual?",
        opciones: [
            { texto: "Ayudar a las personas a realizar distintas tareas cotidianas.", correcta: true },
            { texto: "Diseñar componentes fisicos para computadoras de escritorio.", correcta: false },
            { texto: "Preparar el almuerzo de forma automatica a traves de la pantalla.", correcta: false }
        ]
    },
    {
        pregunta: "¿Que caracteriza a la Inteligencia Artificial Generativa?",
        opciones: [
            { texto: "Puede crear contenido nuevo como texto, imagenes, audio y codigo.", correcta: true },
            { texto: "Solo puede clasificar archivos por su peso en megabytes.", correcta: false },
            { texto: "Funciona unicamente cuando la computadora se apaga.", correcta: false }
        ]
    },
    {
        pregunta: "¿Cual de los siguientes es un ejemplo de asistente virtual?",
        opciones: [
            { texto: "Siri, Alexa o Google Assistant.", correcta: true },
            { texto: "Calculadora de Windows o Bloc de Notas.", correcta: false },
            { texto: "Un robot de plastico que baila en el escritorio.", correcta: false }
        ]
    },
    {
        pregunta: "¿Como procesa la informacion un asistente de voz?",
        opciones: [
            { texto: "Convierte la voz en texto, analiza la intencion y responde.", correcta: true },
            { texto: "Guarda la voz en un casete digital y lo reproduce en camara lenta.", correcta: false },
            { texto: "Llama por telefono a un operador humano sin avisar.", correcta: false }
        ]
    },
    {
        pregunta: "¿Que aclaracion importante se hace sobre la mente de la IA?",
        opciones: [
            { texto: "No tienen conciencia, emociones ni sentimientos propios.", correcta: true },
            { texto: "Tienen sentimientos pero solo los muestran por la noche.", correcta: false },
            { texto: "Se ponen tristes si no las usas durante el fin de semana.", correcta: false }
        ]
    },
    {
        pregunta: "¿Que es un 'prompt' o instruccion?",
        opciones: [
            { texto: "La orden o texto de entrada que el usuario le da a la IA.", correcta: true },
            { texto: "El cable de alimentacion de la computadora.", correcta: false },
            { texto: "Un saludo secreto en codigo entre programadores.", correcta: false }
        ]
    },
    {
        pregunta: "¿Por que es necesario revisar la informacion que genera la IA?",
        opciones: [
            { texto: "Porque puede cometer errores o inventar datos falsos.", correcta: true },
            { texto: "Porque las respuestas se borran pasados dos minutos.", correcta: false },
            { texto: "Porque si no las revisas, la pantalla cambia de color.", correcta: false }
        ]
    },
    {
        pregunta: "¿Que ocurre si le das la misma instruccion dos veces a una IA generativa?",
        opciones: [
            { texto: "Puede producir respuestas o resultados diferentes cada vez.", correcta: true },
            { texto: "Siempre entregara exactamente las mismas palabras sin cambiar nada.", correcta: false },
            { texto: "La computadora emite un pitido de advertencia.", correcta: false }
        ]
    },
    {
        pregunta: "En la educacion, ¿para que se suele usar la IA generativa?",
        opciones: [
            { texto: "Para explicar temas complejos y crear ejercicios de practica.", correcta: true },
            { texto: "Para reemplazar a las escuelas de forma definitiva.", correcta: false },
            { texto: "Para borrar los deberes de la carpeta de los alumnos.", correcta: false }
        ]
    },
    {
        pregunta: "En la programacion, ¿como ayuda la IA generativa?",
        opciones: [
            { texto: "Ayuda a escribir, revisar y corregir codigo informatico.", correcta: true },
            { texto: "Limpia el teclado con aire comprimido automatico.", correcta: false },
            { texto: "Instala los cables de red sin ayuda del usuario.", correcta: false }
        ]
    },
    {
        pregunta: "¿Que precaucion de seguridad se debe tener con la IA?",
        opciones: [
            { texto: "No compartir datos personales ni informacion confidencial.", correcta: true },
            { texto: "Usar gafas oscuras al mirar la pantalla.", correcta: false },
            { texto: "Desconectar el mouse antes de hacer una pregunta.", correcta: false }
        ]
    },
    {
        pregunta: "¿Que curiosidad tienen los asistentes respecto al habla humana?",
        opciones: [
            { texto: "Pueden reconocer diferentes acentos y formas de hablar.", correcta: true },
            { texto: "Pueden saber que almorzaste escuchando tu voz.", correcta: false },
            { texto: "Solo entienden si hablas gritando muy fuerte.", correcta: false }
        ]
    },
    {
        pregunta: "¿Que sucede con las imagenes creadas por IA generativa?",
        opciones: [
            { texto: "Puede crear imagenes de lugares o personas que nunca existieron.", correcta: true },
            { texto: "Solo puede mostrar fotos tomadas hace mas de cien años.", correcta: false },
            { texto: "Todas las imagenes salen borrosas por defecto.", correcta: false }
        ]
    },
    {
        pregunta: "¿Como influye el detalle del prompt en la respuesta de la IA?",
        opciones: [
            { texto: "Cuanto mas clara y detallada la instruccion, mejor la respuesta.", correcta: true },
            { texto: "Cuanto mas larga la orden, peor sera el resultado.", correcta: false },
            { texto: "El detalle de la orden no cambia en absoluto el resultado.", correcta: false }
        ]
    },
    {
        pregunta: "¿Que elemento humano no debe reemplazar la inteligencia artificial?",
        opciones: [
            { texto: "El pensamiento critico y la toma de decisiones.", correcta: true },
            { texto: "La capacidad de hacer clic con el mouse.", correcta: false },
            { texto: "El encendido del boton de la computadora.", correcta: false }
        ]
    },
    {
        pregunta: "Ademas de texto, ¿que otros formatos procesa la IA generativa?",
        opciones: [
            { texto: "Imagenes, audio, video y codigo informatico.", correcta: true },
            { texto: "Unicamente tablas numericas en formato CSV.", correcta: false },
            { texto: "Paginas impresas en papel de diario antiguo.", correcta: false }
        ]
    },
    {
        pregunta: "¿Como aprende una IA generativa a responder preguntas?",
        opciones: [
            { texto: "Se entrena analizando patrones en grandes cantidades de datos.", correcta: true },
            { texto: "Lee un libro fisico cada noche mientras la computadora duerme.", correcta: false },
            { texto: "Copia las respuestas de otros usuarios en tiempo real.", correcta: false }
        ]
    },
    {
        pregunta: "¿En que lugares se utilizan actualmente los asistentes de IA?",
        opciones: [
            { texto: "En celulares, computadoras, hogares, escuelas y empresas.", correcta: true },
            { texto: "Unicamente en la estacion espacial internacional.", correcta: false },
            { texto: "Solo en servidores ubicados bajo el agua.", correcta: false }
        ]
    },
    {
        pregunta: "¿Cual de las siguientes opciones describe el rol del usuario?",
        opciones: [
            { texto: "Guiar a la IA con buenos prompts y verificar los datos.", correcta: true },
            { texto: "Dejar que la IA tome todas las decisiones sin supervisar.", correcta: false },
            { texto: "Obedecer todo lo que la computadora le ordene hacer.", correcta: false }
        ]
    },
    {
        pregunta: "¿Cual es la conclusion sobre el uso de estas herramientas?",
        opciones: [
            { texto: "Son herramientas muy utiles si se usan de forma responsable.", correcta: true },
            { texto: "Son peligrosas y nunca deberian encenderse.", correcta: false },
            { texto: "Son juegos sin ninguna aplicacion en la vida real.", correcta: false }
        ]
    }
];

/* ==========================================================================
   VARIABLES DE ESTADO Y ELEMENTOS DEL DOM
   ========================================================================== */
let preguntasPartida = [];
let indicePreguntaActual = 0;
let puntajeActual = 10; // El puntaje arranca fijado en 10/10

const pantallaInicio = document.getElementById('pantalla-inicio');
const pantallaJuego = document.getElementById('pantalla-juego');
const pantallaFinal = document.getElementById('pantalla-final');

const btnInicio = document.getElementById('btn-inicio');
const btnReiniciar = document.getElementById('btn-reiniciar');

const indicadorPuntaje = document.getElementById('indicador-puntaje');
const textoPregunta = document.getElementById('texto-pregunta');
const contenedorOpciones = document.getElementById('contenedor-opciones');

const cajaResultado = document.getElementById('caja-resultado');
const mensajeResultado = document.getElementById('mensaje-resultado');
const puntajeFinalTexto = document.getElementById('puntaje-final');

/* Eventos de botones */
btnInicio.addEventListener('click', iniciarJuego);
btnReiniciar.addEventListener('click', iniciarJuego);

/* ==========================================================================
   LÓGICA DEL JUEGO
   ========================================================================== */

function iniciarJuego() {
    puntajeActual = 10;
    indicePreguntaActual = 0;
    indicadorPuntaje.textContent = `${puntajeActual}/10`;

    // Selecciona 5 preguntas al azar de las 20 disponibles
    preguntasPartida = seleccionarPreguntasAleatorias(bancoPreguntas, 5);

    // Cambio de pantalla
    pantallaInicio.classList.add('oculta');
    pantallaFinal.classList.add('oculta');
    pantallaJuego.classList.remove('oculta');

    cargarPregunta();
}

function cargarPregunta() {
    const datosPregunta = preguntasPartida[indicePreguntaActual];
    textoPregunta.textContent = datosPregunta.pregunta;
    contenedorOpciones.innerHTML = '';

    // Mezcla las 3 opciones para que la correcta cambie de posicion
    const opcionesMezcladas = mezclarArreglo([...datosPregunta.opciones]);

    opcionesMezcladas.forEach(opcion => {
        const boton = document.createElement('button');
        boton.classList.add('boton-opcion');
        boton.textContent = opcion.texto;
        boton.addEventListener('click', () => procesarRespuesta(opcion.correcta));
        contenedorOpciones.appendChild(boton);
    });
}

function procesarRespuesta(esCorrecta) {
    if (!esCorrecta) {
        puntajeActual -= 2; // Resta 2 puntos por cada respuesta incorrecta
        if (puntajeActual < 0) puntajeActual = 0;
        indicadorPuntaje.textContent = `${puntajeActual}/10`;
    }

    indicePreguntaActual++;

    if (indicePreguntaActual < 5) {
        cargarPregunta();
    } else {
        mostrarPantallaFinal();
    }
}

function mostrarPantallaFinal() {
    pantallaJuego.classList.add('oculta');
    pantallaFinal.classList.remove('oculta');

    puntajeFinalTexto.textContent = puntajeActual;
    cajaResultado.className = 'contenido-final';

    /* 
       Evaluacion de puntaje estricta según el documento de enfoque:
       - Puntaje <= 6/10: Pantalla roja y mensaje "--NO ESTAS ECHO PARA ESTA CARRERA—"
       - Puntaje > 6 y <= 8/10: Pantalla amarilla y mensaje "—ESTA CARRERA ESTA ECHA PARA VOS—"
       - Puntaje > 8 y <= 10/10: Pantalla verde y mensaje "—ERES MUCHO PARA ESTA CARRERA—"
    */
    if (puntajeActual <= 6) {
        cajaResultado.classList.add('estado-rojo');
        mensajeResultado.textContent = "--NO ESTAS ECHO PARA ESTA CARRERA—";
    } else if (puntajeActual <= 8) {
        cajaResultado.classList.add('estado-amarillo');
        mensajeResultado.textContent = "—ESTA CARRERA ESTA ECHA PARA VOS—";
    } else {
        cajaResultado.classList.add('estado-verde');
        mensajeResultado.textContent = "—ERES MUCHO PARA ESTA CARRERA—";
    }
}

/* ==========================================================================
   FUNCIONES DE ALEATORIEDAD
   ========================================================================== */

function seleccionarPreguntasAleatorias(arreglo, cantidad) {
    const copia = [...arreglo];
    const seleccionadas = [];
    for (let i = 0; i < cantidad; i++) {
        const indice = Math.floor(Math.random() * copia.length);
        seleccionadas.push(copia[indice]);
        copia.splice(indice, 1);
    }
    return seleccionadas;
}

function mezclarArreglo(arreglo) {
    for (let i = arreglo.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arreglo[i], arreglo[j]] = [arreglo[j], arreglo[i]];
    }
    return arreglo;
}