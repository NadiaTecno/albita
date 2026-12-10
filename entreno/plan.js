// Plan de entrenamiento de Albita · Javier Solanas · 28/9/2026
// Para actualizarlo cuando Javier mande un plan nuevo, se edita solo este archivo.
// series: una entrada por serie con su rango de repeticiones ("13-15"). ss: letra de superserie (los ejercicios seguidos con la misma letra van juntos).
// cuidado: aviso de Javier que sale destacado. calent: movilidad y activación (se marcan, no llevan peso).
const PLAN = {
  version: "28/9/2026",
  entrenador: "Javier",
  sesiones: [
    {
      id: "P1", nombre: "Pierna 1", dias: "Lunes", dow: [1], icono: "🦵",
      calent: [
        { n: "Movilidad lumbopélvica en decúbito supino", dosis: "2×10 por lado", nota: "Lento y suave. No buscamos estirar ni recorridos amplios, sino movilizar sin molestia.", video: "https://www.youtube.com/shorts/nmEhgRcQaAQ" },
        { n: "Puente de glúteo sin peso", dosis: "2×6", nota: "Buscando la conexión neuromuscular con el glúteo. Movimiento lento y controlado: paramos arriba sin sobrepasar la línea recta del cuerpo y apretamos el glúteo 4 segundos. Controlamos la bajada. Las rodillas forman 90º." }
      ],
      ej: [
        { id: "ext2-delante", n: "Extensiones a dos piernas (respaldo delante)", series: ["13-15", "12-15"] },
        { id: "hack-diagonal", n: "Hack en diagonal", series: ["10-12", "8-10", "12-15"] },
        { id: "ext1-detras", n: "Extensiones a una pierna (respaldo hacia detrás)", series: ["12-14", "10-12"], cuidado: "Si hay molestia en la cadera, ponemos el respaldo normal." },
        { id: "aductor", n: "Aductor (fuerza al cerrar)", series: ["15-17", "10-12", "12-14"], nota: "Haz un par de series de calentamiento antes." },
        { id: "femoral-sentada", n: "Curl femoral sentada", series: ["15-18", "12-15"], ss: "A" },
        { id: "rumano", n: "Peso muerto rumano (piernas semiflexionadas)", series: ["12", "12"], ss: "A", nota: "Siempre dejamos dos repeticiones en recámara: no buscamos carga, sino movilidad y conexión neural. La cadera va hacia detrás y bajamos poquito." },
        { id: "patada-gluteo", n: "Patada de glúteo unilateral (polea baja o máquina)", series: ["12-15", "12-15"] },
        { id: "talon-pie", n: "Elevaciones de talón de pie en máquina", series: ["11-13", "9-11", "6-8"], nota: "Rodillas extendidas, pausa abajo, recorrido amplio, sin correr." },
        { id: "soleo", n: "Sóleo sentado (máquina o prensa)", series: ["13-15", "11-13"], nota: "Rodillas flexionadas." }
      ]
    },
    {
      id: "EB", nombre: "Espalda + bíceps", dias: "Martes o miércoles", dow: [2, 3], icono: "💪",
      calent: [
        { n: "Retracciones escapulares estáticas horizontales (polea o goma)", dosis: "3×10-12" },
        { n: "Dislocaciones con goma", dosis: "3×12" },
        { n: "Gato–vaca", dosis: "3×8-10", nota: "Movimiento lento coordinado con la respiración. La columna se mueve de forma global. Error común: hacerlo rápido o mover solo cuello/lumbar.", video: "https://www.youtube.com/shorts/OdZae5HgTgs" }
      ],
      ej: [
        { id: "jalon-prono", n: "Jalón al pecho agarre prono", series: ["8-10", "6-8"], nota: "Agarre un poco más amplio que la anchura de hombros." },
        { id: "remo-gironda", n: "Remo bajo en polea Gironda (agarre prono y amplio)", series: ["6-8", "8-10"], nota: "Los codos no sobrepasan el cuerpo. No nos arqueamos." },
        { id: "jalon-supino", n: "Jalón al pecho agarre supino cerrado", series: ["8-10", "10-12"], nota: "Agarre más cerrado que la anchura de hombros; pueden venir bien los agarres ergonómicos de goma. Si te sientes incómoda con el agarre, hazlo neutro pero también más cerrado que los hombros." },
        { id: "curl-z", n: "Curl de bíceps con barra Z", series: ["8-10", "6-8", "10-12"] },
        { id: "remo-alto", n: "Remo alto en máquina con pecho apoyado", series: ["8-10", "6-8", "11-13"], nota: "Agarre amplio, codos a 90º, lo llevamos al pecho. Movimiento escapular, énfasis en la técnica: controla la bajada, mueve las escápulas y clávalas." },
        { id: "curl-inclinado", n: "Curl en banco inclinado (unos 50º)", series: ["8-10", "10-12"], nota: "Los brazos suben en diagonal." },
        { id: "pullover", n: "Pullover con soga en polea", series: ["13-15", "13-15"] },
        { id: "curl-concentrado", n: "Curl concentrado con mancuerna", series: ["12-15"] }
      ]
    },
    {
      id: "PHT", nombre: "Pecho, hombro y tríceps", dias: "Jueves o viernes", dow: [4, 5], icono: "🏋️‍♀️",
      calent: [
        { n: "Rotación externa de hombro con goma", dosis: "3×10-15", video: "https://www.youtube.com/shorts/YTR432i2FjE" },
        { n: "Rotación externa de hombro a 90º con goma", dosis: "3×10-15", video: "https://www.youtube.com/shorts/iNn_sNA6TbU" },
        { n: "Dislocaciones con goma", dosis: "3×12" }
      ],
      ej: [
        { id: "press-hombro", n: "Press de hombro sentada en máquina", series: ["8-10", "6-8", "10-12"], nota: "Codos hacia el suelo, no hacia detrás. No hace falta bajar mucho." },
        { id: "laterales", n: "Elevaciones laterales en polea unilateral", series: ["12-15", "10-12", "8-10"], nota: "Usa muñequeras si quieres. El cable sale un pelín por debajo de la cadera, no de abajo del todo. No subas en exceso: piensa en alejar la mano más que en levantarla. Pulgar algo más alto que el meñique. Error común: impulso, o no llevar la mano en un recorrido lateral." },
        { id: "triceps-1mano", n: "Tríceps en polea alta a una mano", series: ["8-10", "10-12"] },
        { id: "press-banca", n: "Press de banca en máquina", series: ["10-12", "8-10", "12-15"] },
        { id: "katana", n: "Tríceps katana unilateral en polea", series: ["8-10", "10-12"], nota: "Hacia delante. La polea sale más o menos a media espalda, no de abajo. Sujeta el codo con la otra mano." },
        { id: "face-pull", n: "Face pull", series: ["12-15", "12-15"], nota: "Cuerda a la cara, separa las manos al final. Error común: peso excesivo.", video: "https://www.youtube.com/shorts/5Yu8DTe4BAQ" },
        { id: "triceps-2manos", n: "Tríceps en polea alta a dos manos", series: ["10-12"] },
        { id: "frances", n: "Tríceps francés con mancuerna a una mano", series: ["12-15"], nota: "Como el «Press francés a una mano con mancuerna» de MagmoFit, pero con la mano de apoyo en el codo, no en el bíceps.", buscar: "press francés a una mano con mancuerna MagmoFit" }
      ]
    },
    {
      id: "P2", nombre: "Pierna 2", dias: "Lunes o viernes", dow: [1, 5], icono: "🍑",
      calent: [
        { n: "Rotaciones lumbares suaves tumbada", dosis: "2×10 por lado", nota: "Lento y suave. No buscamos estirar ni recorridos amplios, sino movilizar sin molestia.", video: "https://www.youtube.com/shorts/ctKoVRoi37U" },
        { n: "Extensión de cadera unilateral (glúteo mayor)", dosis: "2×6", nota: "Tal cual se hace en el vídeo, buscando la conexión neuromuscular con el glúteo.", video: "https://www.youtube.com/watch?v=XKojmWNAyFs" }
      ],
      ej: [
        { id: "ext2-detras", n: "Extensiones a dos piernas (respaldo hacia detrás)", series: ["13-15", "12-15"], ss: "A" },
        { id: "belt-squat", n: "Belt squat (o con mancuerna)", series: ["12-15", "12-15"], ss: "A", nota: "Si no hay máquina, hazla como en el vídeo; si no, con mancuerna. Atenta a mantener la espalda recta.", video: "https://www.youtube.com/shorts/0HhejGIByOw" },
        { id: "femoral-tumbada", n: "Femoral tumbada a dos piernas", series: ["18-20", "15-18"] },
        { id: "hip-thrust", n: "Hip thrust", series: ["13-15", "11-13"], cuidado: "Con prudencia: cualquier molestia, lo dejas de hacer y se lo dices a Javier." },
        { id: "femoral-1pierna", n: "Femoral tumbada a una pierna", series: ["10-12", "10-12"] },
        { id: "abductor", n: "Abductor en máquina (fuerza al abrir)", series: ["13-15", "11-13"], cuidado: "Cuidado con este: observa si hay molestia en la cadera. Si la hay, déjalo y díselo a Javier." },
        { id: "talon-pie", n: "Elevaciones de talón de pie en máquina", series: ["9-11", "6-8"], nota: "Rodillas extendidas, pausa abajo, recorrido amplio, sin correr." },
        { id: "soleo", n: "Sóleo sentado (máquina o prensa)", series: ["13-15", "11-13"], nota: "Rodillas flexionadas." }
      ]
    }
  ],
  // Abdomen (10/12/2026): circuito opcional que se puede añadir al final de cualquier sesión.
  abdomen: {
    fecha: "10/12/2026",
    nota: "Circuito: haz los tres seguidos y repite (2 vueltas). En el Pallof, primero un lado y en la siguiente vuelta el otro.",
    ej: [
      { id: "abd-pallof", n: "Pallof press (o Pallof walkout)", series: ["10", "10"], ss: "C", nota: "Pallof press 2×10, o Pallof walkout 2×8. Primero un lado y en el siguiente circuito el otro.", videos: [["Vídeo 1", "https://www.youtube.com/shorts/ZUEtG54s1_s"], ["Vídeo 2", "https://www.youtube.com/watch?v=FjMofGI6rz8"]] },
      { id: "abd-birddog", n: "Bird dog", series: ["12", "12"], ss: "C", sinPeso: true, nota: "12 por lado. Importante: buscamos el control, la concentración y la estabilidad." },
      { id: "abd-tronco", n: "Elevación de tronco en el suelo", series: ["RIR 2-3", "RIR 2-3"], ss: "C", sinPeso: true, nota: "Las que salgan dejando 2 o 3 repeticiones en recámara (RIR 2/3). Muy controlado, piernas dobladas, el tronco sube muy poco. Puedes ponerte una mano en el abdomen para ver cómo trabaja. No lo lleves al fallo." }
    ]
  }
};
