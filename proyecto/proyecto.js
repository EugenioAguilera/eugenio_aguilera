// Página del proyecto Hortensín
// - Dibuja a Hortensín (el mismo dibujo que usa la interfaz, en public/js/girasolin.js)
// - Simulador de la barra de humedad
// - Lista de diapositivas de la presentación

(() => {
  const UMBRAL_AVISO = 35;
  const UMBRAL_CRITICO = 20;

  const animoDe = (h) => (h < UMBRAL_CRITICO ? 'critico' : h < UMBRAL_AVISO ? 'sed' : 'feliz');

  // Hortensia con carita: cambia de color y de cara según el ánimo
  function plantaSVG(animo) {
    const a = animo || 'feliz';
    const c = {
      feliz: { base: '#a9c0f7', petalos: ['#6f8fe8', '#8ea8f3', '#a99cf0'], centro: '#f3f6ff', giro: 0, baja: 0 },
      sed: { base: '#c3cff0', petalos: ['#9fb0e2', '#b2c0ea', '#bcb3e6'], centro: '#f7f8fd', giro: -7, baja: 2 },
      critico: { base: '#cfc8d2', petalos: ['#b3a9b9', '#bfae9f', '#a99f8f'], centro: '#efebe6', giro: -16, baja: 8 },
    }[a];

    const florecita = (x, y, s, i) => {
      const color = c.petalos[i % c.petalos.length];
      const d = s * 0.62;
      return `<g fill="${color}">
        <circle cx="${x - d}" cy="${y}" r="${s * 0.6}"/><circle cx="${x + d}" cy="${y}" r="${s * 0.6}"/>
        <circle cx="${x}" cy="${y - d}" r="${s * 0.6}"/><circle cx="${x}" cy="${y + d}" r="${s * 0.6}"/>
      </g><circle cx="${x}" cy="${y}" r="${s * 0.22}" fill="${c.centro}"/>`;
    };
    const anillo = (radio, cuantas, tam, desfase, inicio) =>
      Array.from({ length: cuantas }, (_, i) => {
        const ang = desfase + (i * 2 * Math.PI) / cuantas;
        return florecita(100 + radio * Math.cos(ang), 88 + radio * Math.sin(ang), tam, i + inicio);
      }).join('');
    const flores = anillo(49, 15, 9.5, 0, 0) + anillo(34, 11, 8.5, 0.26, 1);

    const ojos = {
      feliz: `<circle cx="86" cy="84" fill="#fff" r="7"/><circle cx="88" cy="82" fill="#1b2a6b" r="4"/><circle cx="89" cy="80" fill="#fff" r="1.5"/>
              <circle cx="114" cy="84" fill="#fff" r="7"/><circle cx="116" cy="82" fill="#1b2a6b" r="4"/><circle cx="117" cy="80" fill="#fff" r="1.5"/>`,
      sed: `<circle cx="86" cy="85" fill="#fff" r="6.5"/><circle cx="87" cy="87" fill="#1b2a6b" r="3.5"/><path d="M78 81 Q86 78 94 81" stroke="#5b6aa6" stroke-width="4" fill="none"/>
            <circle cx="114" cy="85" fill="#fff" r="6.5"/><circle cx="115" cy="87" fill="#1b2a6b" r="3.5"/><path d="M106 81 Q114 78 122 81" stroke="#5b6aa6" stroke-width="4" fill="none"/>`,
      critico: `<path d="M79 85 Q86 91 93 85" stroke="#4b4250" stroke-width="3.5" fill="none" stroke-linecap="round"/>
                <path d="M107 85 Q114 91 121 85" stroke="#4b4250" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    }[a];
    const boca = {
      feliz: '<path d="M 89 99 Q 100 111 111 99" fill="none" stroke="#1b2a6b" stroke-linecap="round" stroke-width="4"/>',
      sed: '<path d="M 91 103 Q 95.5 99 100 103 Q 104.5 107 109 103" fill="none" stroke="#1b2a6b" stroke-linecap="round" stroke-width="3.5"/>',
      critico: '<path d="M 90 108 Q 100 97 110 108" fill="none" stroke="#4b4250" stroke-linecap="round" stroke-width="4"/>',
    }[a];
    const mejillas =
      a === 'critico'
        ? ''
        : `<ellipse cx="78" cy="97" fill="#ff9bb3" opacity="${a === 'feliz' ? 0.85 : 0.4}" rx="6.5" ry="4"/>
           <ellipse cx="122" cy="97" fill="#ff9bb3" opacity="${a === 'feliz' ? 0.85 : 0.4}" rx="6.5" ry="4"/>`;
    const gota = a === 'sed' ? '<path d="M134 62 Q141 74 134 80 Q127 74 134 62 Z" fill="#7cc7f2" stroke="#fff" stroke-width="1.5"/>' : '';
    const hojas = a === 'critico' ? '#7a8f6a' : '#3f8f5a';

    return `<svg viewBox="0 0 200 200" role="img" aria-label="Hortensín ${a === 'feliz' ? 'feliz' : a === 'sed' ? 'con sed' : 'marchito'}">
      <path d="M100 150 L100 120" stroke="#5c7d4a" stroke-width="6" stroke-linecap="round"/>
      <g transform="translate(0 ${c.baja - 6}) rotate(${c.giro} 100 136)">
        <circle cx="100" cy="88" r="58" fill="${c.base}"/>
        ${flores}
        <circle cx="100" cy="92" r="27" fill="${c.base}"/>
        ${ojos}${mejillas}${boca}${gota}
      </g>
      <path d="M100 148 C 70 152 44 136 38 118 C 62 112 90 124 100 148 Z" fill="${hojas}"/>
      <path d="M100 148 C 130 152 156 136 162 118 C 138 112 110 124 100 148 Z" fill="${hojas}"/>
      <path d="M100 148 C 78 140 58 128 46 120 M100 148 C 122 140 142 128 154 120" stroke="#2f6e44" stroke-width="1.5" fill="none" opacity="0.6"/>
      <path d="M 64 144 L 71 190 Q 72 194 76 194 L 124 194 Q 128 194 129 190 L 136 144 Z" fill="#006c4a"/>
      <path d="M 100 162 Q 108 152 114 162 Q 108 168 100 162 Z" fill="#85f8c4"/>
    </svg>`;
  }

  // ---------- portada ----------
  const hero = document.getElementById('planta-hero');
  if (hero) hero.innerHTML = plantaSVG('feliz');

  // ---------- simulador de humedad ----------
  const ESTADOS = {
    feliz: {
      chip: 'Feliz',
      titulo: 'Solo registra la lectura',
      texto: 'La tierra tiene humedad suficiente. El ESP32 manda la lectura a la base de datos cada minuto y no hace nada más.',
    },
    sed: {
      chip: 'Con sed',
      titulo: 'Te escribe una carta',
      texto: 'Si junta 3 lecturas seguidas debajo de 35, todavía no riega: te manda una carta con los botones «Darle un trago» y «Recordarme después».',
    },
    critico: {
      chip: 'Crítico',
      titulo: 'Se riega solo',
      texto: 'La sequedad cruzó el límite crítico. El ESP32 riega por pulsos sin esperar a nadie y te deja la nota «Me serví un traguito».',
    },
  };

  const barra = document.getElementById('humedad');
  const salida = document.getElementById('valor-humedad');
  const planta = document.getElementById('planta-sim');
  const caja = document.getElementById('sim-estado');
  let animoActual = null;

  function actualizarSimulador() {
    const h = Number(barra.value);
    const animo = animoDe(h);
    salida.textContent = h;
    barra.style.setProperty('--avance', `${h}%`);
    barra.setAttribute('aria-valuetext', `${h} de 100, ${ESTADOS[animo].chip.toLowerCase()}`);
    if (animo !== animoActual) {
      animoActual = animo;
      planta.innerHTML = plantaSVG(animo);
      caja.dataset.animo = animo;
      document.getElementById('sim-chip').textContent = ESTADOS[animo].chip;
      document.getElementById('sim-titulo').textContent = ESTADOS[animo].titulo;
      document.getElementById('sim-texto').textContent = ESTADOS[animo].texto;
    }
  }
  if (barra) {
    barra.addEventListener('input', actualizarSimulador);
    actualizarSimulador();
  }

  // ---------- diapositivas ----------
  const TITULOS = [
    'Portada', 'Introducción', 'Problemática', 'Propuesta', 'Planeación', 'Hardware',
    'Conectividad', 'Dos niveles de decisión', 'Riego por pulsos', 'Buzón de cartas', 'Diagnósticos', 'Interfaz web',
    'Sincronización', 'Base de datos', 'Indicadores', 'Validación', 'Conclusión', 'Gracias',
  ];
  const lista = document.getElementById('diapositivas');
  if (lista) {
    lista.innerHTML = TITULOS.map((t, i) => {
      const n = String(i + 1).padStart(2, '0');
      return `<li><a href="docs/Hortensin_Presentacion_final.pdf#page=${i + 1}" target="_blank" rel="noopener">
        <img src="img/slides/slide-${n}.jpg" alt="Diapositiva ${i + 1}: ${t}" loading="lazy" width="1100" height="619">
        <span>${i + 1}. ${t}</span></a></li>`;
    }).join('');
  }
})();
