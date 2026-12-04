// =====================================================
//  Modo demo de Hortensín (para GitHub Pages)
//
//  En el proyecto real, estas pantallas hablan con la API de
//  Node.js + Express + MySQL, y el ESP32 manda una lectura por minuto.
//  GitHub Pages solo sirve archivos estáticos, así que este archivo
//  intercepta las llamadas a la API (fetch) y responde lo mismo que
//  respondería server.js, con datos simulados guardados en el navegador.
//
//  El código de las 5 pantallas (index, monitoreo, riego, historial,
//  cartas) y de js/girasolin.js es el mismo del proyecto; a cada pantalla
//  solo se le agregó la línea que carga este archivo.
// =====================================================

(() => {
  const CLAVE = 'hortensin-demo-v1';
  const U = { aviso: 35, critico: 20, lecturasParaAviso: 3, minutosRecordatorio: 60 };
  const SEG_LECTURA = 20; // demo acelerada: 1 lectura cada 20 s (el ESP32 real manda 1 por minuto)
  const MIN = 60000;
  const HORA = 60 * MIN;

  const RESULTADOS = {
    llego: '¡Ya me llegó!',
    seca: 'Oí la bomba pero mi tierra sigue seca, revisa el depósito',
    adelantado: 'Alguien se me adelantó',
  };
  const SIN_RESPUESTA = 'Cancelado: el ESP32 no respondió';

  const DATOS = [
    [
    "🌸",
    "Las hortensias cambian de color según la tierra: salen azules en suelo ácido y rosas en suelo alcalino."
    ],
    [
    "🦈",
    "Los tiburones existen desde antes que los árboles: llevan unos 450 millones de años en la Tierra y los árboles, unos 385."
    ],
    [
    "🌳",
    "Hay unos 3 billones de árboles en la Tierra, muchos más que estrellas en la Vía Láctea."
    ],
    [
    "💻",
    "El primer mensaje enviado por internet, en 1969, fue \"LO\": el sistema se cayó cuando iban a escribir \"LOGIN\"."
    ],
    [
    "🦎",
    "El ajolote puede regenerar patas, cola y hasta partes de su corazón y de su cerebro."
    ],
    [
    "🦦",
    "Las nutrias marinas se toman de las patas al dormir para que la corriente no las separe."
    ],
    [
    "🌙",
    "La Luna se aleja de la Tierra unos 3.8 cm cada año."
    ],
    [
    "🪐",
    "En Venus un día dura más que un año: tarda 243 días en girar sobre sí mismo y 225 en darle la vuelta al Sol."
    ],
    [
    "🍌",
    "Los plátanos son ligeramente radiactivos por el potasio que contienen."
    ],
    [
    "🍓",
    "Para la botánica, el plátano es una baya y la fresa no."
    ],
    [
    "🦒",
    "Las jirafas tienen 7 vértebras en el cuello, las mismas que tú."
    ],
    [
    "🔊",
    "El sonido viaja unas 4 veces más rápido en el agua que en el aire."
    ],
    [
    "⚡",
    "Un rayo calienta el aire a unos 30,000 °C, cinco veces más que la superficie del Sol."
    ],
    [
    "🌟",
    "Una cucharadita de una estrella de neutrones pesaría unos mil millones de toneladas."
    ],
    [
    "🌽",
    "El maíz se domesticó en México hace unos 9,000 años a partir de una planta silvestre llamada teocintle."
    ],
    [
    "🍫",
    "Los mexicas usaban granos de cacao como moneda."
    ],
    [
    "🧩",
    "Un cubo Rubik tiene más de 43 trillones de combinaciones posibles."
    ],
    [
    "🐦",
    "Los colibríes pueden volar hacia atrás."
    ],
    [
    "💓",
    "El corazón de un colibrí puede latir más de 1,000 veces por minuto."
    ],
    [
    "🍃",
    "Las hojas tienen miles de poros diminutos llamados estomas, por donde la planta respira y suelta agua."
    ],
    [
    "🌻",
    "Los girasoles jóvenes siguen al Sol durante el día y en la noche regresan a mirar al este."
    ],
    [
    "🐝",
    "Las abejas se comunican bailando: el baile indica la dirección y la distancia de las flores."
    ],
    [
    "🧠",
    "Tu cerebro pesa cerca del 2 % de tu cuerpo, pero usa alrededor del 20 % de tu energía."
    ],
    [
    "🐨",
    "Los koalas duermen hasta 20 horas al día."
    ],
    [
    "💧",
    "Parte del agua que tomas es más antigua que el Sol."
    ],
    [
    "🌵",
    "Algunos cactus, como el saguaro, pueden vivir más de 150 años."
    ],
    [
    "💎",
    "En Júpiter y Saturno podrían llover diamantes."
    ],
    [
    "🛁",
    "Saturno es tan poco denso que flotaría en una bañera gigante."
    ],
    [
    "☁️",
    "Una nube esponjosa normal puede pesar unas 500 toneladas."
    ],
    [
    "🐙",
    "Los pulpos tienen tres corazones y sangre azul."
    ],
    [
    "⭐",
    "Las estrellas de mar no tienen cerebro."
    ],
    [
    "🐴",
    "En los caballitos de mar, el que se embaraza es el macho."
    ],
    [
    "🦋",
    "Las mariposas monarca vuelan unos 4,000 km desde Canadá hasta Michoacán para pasar el invierno."
    ],
    [
    "🏵️",
    "El cempasúchil es originario de México y ya se usaba antes de la llegada de los españoles."
    ],
    [
    "📶",
    "El ESP32 tiene Wi-Fi y Bluetooth en un chip más pequeño que una uña."
    ],
    [
    "🖥️",
    "ENIAC, una de las primeras computadoras, pesaba unas 27 toneladas."
    ],
    [
    "🐛",
    "En 1947 encontraron una polilla atorada en una computadora y la anotaron como el primer \"bug\" real."
    ],
    [
    "🤖",
    "La palabra \"robot\" viene del checo \"robota\", que significa trabajo forzado."
    ],
    [
    "📡",
    "\"Wi-Fi\" no significa nada: el nombre lo inventó una agencia de publicidad."
    ],
    [
    "🐱",
    "Los gatos no pueden saborear lo dulce."
    ],
    [
    "🐬",
    "Los delfines duermen con la mitad del cerebro a la vez; la otra mitad se queda alerta."
    ],
    [
    "🌲",
    "Los árboles de un bosque se pasan nutrientes por medio de hongos que conectan sus raíces."
    ],
    [
    "🥑",
    "La palabra \"aguacate\" viene del náhuatl \"ahuacatl\"."
    ],
    [
    "🍅",
    "Cuando el tomate llegó a Europa, mucha gente creía que era venenoso."
    ],
    [
    "🐜",
    "Algunas hormigas pueden cargar hasta 50 veces su propio peso."
    ],
    [
    "🦩",
    "Los flamencos son rosas por los pigmentos de los camarones y algas que comen."
    ],
    [
    "🌴",
    "En Israel germinó una palmera a partir de una semilla de unos 2,000 años."
    ],
    [
    "🍂",
    "En otoño las hojas no se pintan: dejan de producir clorofila y se ven colores que ya tenían escondidos."
    ],
    [
    "🌊",
    "La planta más grande del mundo es una pradera marina en Australia de unos 180 km de largo."
    ],
    [
    "🍄",
    "El ser vivo más grande conocido es un hongo en Oregón que ocupa casi 10 km² bajo tierra."
    ]
    ];

  const r1 = (n) => Math.round(n * 10) / 10;
  const iso = (t) => (t === null || t === undefined ? null : new Date(t).toISOString());
  const azar = (a, b) => a + Math.random() * (b - a);

  function animoDe(h) {
    if (h === null || h === undefined) return null;
    if (h < U.critico) return 'critico';
    if (h < U.aviso) return 'sed';
    return 'feliz';
  }

  // Temperatura y humedad del aire (DHT11): suben y bajan con la hora del día
  function clima(t) {
    const d = new Date(t);
    const h = d.getHours() + d.getMinutes() / 60;
    const ciclo = Math.sin(((h - 9) / 24) * 2 * Math.PI);
    return {
      temp: r1(22 + 3.2 * ciclo + azar(-0.2, 0.2)),
      aire: r1(55 - 9 * ciclo + azar(-0.7, 0.7)),
    };
  }

  // ---------- estado guardado en el navegador ----------

  let s = null;

  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(s));
    } catch {
      /* sin almacenamiento: la demo vive solo en esta pestaña */
    }
  }

  function cargar() {
    try {
      const txt = localStorage.getItem(CLAVE);
      if (txt) return JSON.parse(txt);
    } catch {
      /* nada */
    }
    return null;
  }

  // ---------- historia inicial: 7 días de una hortensia real ----------
  // Cada tramo: la tierra se va secando en línea recta hasta el siguiente evento.

  function sembrar() {
    const ahora = Date.now();
    const st = {
      v: 1,
      seq: { lectura: 0, carta: 0, riego: 0 },
      lecturas: [], // [id, t, suelo, temp, aire]
      cartas: [], // { id, lectura_id, dato_id, tipo, mensaje, t, leida }
      riegos: [], // { id, carta_id, inicio, fin, origen, antes, despues, resultado, estado, creado, enCurso }
      suelo: 27.4,
      sinAgua: false,
      ultima: ahora,
    };

    // Eventos (horas atrás). 'manual' = alguien regó con la mano, sin pasar por el sistema.
    const eventos = [
      { h: 150, tipo: 'carta', antes: 31.4, despues: 71.2, res: 'llego', dur: 34 },
      { h: 118, tipo: 'automatico', antes: 19.6, despues: 69.8, res: 'llego', dur: 31 },
      { h: 88, tipo: 'carta', antes: 32.2, despues: 72.5, res: 'llego', dur: 29 },
      { h: 61, tipo: 'carta', antes: 30.1, despues: 31.3, res: 'seca', dur: 38 },
      { h: 59.5, tipo: 'carta', antes: 31.0, despues: 73.4, res: 'llego', dur: 33 },
      { h: 33, tipo: 'manual', antes: 33.5, despues: 70.5 },
      { h: 32.6, tipo: 'carta', antes: 70.3, despues: 70.3, res: 'adelantado', dur: 4 },
    ];

    // Puntos de la curva de humedad
    const puntos = [{ t: ahora - 168 * HORA, v: 58 }];
    for (const e of eventos) {
      const t = ahora - e.h * HORA;
      puntos.push({ t: t - 1, v: e.antes });
      puntos.push({ t, v: e.despues });
    }
    puntos.push({ t: ahora, v: st.suelo });

    const sueloEn = (t) => {
      for (let i = 1; i < puntos.length; i++) {
        if (t <= puntos[i].t) {
          const a = puntos[i - 1];
          const b = puntos[i];
          const f = (t - a.t) / Math.max(1, b.t - a.t);
          return a.v + (b.v - a.v) * f;
        }
      }
      return st.suelo;
    };

    // Lecturas: cada 10 min para lo viejo, cada minuto en las últimas 24 h
    const inicio = ahora - 168 * HORA;
    const lecturas = [];
    for (let t = inicio; t <= ahora; ) {
      const c = clima(t);
      const ruido = t === ahora ? 0 : azar(-0.25, 0.25);
      lecturas.push([++st.seq.lectura, t, r1(sueloEn(t) + ruido), c.temp, c.aire]);
      t += ahora - t > 24 * HORA ? 10 * MIN : MIN;
      if (t > ahora && lecturas[lecturas.length - 1][1] < ahora) t = ahora;
    }
    st.lecturas = lecturas;

    const lecturaEn = (t) => {
      let mejor = lecturas[0];
      for (const l of lecturas) {
        if (l[1] <= t) mejor = l;
        else break;
      }
      return mejor;
    };
    const datoAlAzar = () => 1 + Math.floor(Math.random() * DATOS.length);

    const nuevaCarta = (t, tipo, titulo, cuerpo, leida) => {
      const l = lecturaEn(t);
      const c = { id: ++st.seq.carta, lectura_id: l[0], dato_id: datoAlAzar(), tipo, mensaje: `${titulo}\n${cuerpo}`, t, leida: leida ? 1 : 0 };
      st.cartas.push(c);
      return c;
    };

    // Carta de aviso cuando la tierra cruza el umbral de aviso (3 lecturas después)
    const avisoEntre = (t0, t1) => {
      for (let t = t0 + 10 * MIN; t < t1; t += MIN) {
        if (sueloEn(t) < U.aviso) {
          const ta = t + 3 * MIN;
          if (ta >= t1) return null;
          const h = r1(sueloEn(ta));
          return { ta, h };
        }
      }
      return null;
    };

    let tPrevio = inicio;
    eventos.forEach((e, i) => {
      const t = ahora - e.h * HORA;
      let aviso = null;
      const cruce = avisoEntre(tPrevio, t - 1);
      if (cruce) {
        aviso = nuevaCarta(
          cruce.ta,
          'aviso',
          'Querido humano, ¿me das un traguito?',
          `Mi tierra está en ${cruce.h} de 100 y ya van ${U.lecturasParaAviso} lecturas seguidas debajo de ${U.aviso}. ` +
            'Todavía aguanto, pero un traguito de agua me caería muy bien. ¿Me echas la mano?',
          true
        );
      }
      if (e.tipo !== 'manual') {
        const r = {
          id: ++st.seq.riego,
          carta_id: e.tipo === 'carta' && aviso ? aviso.id : null,
          inicio: t - e.dur * 1000,
          fin: t,
          origen: e.tipo,
          antes: e.antes,
          despues: e.despues,
          resultado: RESULTADOS[e.res],
          estado: 'terminado',
        };
        st.riegos.push(r);
        if (e.tipo === 'automatico') {
          nuevaCarta(t + MIN, 'automatico', 'Me serví un traguito',
            `Mi tierra bajó a ${e.antes} de 100 (nivel crítico), así que me serví solito. Ahora estoy en ${e.despues}.`, true);
        } else {
          nuevaCarta(t + MIN, 'resultado', RESULTADOS[e.res], cuerpoResultado(e.res, e.antes, e.despues), true);
        }
      }
      // el pedido "adelantado" se ligó a la carta del tramo anterior
      if (e.tipo === 'carta' && e.res === 'adelantado' && i > 0) {
        const r = st.riegos[st.riegos.length - 1];
        const avisoPrevio = [...st.cartas].reverse().find((c) => c.tipo === 'aviso' && c.t < t);
        if (avisoPrevio) r.carta_id = avisoPrevio.id;
      }
      tPrevio = t + 1;
    });

    // Última carta: aviso de hoy, sin leer
    const cruce = avisoEntre(tPrevio, ahora);
    if (cruce) {
      nuevaCarta(
        cruce.ta,
        'aviso',
        'Querido humano, ¿me das un traguito?',
        `Mi tierra está en ${cruce.h} de 100 y ya van ${U.lecturasParaAviso} lecturas seguidas debajo de ${U.aviso}. ` +
          'Todavía aguanto, pero un traguito de agua me caería muy bien. ¿Me echas la mano?',
        false
      );
    }
    st.cartas.sort((a, b) => a.t - b.t || a.id - b.id);
    return st;
  }

  function cuerpoResultado(clave, antes, despues) {
    return {
      llego: `Pasé de ${antes} a ${despues} de humedad. ¡Gracias por el traguito! Ya me siento fresquecito.`,
      seca: `La bomba sonó, pero mi tierra solo pasó de ${antes} a ${despues}. Creo que el depósito está vacío o la manguera se salió. ¿Le echas un ojo?`,
      adelantado: `Cuando llegó tu pedido mi tierra ya estaba en ${antes} de 100, así que no hizo falta regar.`,
    }[clave];
  }

  // ---------- el "ESP32" simulado ----------

  function ultimaLectura() {
    return s.lecturas[s.lecturas.length - 1] || null;
  }

  function agregarLectura(t, suelo) {
    const c = clima(t);
    const l = [++s.seq.lectura, t, r1(suelo), c.temp, c.aire];
    s.lecturas.push(l);
    // se guardan 7 días como máximo
    const limite = t - 168 * HORA;
    while (s.lecturas.length && s.lecturas[0][1] < limite) s.lecturas.shift();
    return l;
  }

  function crearCarta(lectura, tipo, titulo, cuerpo, t) {
    const recientes = s.cartas.slice(-10).map((c) => c.dato_id);
    let dato = 1 + Math.floor(Math.random() * DATOS.length);
    for (let i = 0; i < 20 && recientes.includes(dato); i++) dato = 1 + Math.floor(Math.random() * DATOS.length);
    const c = { id: ++s.seq.carta, lectura_id: lectura[0], dato_id: dato, tipo, mensaje: `${titulo}\n${cuerpo}`, t, leida: 0 };
    s.cartas.push(c);
    return c;
  }

  // Igual que revisarAviso() de server.js
  function revisarAviso(t) {
    const n = U.lecturasParaAviso;
    const ult = s.lecturas.slice(-n);
    if (ult.length < n || !ult.every((l) => l[2] < U.aviso)) return;
    const riegoCerca = s.riegos.some(
      (r) => r.estado === 'pendiente' || r.estado === 'en_curso' || (r.fin && r.fin > t - 10 * MIN)
    );
    if (riegoCerca) return;
    const avisoReciente = s.cartas.some(
      (c) => c.tipo === 'aviso' && (!c.leida || c.t > t - U.minutosRecordatorio * MIN)
    );
    if (avisoReciente) return;
    const ultima = ult[ult.length - 1];
    crearCarta(
      ultima,
      'aviso',
      'Querido humano, ¿me das un traguito?',
      `Mi tierra está en ${ultima[2]} de 100 y ya van ${n} lecturas seguidas debajo de ${U.aviso}. ` +
        'Todavía aguanto, pero un traguito de agua me caería muy bien. ¿Me echas la mano?',
      t
    );
  }

  function riegoAutomatico(t) {
    const antes = r1(s.suelo);
    const despues = r1(s.sinAgua ? antes + 1.2 : Math.min(100, antes + 47 + azar(0, 6)));
    const clave = despues - antes >= 5 ? 'llego' : 'seca';
    s.riegos.push({
      id: ++s.seq.riego, carta_id: null, inicio: t - 30000, fin: t, origen: 'automatico',
      antes, despues, resultado: RESULTADOS[clave], estado: 'terminado',
    });
    s.suelo = despues;
    const l = agregarLectura(t + 1, despues);
    const cuerpo =
      clave === 'seca'
        ? `Mi tierra bajó a ${antes} de 100 (nivel crítico) y me serví solito, pero sigo en ${despues}. Revisa el depósito, porfa.`
        : `Mi tierra bajó a ${antes} de 100 (nivel crítico), así que me serví solito. Ahora estoy en ${despues}.`;
    crearCarta(l, 'automatico', 'Me serví un traguito', cuerpo, t + 1);
  }

  function terminarRiego(r, t) {
    const antes = r1(s.suelo);
    let clave;
    let despues;
    if (antes >= U.aviso) {
      clave = 'adelantado';
      despues = antes;
    } else if (s.sinAgua) {
      clave = 'seca';
      despues = r1(antes + 1.2);
    } else {
      clave = 'llego';
      despues = r1(Math.min(100, antes + 40 + azar(0, 6)));
    }
    Object.assign(r, { fin: t, antes, despues, resultado: RESULTADOS[clave], estado: 'terminado' });
    s.suelo = despues;
    const l = agregarLectura(t, despues);
    s.ultima = t;
    crearCarta(l, 'resultado', RESULTADOS[clave], cuerpoResultado(clave, antes, despues), t);
  }

  // Avanza la simulación hasta "ahora" (se llama en cada petición)
  function avanzar() {
    const t = Date.now();
    for (const r of s.riegos) {
      if (r.estado === 'pendiente' && t - r.creado >= 2500) {
        r.estado = 'en_curso';
        r.inicio = t;
        r.enCurso = t;
      }
      if (r.estado === 'en_curso' && t - r.enCurso >= 7000) terminarRiego(r, t);
    }
    const regando = s.riegos.some((r) => r.estado === 'en_curso' || r.estado === 'pendiente');
    if (regando) return;
    while (t - s.ultima >= SEG_LECTURA * 1000) {
      s.ultima += SEG_LECTURA * 1000;
      s.suelo = Math.max(0, s.suelo - azar(0.25, 0.45));
      agregarLectura(s.ultima, s.suelo);
      if (s.suelo < U.critico) riegoAutomatico(s.ultima);
      else revisarAviso(s.ultima);
    }
  }

  // ---------- respuestas con la misma forma que server.js ----------

  const lecturaJSON = (l) => ({
    id: l[0],
    fecha_hora: iso(l[1]),
    temperatura_c: l[3],
    humedad_aire_pct: l[4],
    humedad_suelo_indice: l[2],
  });

  const riegoJSON = (r) => ({
    id: r.id,
    maceta_id: 1,
    carta_id: r.carta_id,
    inicio: iso(r.inicio),
    fin: iso(r.fin),
    origen: r.origen,
    humedad_antes: r.antes ?? null,
    humedad_despues: r.despues ?? null,
    resultado: r.resultado ?? null,
    estado: r.estado,
  });

  const lecturaPorId = (id) => s.lecturas.find((l) => l[0] === id) || ultimaLectura();

  function cartaJSON(c) {
    const l = lecturaPorId(c.lectura_id);
    const d = DATOS[(c.dato_id || 1) - 1] || [null, null];
    return {
      id: c.id,
      tipo: c.tipo,
      mensaje: c.mensaje,
      fecha_hora: iso(c.t),
      leida: c.leida ? 1 : 0,
      lectura_id: c.lectura_id,
      humedad_suelo_indice: l ? l[2] : null,
      temperatura_c: l ? l[3] : null,
      humedad_aire_pct: l ? l[4] : null,
      dato_emoji: d[0],
      dato_texto: d[1],
      atendida: s.riegos.some((r) => r.carta_id === c.id) ? 1 : 0,
    };
  }

  const cartasDesc = () => [...s.cartas].sort((a, b) => b.t - a.t || b.id - a.id);
  const riegoActivo = () =>
    [...s.riegos].reverse().find((r) => r.estado === 'pendiente' || r.estado === 'en_curso') || null;

  function estado() {
    const l = ultimaLectura();
    const segundos = l ? Math.max(0, Math.floor((Date.now() - l[1]) / 1000)) : null;
    const ultima = cartasDesc()[0];
    const activo = riegoActivo();
    return {
      lectura: l ? { ...lecturaJSON(l), segundos } : null,
      animo: l ? animoDe(l[2]) : null,
      conectado: !!l && segundos < 3 * 60,
      umbrales: U,
      ultimaCarta: ultima ? cartaJSON(ultima) : null,
      cartasSinLeer: s.cartas.filter((c) => !c.leida).length,
      riegoActivo: activo ? riegoJSON(activo) : null,
    };
  }

  function lecturasAgrupadas(q) {
    const opciones = { 1: 1, 6: 5, 24: 15, 168: 60 };
    const horas = opciones[q.get('horas')] ? Number(q.get('horas')) : 24;
    const mpp = opciones[horas];
    const desde = Date.now() - horas * HORA;
    const grupos = new Map();
    const rango = s.lecturas.filter((l) => l[1] >= desde);
    for (const l of rango) {
      const k = Math.floor(l[1] / (mpp * MIN));
      if (!grupos.has(k)) grupos.set(k, []);
      grupos.get(k).push(l);
    }
    const prom = (arr, i) => r1(arr.reduce((a, l) => a + l[i], 0) / arr.length);
    const puntos = [...grupos.values()].map((g) => ({
      momento: iso(g[0][1]),
      suelo: prom(g, 2),
      temp: prom(g, 3),
      aire: prom(g, 4),
    }));
    const col = (i) => rango.map((l) => l[i]);
    const min = (a) => (a.length ? Math.min(...a) : null);
    const max = (a) => (a.length ? Math.max(...a) : null);
    return {
      horas,
      minutosPorPunto: mpp,
      puntos,
      resumen: {
        lecturas: rango.length,
        suelo_min: min(col(2)), suelo_max: max(col(2)),
        temp_min: min(col(3)), temp_max: max(col(3)),
        aire_min: min(col(4)), aire_max: max(col(4)),
      },
      umbrales: U,
    };
  }

  function solicitarRiego(cuerpo) {
    const activo = riegoActivo();
    if (activo) return { riego: riegoJSON(activo), yaExistia: true };
    const t = Date.now();
    let cartaId = Number(cuerpo.carta_id) || null;
    if (!cartaId) {
      const c = cartasDesc().find(
        (c) => c.tipo === 'aviso' && c.t > t - 24 * HORA && !s.riegos.some((r) => r.carta_id === c.id)
      );
      cartaId = c ? c.id : null;
    }
    const carta = s.cartas.find((c) => c.id === cartaId);
    if (carta) carta.leida = 1;
    const r = { id: ++s.seq.riego, carta_id: cartaId, inicio: t, fin: null, origen: 'carta', estado: 'pendiente', creado: t };
    s.riegos.push(r);
    return { riego: riegoJSON(r), yaExistia: false };
  }

  function historialRiegos() {
    const terminados = s.riegos.filter((r) => r.estado === 'terminado').sort((a, b) => b.inicio - a.inicio || b.id - a.id);
    const validos = terminados.filter((r) => r.resultado !== SIN_RESPUESTA);
    return {
      riegos: terminados.map((r) => ({
        id: r.id, carta_id: r.carta_id, inicio: iso(r.inicio), fin: iso(r.fin), origen: r.origen,
        humedad_antes: r.antes, humedad_despues: r.despues, resultado: r.resultado,
        duracion_s: r.fin ? Math.round((r.fin - r.inicio) / 1000) : null,
      })),
      resumen: {
        total: validos.length,
        por_carta: validos.filter((r) => r.origen === 'carta').length,
        automaticos: validos.filter((r) => r.origen === 'automatico').length,
        exitosos: validos.filter((r) => r.resultado === RESULTADOS.llego).length,
      },
    };
  }

  function responder(metodo, ruta, q, cuerpo) {
    if (metodo === 'GET' && ruta === '/estado') return estado();
    if (metodo === 'GET' && ruta === '/lecturas') return lecturasAgrupadas(q);
    if (metodo === 'GET' && ruta === '/lecturas/recientes') {
      const n = Math.min(Math.max(Number(q.get('n')) || 10, 1), 100);
      return s.lecturas.slice(-n).reverse().map((l) => ({ ...lecturaJSON(l), animo: animoDe(l[2]) }));
    }
    if (metodo === 'GET' && ruta === '/cartas') {
      const tipos = ['aviso', 'automatico', 'resultado'];
      const tipo = tipos.includes(q.get('tipo')) ? q.get('tipo') : null;
      const lista = cartasDesc().filter((c) => !tipo || c.tipo === tipo).slice(0, 100);
      const conteo = tipos
        .map((t) => ({ tipo: t, n: s.cartas.filter((c) => c.tipo === t).length, sin_leer: s.cartas.filter((c) => c.tipo === t && !c.leida).length }))
        .filter((x) => x.n > 0);
      return { cartas: lista.map(cartaJSON), conteo, umbrales: U };
    }
    let m = ruta.match(/^\/cartas\/(\d+)\/leida$/);
    if (metodo === 'PATCH' && m) {
      const c = s.cartas.find((c) => c.id === Number(m[1]));
      if (c) c.leida = 1;
      return { ok: true };
    }
    if (metodo === 'POST' && ruta === '/cartas/leidas') {
      let marcadas = 0;
      s.cartas.forEach((c) => {
        if (!c.leida) {
          c.leida = 1;
          marcadas++;
        }
      });
      return { ok: true, marcadas };
    }
    if (metodo === 'POST' && ruta === '/riegos/solicitud') return solicitarRiego(cuerpo || {});
    if (metodo === 'GET' && ruta === '/riegos') return historialRiegos();
    if (metodo === 'GET' && ruta === '/riegos/ultimo') {
      const r = s.riegos.filter((r) => r.estado === 'terminado').sort((a, b) => b.fin - a.fin || b.id - a.id)[0];
      return r ? riegoJSON(r) : null;
    }
    m = ruta.match(/^\/riegos\/(\d+)$/);
    if (metodo === 'GET' && m) {
      const r = s.riegos.find((r) => r.id === Number(m[1]));
      return r ? riegoJSON(r) : { __status: 404, error: 'No existe ese riego' };
    }
    return undefined;
  }

  // ---------- arranque ----------

  function iniciarEstado() {
    s = cargar();
    // Si la demo no se abrió en un rato, se arma una historia nueva
    if (!s || s.v !== 1 || Date.now() - s.ultima > 20 * MIN) s = sembrar();
    avanzar();
    guardar();
  }

  iniciarEstado();

  const RUTAS_API = /^\/(estado|lecturas|cartas|riegos)(\/|\?|$)/;
  const fetchOriginal = window.fetch.bind(window);

  window.fetch = async (entrada, opciones = {}) => {
    const url = typeof entrada === 'string' ? entrada : entrada.url;
    if (typeof url !== 'string' || !RUTAS_API.test(url)) return fetchOriginal(entrada, opciones);
    const u = new URL(url, 'https://demo.local');
    const metodo = (opciones.method || 'GET').toUpperCase();
    let cuerpo = {};
    try {
      cuerpo = opciones.body ? JSON.parse(opciones.body) : {};
    } catch {
      cuerpo = {};
    }
    const fresco = cargar(); // otra pestaña pudo haber cambiado algo
    if (fresco && fresco.v === 1) s = fresco;
    avanzar();
    let datos = responder(metodo, u.pathname, u.searchParams, cuerpo);
    guardar();
    let status = 200;
    if (datos === undefined) {
      status = 404;
      datos = { error: 'Ruta no encontrada' };
    } else if (datos && datos.__status) {
      status = datos.__status;
      delete datos.__status;
    }
    await new Promise((r) => setTimeout(r, 120)); // como si fuera por la red
    return new Response(JSON.stringify(datos), { status, headers: { 'Content-Type': 'application/json' } });
  };

  // ---------- barra de la demo ----------

  function barra() {
    const css = document.createElement('style');
    css.textContent = `
      .demo-barra{position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;align-items:center;gap:.75rem;flex-wrap:wrap;
        padding:.55rem 1rem;background:#1b2550;color:#e7ebff;font:500 13px/1.3 'Plus Jakarta Sans',system-ui,sans-serif;
        box-shadow:0 -4px 18px rgba(18,26,51,.18)}
      @media (min-width:1024px){.demo-barra{left:18rem}}
      .demo-barra a,.demo-barra button{font:inherit;color:#fff;background:rgba(255,255,255,.12);border:0;border-radius:999px;
        padding:.35rem .8rem;cursor:pointer;text-decoration:none;white-space:nowrap}
      .demo-barra a:hover,.demo-barra button:hover{background:rgba(255,255,255,.22)}
      .demo-barra a:focus-visible,.demo-barra button:focus-visible,.demo-barra input:focus-visible{outline:2px solid #85f8c4;outline-offset:2px}
      .demo-barra .demo-texto{flex:1 1 16rem;min-width:0;color:#c9d2ff}
      .demo-barra .demo-texto strong{color:#fff}
      .demo-barra label{display:inline-flex;align-items:center;gap:.4rem;white-space:nowrap;cursor:pointer}
      body{padding-bottom:3.5rem}
      [data-toast]{bottom:4.5rem !important}`;
    document.head.appendChild(css);

    const b = document.createElement('div');
    b.className = 'demo-barra';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Modo demo');
    b.innerHTML = `
      <a href="../index.html" target="_top">← Volver al proyecto</a>
      <span class="demo-texto"><strong>Demo con datos simulados.</strong> Sin ESP32 ni MySQL: el navegador hace de API. Lecturas aceleradas, una cada 20 s.</span>
      <label><input type="checkbox" data-demo-sin-agua> Simular depósito vacío</label>
      <button type="button" data-demo-reiniciar>Reiniciar demo</button>`;
    document.body.appendChild(b);

    const casilla = b.querySelector('[data-demo-sin-agua]');
    casilla.checked = !!s.sinAgua;
    casilla.addEventListener('change', () => {
      s.sinAgua = casilla.checked;
      guardar();
    });
    b.querySelector('[data-demo-reiniciar]').addEventListener('click', () => {
      s = sembrar();
      guardar();
      location.reload();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', barra);
  else barra();
})();
