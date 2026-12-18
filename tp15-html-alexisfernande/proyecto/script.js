
let pregunta = 0;
let puntos = 0;

let preguntas = [
    {
        texto: "¿Qué componente procesa los gráficos de los videojuegos?",
        opciones: ["Procesador", "Tarjeta gráfica", "Memoria RAM"],
        correcta: 1
    },
    {
        texto: "¿Qué componente ejecuta las instrucciones de la computadora?",
        opciones: ["CPU", "Disco duro", "Gabinete"],
        correcta: 0
    },
    {
        texto: "¿Qué componente almacena datos temporalmente?",
        opciones: ["Fuente", "SSD", "Memoria RAM"],
        correcta: 2
    },
    {
        texto: "¿Qué componente proporciona energía a la PC?",
        opciones: ["Fuente de alimentación", "GPU", "Monitor"],
        correcta: 0
    },
    {
        texto: "¿Qué componente conecta todas las partes de la computadora?",
        opciones: ["Teclado", "Placa madre", "Mouse"],
        correcta: 1
    }
];

function mostrarPregunta() {

    let actual = preguntas[pregunta];

    document.getElementById("pregunta").textContent = actual.texto;

    document.getElementById("contador").textContent =
        "Pregunta " + (pregunta + 1) + " de " + preguntas.length;

    for (let i = 0; i < 3; i++) {
        document.getElementById("opcion" + i).textContent =
            actual.opciones[i];
    }

    document.getElementById("resultado").textContent = "";
}

function responder(opcion) {

    let actual = preguntas[pregunta];

    let botones = document.querySelectorAll("#opciones button");

    botones.forEach(boton => boton.disabled = true);

    if (opcion === actual.correcta) {
        puntos++;
        document.getElementById("resultado").textContent = "¡Correcto!";
    } else {
        document.getElementById("resultado").textContent =
            "Incorrecto. La respuesta correcta era: " +
            actual.opciones[actual.correcta];
    }

    setTimeout(function() {

        pregunta++;

        if (pregunta < preguntas.length) {
            mostrarPregunta();
            botones.forEach(boton => boton.disabled = false);
        } else {
            finalizarJuego();
        }

    }, 1500);
}

function finalizarJuego() {

    document.getElementById("pregunta").textContent = "¡Juego terminado!";

    document.getElementById("contador").textContent = "Resultado final";

    document.getElementById("opciones").style.display = "none";

    document.getElementById("resultado").textContent =
        "Obtuviste " + puntos + " de " + preguntas.length + " puntos.";

    document.getElementById("volver").style.display = "block";
}

function reiniciarJuego() {

    pregunta = 0;
    puntos = 0;

    document.getElementById("opciones").style.display = "block";

    document.getElementById("volver").style.display = "none";

    document.querySelectorAll("#opciones button").forEach(boton => {
        boton.disabled = false;
    });

    mostrarPregunta();
}

mostrarPregunta();
