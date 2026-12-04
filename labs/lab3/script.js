// Lab 3 - Smart Parking Tec de Monterrey
// Simulación de sensores IoT que detectan si un cajón está ocupado o disponible.
// Todos los datos son simulados: no hay sensores físicos ni hardware conectado.

// Islas (filas) del estacionamiento. Cada isla tiene 2 columnas de cajones.
// x, y = dónde empieza la isla sobre la foto
// cantidad = cuántos cajones tiene cada columna
let islas = [
  { nombre: "A", x: 88,  y: 75, cantidad: 18 },
  { nombre: "B", x: 214, y: 75, cantidad: 17 },
  { nombre: "C", x: 340, y: 75, cantidad: 17 },
  { nombre: "D", x: 461, y: 75, cantidad: 16 },
  { nombre: "E", x: 590, y: 75, cantidad: 18 }
];

let anchoCajon = 41;
let altoCajon = 20;
let segundosEntreLecturas = 3;

// Aquí se guardan todos los cajones
let cajones = [];
let pausado = false;
let temporizador = null;


// ---------- Crear los cajones sobre la foto ----------

function crearCajones() {
  let zona = document.getElementById("zona-cajones");
  let numero = 1;

  for (let i = 0; i < islas.length; i++) {
    let isla = islas[i];
    let numeroEnIsla = 1;

    for (let columna = 0; columna < 2; columna++) {
      for (let fila = 0; fila < isla.cantidad; fila++) {

        let boton = document.createElement("button");
        boton.type = "button";
        boton.style.left = (isla.x + columna * anchoCajon) + "px";
        boton.style.top = (isla.y + fila * altoCajon) + "px";

        // El sensor de cada cajón empieza con un estado aleatorio
        let cajon = {
          id: numero,
          clave: isla.nombre + "-" + String(numeroEnIsla).padStart(2, "0"),
          isla: isla.nombre,
          ocupado: Math.random() < 0.5,
          elemento: boton
        };

        // Al hacer clic se cambia el estado
        boton.addEventListener("click", function () {
          cajon.ocupado = !cajon.ocupado;
          pintarCajon(cajon, true);
          agregarAlRegistro(cajon, "manual");
          actualizarDashboard();
        });

        zona.appendChild(boton);
        cajones.push(cajon);
        pintarCajon(cajon, false);
        numero++;
        numeroEnIsla++;
      }
    }
  }
}


// ---------- Pintar un cajón según su estado ----------

function pintarCajon(cajon, conAnimacion) {
  let estado = cajon.ocupado ? "Ocupado" : "Disponible";
  cajon.elemento.className = "cajon " + (cajon.ocupado ? "ocupado" : "disponible");
  cajon.elemento.title = "Cajón " + cajon.clave + ": " + estado;
  cajon.elemento.setAttribute("aria-label", "Cajón " + cajon.clave + ", " + estado.toLowerCase() + ". Clic para cambiar.");

  if (conAnimacion) {
    // se vuelve a poner la clase para que la animación corra otra vez
    void cajon.elemento.offsetWidth;
    cajon.elemento.classList.add("cambio");
  }
}


// ---------- Dashboard ----------

function actualizarDashboard() {
  let total = cajones.length;
  let ocupados = 0;

  for (let i = 0; i < cajones.length; i++) {
    if (cajones[i].ocupado) {
      ocupados++;
    }
  }

  let disponibles = total - ocupados;
  let porcentaje = (ocupados / total) * 100;

  document.getElementById("total").textContent = total;
  document.getElementById("ocupados").textContent = ocupados;
  document.getElementById("disponibles").textContent = disponibles;
  document.getElementById("porcentaje").textContent = porcentaje.toFixed(1) + "%";
  document.getElementById("barra-ocupacion").style.width = porcentaje + "%";

  actualizarFilas();
}

// Ocupación de cada isla (A, B, C, D, E)
function actualizarFilas() {
  let lista = document.getElementById("filas");
  let html = "";

  for (let i = 0; i < islas.length; i++) {
    let nombre = islas[i].nombre;
    let deLaIsla = cajones.filter(function (c) { return c.isla === nombre; });
    let ocupados = deLaIsla.filter(function (c) { return c.ocupado; }).length;
    let porcentaje = Math.round((ocupados / deLaIsla.length) * 100);

    html +=
      '<li>' +
        '<span class="filas__nombre">Fila ' + nombre + '</span>' +
        '<span class="filas__barra" aria-hidden="true"><span style="width:' + porcentaje + '%"></span></span>' +
        '<span class="filas__valor">' + ocupados + '/' + deLaIsla.length + '</span>' +
      '</li>';
  }

  lista.innerHTML = html;
}


// ---------- Registro de lecturas ----------

function horaActual() {
  return new Date().toLocaleTimeString("es-MX", { hour12: false });
}

function agregarAlRegistro(cajon, origen) {
  let lista = document.getElementById("registro");
  let item = document.createElement("li");
  let texto;

  if (origen === "manual") {
    texto = "Cajón " + cajon.clave + " marcado como " + (cajon.ocupado ? "ocupado" : "disponible");
  } else if (cajon.ocupado) {
    texto = "Sensor " + cajon.clave + " detectó un vehículo";
  } else {
    texto = "Sensor " + cajon.clave + ": el vehículo salió";
  }

  item.className = cajon.ocupado ? "entra" : "sale";
  item.innerHTML = "<span>" + texto + "</span><time>" + horaActual() + "</time>";
  lista.prepend(item);

  // solo se muestran las últimas 8 lecturas
  while (lista.children.length > 8) {
    lista.removeChild(lista.lastChild);
  }
}


// ---------- Simulación de sensores ----------

// Simula que los sensores detectan carros que entran o salen
function simularSensores() {
  // cada lectura cambian de 1 a 3 cajones al azar
  let cambios = Math.floor(Math.random() * 3) + 1;

  for (let i = 0; i < cambios; i++) {
    let r = Math.floor(Math.random() * cajones.length);
    cajones[r].ocupado = !cajones[r].ocupado;
    pintarCajon(cajones[r], true);
    agregarAlRegistro(cajones[r], "sensor");
  }

  actualizarDashboard();
  document.getElementById("ultima").textContent = horaActual();
}

// Lectura completa: todos los sensores mandan un estado nuevo al azar
function nuevaLecturaCompleta() {
  for (let i = 0; i < cajones.length; i++) {
    cajones[i].ocupado = Math.random() < 0.5;
    pintarCajon(cajones[i], false);
  }
  actualizarDashboard();
  document.getElementById("ultima").textContent = horaActual();

  let lista = document.getElementById("registro");
  let item = document.createElement("li");
  item.className = "sale";
  item.innerHTML = "<span>Lectura completa de los " + cajones.length + " sensores</span><time>" + horaActual() + "</time>";
  lista.prepend(item);
  while (lista.children.length > 8) lista.removeChild(lista.lastChild);
}

function iniciarSensores() {
  clearInterval(temporizador);
  temporizador = setInterval(simularSensores, segundosEntreLecturas * 1000);
}

function alternarPausa() {
  pausado = !pausado;
  let boton = document.getElementById("boton-pausa");
  let estado = document.getElementById("estado");

  boton.setAttribute("aria-pressed", String(pausado));
  if (pausado) {
    clearInterval(temporizador);
    boton.querySelector("span").textContent = "Reanudar sensores";
    boton.querySelector("svg").innerHTML = '<path d="M6.5 4.5v11l9-5.5z" fill="currentColor"/>';
    estado.classList.add("pausado");
    document.getElementById("estado-texto").textContent = "Sensores en pausa";
  } else {
    iniciarSensores();
    boton.querySelector("span").textContent = "Pausar sensores";
    boton.querySelector("svg").innerHTML = '<path d="M7 4.5v11M13 4.5v11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>';
    estado.classList.remove("pausado");
    document.getElementById("estado-texto").textContent = "Sensores en línea";
  }
}


// ---------- El mapa se ajusta al ancho de la pantalla ----------

function ajustarMapa() {
  let marco = document.getElementById("mapa-escala");
  let mapa = document.getElementById("mapa");
  let escala = Math.min(1, marco.clientWidth / 868);
  mapa.style.transform = "scale(" + escala + ")";
  marco.style.height = (714 * escala) + "px";
}


// ---------- Inicio ----------

crearCajones();
actualizarDashboard();
document.getElementById("ultima").textContent = horaActual();
ajustarMapa();
window.addEventListener("resize", ajustarMapa);

document.getElementById("boton-pausa").addEventListener("click", alternarPausa);
document.getElementById("boton-reiniciar").addEventListener("click", nuevaLecturaCompleta);

// Los sensores mandan datos cada 3 segundos
iniciarSensores();
