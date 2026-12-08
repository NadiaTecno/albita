/* =========================================================
   PLAN NUTRICIONAL DE ALBITA
   Para actualizar el menú, solo hay que cambiar este archivo.
   - "cuenta": etiqueta para los mínimos semanales.
   - "nuevo": true marca lo que es nuevo respecto al plan anterior.
   ========================================================= */
const PLAN = {
  version: "Plan de Javier Solanas · diciembre 2026",

  aliños: "Tomate triturado, tamizado o natural · 1 vaso de caldo casero · 1 vaso de gazpacho casero (si no lleva aceite, o no en exceso, y no lleva pan) · guindillas · pepinillos (buen probiótico) · ajo (muy recomendable crudo) · vinagre (no Módena) · limón · salsa de soja (Kikkoman o la sin gluten de Mercadona) · especias al gusto.",

  verduras: "Verduras variadas (no legumbre, patata, maíz, olivas…), ensalada, etc. Cantidad libre. Obligatorio algo de verdura.",

  fruta: "Una pieza de fruta poco calórica (no plátano, banana, higos, mango ni papaya). Si es al peso, 150 g.",

  minimos: [
    { cuenta: "pescado-azul", texto: "Pescado azul en la cena", veces: 2, emoji: "🐟" },
    { cuenta: "huevos", texto: "Huevos en la cena", veces: 2, emoji: "🥚" },
    { cuenta: "carne-roja", texto: "Carne roja en la comida (días de descanso)", veces: 2, emoji: "🥩" }
  ],

  tipos: {
    /* ---------------- DESCANSO ---------------- */
    descanso: {
      nombre: "Descanso",
      corto: "Descanso",
      comidas: [
        { id: "ayunas", nombre: "En ayunas", icono: "💧",
          base: ["Un buen vaso de agua."] },

        { id: "almuerzo", nombre: "Almuerzo", icono: "🥣",
          opciones: [
            { titulo: "Porridge", nota: "Prepáralo con antelación.", items: [
              "170 g de bebida de avena sin azúcares añadidos",
              "70 g de arándanos congelados",
              "60 g de copos de avena",
              "Canela",
              "25 g de whey protein ISO",
              "20 g de nueces",
              "Café + 55 aprox. de bebida de avena sin azúcares añadidos"
            ]}
          ] },

        { id: "comida", nombre: "Comida", icono: "🍽️",
          aliños: true, verduras: true,
          base: [
            "1 vasito de quinoa precocinada",
            "6 tortitas de arroz finas (tipo Hacendado o de cualquier súper) o 50 g de arroz o pasta, o 230 g de patata, o 195 g de boniato, o 75 g de pan (no siempre pan; puedes combinar, p. ej. mitad arroz y mitad pan)",
            "La quinoa + el arroz se pueden sustituir por 185 g de ñoquis",
            "5 g de monohidrato de creatina"
          ],
          regla: "La opción 1 mínimo 2 veces por semana.",
          opciones: [
            { titulo: "Opción 1 · Carne roja", cuenta: "carne-roja", items: [
              "120 g de carne roja magra (ternera, potro, caballo, vaca). Quita bien la grasa antes de cocinar",
              "6 g de aceite de oliva",
              "2 rodajas de piña al natural, o mandarina, o kiwi"
            ]},
            { titulo: "Opción 2 · Carne blanca o pescado", items: [
              "120 g de pollo / pavo / pescado blanco / cinta de lomo / solomillo de cerdo / conejo / atún al natural (en agua, no en aceite) / pulpo, sepia o marisco. Quita bien la grasa antes de cocinar",
              "7 g de aceite de oliva"
            ]}
          ] },

        { id: "merienda", nombre: "Merienda", icono: "🍓",
          opciones: [
            { titulo: "Opción 1", items: [
              "200 g de queso fresco batido 0 % natural o 160 g de yogur de proteínas natural desnatado",
              "15 g de whey protein",
              "Una pieza de fruta poco calórica (unos 150 g)",
              "Una onza de chocolate negro 99 % (si quieres, puedes pasarla a la noche)",
              "Canela si quieres",
              "35 g de cereales de avena crunchy"
            ]},
            { titulo: "Opción 2", nuevo: true, items: [
              "40 g de salmón ahumado",
              "4 tostaditas de pan de fibra y sésamo",
              "40 g de queso cottage",
              "200 g de queso fresco batido 0 % natural o 160 g de yogur de proteínas natural desnatado",
              "Una pieza de fruta poco calórica (unos 150 g)"
            ]}
          ] },

        { id: "cena", nombre: "Cena", icono: "🌙",
          aliños: true, verduras: true,
          base: [
            "6 g de aceite de oliva",
            "100 g de legumbres de bote o 2 tostaditas de pan integral",
            "30 g de aguacate o 10 g de frutos secos (no fritos, ni anacardos ni cacahuetes)"
          ],
          regla: "Las opciones 1 y 2 mínimo 2 veces por semana.",
          opciones: [
            { titulo: "Opción 1 · Pescado azul", cuenta: "pescado-azul", items: ["130 g de salmón o cualquier pescado azul (sardina, etc.)"] },
            { titulo: "Opción 2 · Huevos", cuenta: "huevos", items: ["2 huevos enteros + 130 g de claras"] },
            { titulo: "Opción 3 · Tofu", items: ["100 g de tofu + 85 g de jamón cocido extra o fiambre de pollo o pavo (mínimo 80 % de carne)"] }
          ] }
      ]
    },

    /* ---------------- ENTRENO POR LA MAÑANA ---------------- */
    manana: {
      nombre: "Entreno por la mañana",
      corto: "Entreno mañana",
      comidas: [
        { id: "ayunas", nombre: "En ayunas", icono: "💧", base: ["Un buen vaso de agua."] },

        { id: "pre", nombre: "Desayuno pre-entreno", icono: "⚡", entreno: true,
          nota: "Lo ideal: entre 1 h 30 y 2 h como máximo antes de entrenar.",
          base: [
            "75 g de crema de arroz + 25 g de whey protein",
            "Una pieza de fruta poco calórica (150 g)",
            "5 g de miel",
            "Café + 55 aprox. de bebida de avena"
          ] },

        { id: "durante", nombre: "Durante el entreno", icono: "🏋️", entreno: true,
          base: ["Abundante agua (mínimo 75 cl). Cuando empieces a darle bien, añade 2 pizcas de sal al agua."] },

        { id: "batido", nombre: "Batido post-entreno", icono: "🥤", entreno: true,
          nota: "Inmediatamente después de entrenar.",
          base: ["Una banana o plátano + 25 g de proteína"] },

        { id: "comida", nombre: "Comida post-entreno", icono: "🍽️", entreno: true,
          nota: "Unos 45 min después del batido: no antes de 30 min ni después de 1 h 30.",
          aliños: true, verduras: true,
          base: [
            "7 g de aceite de oliva",
            "150 g de arroz o pasta, o 670 g de patata, o 580 g de boniato, o 210 g de pan (no siempre pan; puedes combinar, p. ej. mitad arroz y mitad pan), o 4 fajitas y media de trigo de 36 g (combinables igual que el pan), o 300 g de ñoquis de patata",
            "100 g de pollo / pavo / pescado blanco / cinta de lomo / solomillo de cerdo / conejo / atún al natural (en agua, no en aceite) / pulpo, sepia o marisco. Quita bien la grasa antes de cocinar",
            "6 g de monohidrato de creatina"
          ] },

        { id: "merienda", nombre: "Merienda", icono: "🍓",
          opciones: [
            { titulo: "Opción 1", items: [
              "75 g de cereales de avena crunchy + canela",
              "135 g de yogur de proteína natural o 195 g de queso batido natural desnatado proteico",
              "Una pieza de fruta poco calórica (150 g)",
              "20 g de nueces"
            ]},
            { titulo: "Opción 2", nota: "Prepárala un rato antes.", items: [
              "Una pieza de fruta poco calórica (150 g)",
              "15 g de nueces",
              "75 g de copos de avena",
              "175 g de bebida de avena sin azúcares añadidos",
              "19 g de whey protein",
              "Canela"
            ]}
          ] },

        { id: "cena", nombre: "Cena", icono: "🌙",
          aliños: true, verduras: true,
          base: ["7 g de aceite de oliva", "Una onza de chocolate negro 99 %"],
          regla: "Las opciones 1 y 2 mínimo 2 veces por semana.",
          opciones: [
            { titulo: "Opción 1 · Pescado azul", cuenta: "pescado-azul", items: [
              "100 g de salmón o cualquier pescado azul (sardina, etc.)", "70 g de legumbres de bote", "65 g de aguacate"] },
            { titulo: "Opción 2 · Huevos", cuenta: "huevos", items: [
              "1 huevo entero + 70 g de claras + 45 g de jamón serrano (sin la grasilla)", "70 g de legumbres de bote", "65 g de aguacate"] },
            { titulo: "Opción 3 · Tofu", items: [
              "100 g de tofu + 55 g de jamón cocido extra o fiambre de pollo o pavo (mínimo 80 % de carne)", "70 g de legumbres de bote", "65 g de aguacate"] },
            { titulo: "Opción 4 · Salmón ahumado y atún", items: [
              "45 g de aguacate", "40 g de salmón ahumado", "2 tostaditas de pan de fibra y sésamo", "40 g de queso cottage", "1 lata de atún al natural", "Sin legumbres"] }
          ] }
      ]
    },

    /* ---------------- ENTRENO POR LA TARDE ---------------- */
    tarde: {
      nombre: "Entreno por la tarde",
      corto: "Entreno tarde",
      comidas: [
        { id: "ayunas", nombre: "En ayunas", icono: "💧", base: ["Un buen vaso de agua."] },

        { id: "almuerzo", nombre: "Almuerzo", icono: "🥣",
          opciones: [
            { titulo: "Opción 1", items: [
              "75 g de cereales de avena crunchy + canela",
              "225 g de yogur de proteína natural o 275 g de queso batido natural desnatado proteico",
              "85 g de arándanos congelados + canela",
              "20 g de nueces",
              "Café + 55 aprox. de bebida de avena sin azúcares añadidos"
            ]},
            { titulo: "Opción 2", items: [
              "120 g de pan + 75 g de jamón o lomo embuchado (sin la grasilla)",
              "20 g de nueces, o 75 g de aguacate o guacamole (puedes poner tomate natural)",
              "Café + 55 aprox. de bebida de avena sin azúcares añadidos"
            ]},
            { titulo: "Opción 3", items: [
              "80 g de avena + canela",
              "190 g de bebida de avena sin azúcares añadidos",
              "85 g de arándanos congelados + canela",
              "28 g de whey protein",
              "15 g de nueces",
              "Café + 55 aprox. de bebida de avena sin azúcares añadidos"
            ]}
          ] },

        { id: "pre", nombre: "Comida pre-entreno", icono: "⚡", entreno: true,
          nota: "Lo ideal: entre 1 h 30 y 2 h como máximo antes de entrenar.",
          aliños: true, verduras: true,
          base: [
            "6 g de aceite de oliva",
            "60 g de aguacate",
            "100 g de arroz o pasta, o 445 g de patata, o 385 g de boniato, o 140 g de pan (no siempre pan; puedes combinar, p. ej. mitad arroz y mitad pan), o 3 fajitas de trigo de 36 g (combinables igual que el pan), o 195 g de ñoquis",
            "130 g de pollo / pavo / pescado blanco / cinta de lomo / solomillo de cerdo / conejo / atún al natural (en agua, no en aceite) / pulpo, sepia o marisco. Quita bien la grasa antes de cocinar",
            "Una pieza de fruta poco calórica (150 g)",
            "3 g de monohidrato de creatina"
          ] },

        { id: "durante", nombre: "Durante el entreno", icono: "🏋️", entreno: true,
          base: ["Abundante agua (mínimo 75 cl). Cuando empieces a darle bien, añade 2 pizcas de sal al agua."] },

        { id: "batido", nombre: "Batido o papilla post-entreno", icono: "🥤", entreno: true,
          nota: "Inmediatamente después de entrenar.",
          base: ["45 g de crema de arroz + 30 g de whey protein + un plátano o banana"] },

        { id: "cena", nombre: "Cena post-entreno", icono: "🌙", entreno: true,
          nota: "Unos 45 min después del batido: no antes de 30 min ni después de 1 h 30.",
          aliños: true,
          baseTitulo: "Con las opciones 1, 2 y 3",
          base: [
            "Verduras variadas, ensalada, etc. Cantidad libre. Obligatorio algo de verdura",
            "6 g de aceite de oliva",
            "Una onza de chocolate negro 99 %",
            "3 g de monohidrato de creatina"
          ],
          quitado: "Ya no lleva los 85 g de proteína natural desnatada ni la pieza de fruta.",
          regla: "Las opciones 1 y 2 mínimo 2 veces por semana.",
          opciones: [
            { titulo: "Opción 1 · Pescado azul", cuenta: "pescado-azul", items: [
              "130 g de salmón o cualquier pescado azul (sardina, etc.)",
              "105 g de arroz o pasta, o 470 g de patata, o 405 g de boniato, o 205 g de ñoquis"] },
            { titulo: "Opción 2 · Huevos", cuenta: "huevos", items: [
              "1 huevo entero + 70 g de claras + 60 g de jamón serrano (sin la grasilla)",
              "105 g de arroz o pasta, o 470 g de patata, o 405 g de boniato, o 205 g de ñoquis"] },
            { titulo: "Opción 3 · Tofu", items: [
              "100 g de tofu + 110 g de jamón cocido extra o fiambre de pollo o pavo (mínimo 80 % de carne)",
              "105 g de arroz o pasta, o 470 g de patata, o 405 g de boniato, o 205 g de ñoquis"] },
            { titulo: "Opción 4 · Salmorejo", sinBase: true, items: [
              "2 huevos enteros + tomate + 150 g de pan + 5 g de aceite + 60 g de jamón",
              "3 g de monohidrato de creatina",
              "Una pieza de fruta poco calórica (150 g)"] },
            { titulo: "Opción 5 · Salmón ahumado y atún", nuevo: true, sinBase: true, items: [
              "90 g de arroz o pasta, o 400 g de patata, o 350 g de boniato, o 180 g de ñoquis",
              "40 g de salmón ahumado",
              "2 tostaditas de pan de fibra y sésamo",
              "40 g de queso cottage",
              "1 lata de atún al natural"] }
          ] }
      ]
    }
  },

  recomendaciones: [
    "Mantén una vida activa: camina siempre que puedas, usa escaleras y muévete a lo largo del día.",
    "1 comida o cena libre a la semana. Mejor si eliges cosas medianamente sanas y evitas abusar de azúcares y alcohol.",
    "La dieta no es una biblia: se adapta según sensaciones, progreso y feedback. La comunicación es clave.",
    "Si dudas sobre un alimento: si no está escrito, no se puede 😉",
    "Verduras y ensaladas en cantidad libre en cualquier comida (no cuentan patata, legumbres, maíz, aceitunas…).",
    "De forma ocasional y sin abusar: chicles sin azúcar, gelatinas 0 % y salsas 0 %. El exceso de edulcorantes puede afectar a la digestión y la inflamación.",
    "Fuera de la dieta: café solo (con sacarina o estevia), infusiones y refrescos light/zero, sin abusar (pueden afectar al sueño).",
    "No se recomiendan zumos, alcohol ni cerveza (tampoco la 0,0).",
    "El atún en lata al natural, de forma puntual (por ejemplo, 1 vez por semana).",
    "«Cantidad libre» = comer hasta quedar saciada, sin pesadez.",
    "Los pesos son siempre en crudo. Si no pone cantidad, es libre.",
    "Usa canela siempre que encaje.",
    "Sal en las comidas: algo más generosa los días de entreno y con moderación los de descanso.",
    "Cocina a la plancha, hervido, asado, al horno, en freidora de aire o microondas. Nada de fritos. Puedes usar spray de aceite de oliva.",
    "Bebe al menos 2,5–3 litros de agua al día. La orina clara es buena señal.",
    "Si un día entrenas a otra hora, mueve el bloque de entreno a ese momento y reordena el resto.",
    "Los días sin entreno se quita el bloque de entreno y se sigue la dieta de descanso.",
    "Nota del plan: intolerancia a la lactosa."
  ],

  reporte: "Reporte semanal obligatorio: peso en ayunas, fotos (con autodisparador o con ayuda, no frente al espejo) y un breve comentario sobre adherencia, hambre, cansancio, entrenos, molestias, digestiones y cualquier alimento que no siente bien o se eche en falta.",

  suplementos: [
    { id: "omega3", nombre: "Omega 3 (EPA + DHA)", dosis: "2 g de EPA + DHA totales al día", cuando: "Con la comida principal que tenga grasa (comida o cena). Revisa la etiqueta: no confundir con «aceite de pescado»." },
    { id: "d3k2", nombre: "Vitamina D3 + K2", dosis: "D3: 2000 UI/día · K2 (MK-7): 100 mcg/día", cuando: "Con una comida que tenga grasa (idealmente la misma toma que el omega 3)." },
    { id: "magnesio", nombre: "Magnesio bisglicinato", dosis: "400 mg/día", cuando: "30 minutos antes de dormir.", importante: true },
    { id: "vitc", nombre: "Vitamina C (opcional)", dosis: "500 mg/día", cuando: "Con una comida (desayuno o comida). No después de entrenar." }
  ],
  notasSuplementos: "La creatina y la proteína ya van incluidas en la dieta. No hace falta tomarlo todo desde el día 1: prioridad hábitos + dieta + entreno. La suplementación es un apoyo, no la base."
};

/* =========================================================
   LISTA DE LA COMPRA
   Para cada comida: lo que se compra siempre ("base") y lo de
   cada opción ("ops", en el mismo orden que arriba).
   Formato: "ingrediente cantidad, ingrediente cantidad"
   Si hay alternativas (arroz o patata…), se cuenta la primera.
   ========================================================= */
PLAN.ingredientes = {
  arandanos:      { n: "Arándanos congelados", u: "g", cat: "Frutería" },
  fruta:          { n: "Fruta poco calórica (no plátano, higos, mango, papaya)", u: "pieza", cat: "Frutería" },
  fruta_pina:     { n: "Piña al natural, mandarina o kiwi", u: "ración", cat: "Frutería" },
  platano:        { n: "Plátanos o bananas", u: "pieza", cat: "Frutería" },
  aguacate:       { n: "Aguacate", u: "g", cat: "Frutería", nota: "un aguacate mediano ≈ 150 g de pulpa" },
  tomate:         { n: "Tomates (salmorejo)", u: "pieza", cat: "Frutería" },
  prot_blanca:    { n: "Pollo, pavo, pescado blanco, lomo, solomillo, conejo o marisco (a elegir)", u: "g", cat: "Carnicería y pescadería" },
  carne_roja:     { n: "Carne roja magra (ternera, potro, vaca)", u: "g", cat: "Carnicería y pescadería" },
  pescado_azul:   { n: "Salmón o pescado azul (sardina…)", u: "g", cat: "Carnicería y pescadería" },
  salmon_ahumado: { n: "Salmón ahumado", u: "g", cat: "Charcutería" },
  jamon_serrano:  { n: "Jamón serrano", u: "g", cat: "Charcutería" },
  jamon_cocido:   { n: "Jamón cocido extra o fiambre de pollo/pavo (≥80 % carne)", u: "g", cat: "Charcutería" },
  embutido:       { n: "Jamón o lomo embuchado", u: "g", cat: "Charcutería" },
  huevos:         { n: "Huevos", u: "huevo", cat: "Lácteos y huevos" },
  claras:         { n: "Claras de huevo", u: "g", cat: "Lácteos y huevos" },
  yogur_prot:     { n: "Yogur de proteína natural (o queso batido proteico)", u: "g", cat: "Lácteos y huevos" },
  queso_batido0:  { n: "Queso fresco batido 0 % natural (o yogur de proteínas)", u: "g", cat: "Lácteos y huevos" },
  cottage:        { n: "Queso cottage", u: "g", cat: "Lácteos y huevos" },
  tofu:           { n: "Tofu", u: "g", cat: "Lácteos y huevos" },
  pan:            { n: "Pan", u: "g", cat: "Panadería" },
  tostaditas:     { n: "Tostaditas de pan de fibra y sésamo", u: "tostadita", cat: "Panadería" },
  arroz:          { n: "Arroz o pasta (o su equivalente en patata, boniato, pan, fajitas o ñoquis)", u: "g", cat: "Despensa" },
  quinoa:         { n: "Vasitos de quinoa precocinada", u: "vasito", cat: "Despensa" },
  tortitas:       { n: "Tortitas de arroz finas", u: "tortita", cat: "Despensa" },
  avena_crunchy:  { n: "Cereales de avena crunchy", u: "g", cat: "Despensa" },
  copos_avena:    { n: "Copos de avena", u: "g", cat: "Despensa" },
  crema_arroz:    { n: "Crema de arroz", u: "g", cat: "Despensa" },
  bebida_avena:   { n: "Bebida de avena sin azúcares añadidos", u: "ml", cat: "Despensa" },
  nueces:         { n: "Nueces", u: "g", cat: "Despensa" },
  legumbres:      { n: "Legumbres de bote", u: "g", cat: "Despensa" },
  atun:           { n: "Atún al natural", u: "lata", cat: "Despensa" },
  aceite:         { n: "Aceite de oliva", u: "g", cat: "Despensa" },
  miel:           { n: "Miel", u: "g", cat: "Despensa" },
  chocolate:      { n: "Chocolate negro 99 %", u: "onza", cat: "Despensa" },
  whey:           { n: "Whey protein", u: "g", cat: "Suplementos" },
  creatina:       { n: "Creatina monohidrato", u: "g", cat: "Suplementos" }
};

PLAN.siempreEnCasa = [
  "Verduras variadas y ensalada (cantidad libre)",
  "Café, canela, sal y especias",
  "Tomate triturado, vinagre, limón y salsa de soja",
  "Spray de aceite de oliva",
  "Omega 3, vitamina D3 + K2 y magnesio (mira si te quedan)"
];

PLAN.compra = {
  descanso: {
    almuerzo: { ops: ["bebida_avena 225, arandanos 70, copos_avena 60, whey 25, nueces 20"] },
    comida:   { base: "quinoa 1, tortitas 6, creatina 5",
                ops: ["carne_roja 120, aceite 6, fruta_pina 1", "prot_blanca 120, aceite 7"] },
    merienda: { ops: ["queso_batido0 200, whey 15, fruta 1, chocolate 1, avena_crunchy 35",
                      "salmon_ahumado 40, tostaditas 4, cottage 40, queso_batido0 200, fruta 1"] },
    cena:     { base: "aceite 6, legumbres 100, aguacate 30",
                ops: ["pescado_azul 130", "huevos 2, claras 130", "tofu 100, jamon_cocido 85"] }
  },
  manana: {
    pre:      { base: "crema_arroz 75, whey 25, fruta 1, miel 5, bebida_avena 55" },
    batido:   { base: "platano 1, whey 25" },
    comida:   { base: "aceite 7, arroz 150, prot_blanca 100, creatina 6" },
    merienda: { ops: ["avena_crunchy 75, yogur_prot 135, fruta 1, nueces 20",
                      "fruta 1, nueces 15, copos_avena 75, bebida_avena 175, whey 19"] },
    cena:     { base: "aceite 7, chocolate 1",
                ops: ["pescado_azul 100, legumbres 70, aguacate 65",
                      "huevos 1, claras 70, jamon_serrano 45, legumbres 70, aguacate 65",
                      "tofu 100, jamon_cocido 55, legumbres 70, aguacate 65",
                      "aguacate 45, salmon_ahumado 40, tostaditas 2, cottage 40, atun 1"] }
  },
  tarde: {
    almuerzo: { ops: ["avena_crunchy 75, yogur_prot 225, arandanos 85, nueces 20, bebida_avena 55",
                      "pan 120, embutido 75, nueces 20, bebida_avena 55",
                      "copos_avena 80, bebida_avena 245, arandanos 85, whey 28, nueces 15"] },
    pre:      { base: "aceite 6, aguacate 60, arroz 100, prot_blanca 130, fruta 1, creatina 3" },
    batido:   { base: "crema_arroz 45, whey 30, platano 1" },
    cena:     { base: "aceite 6, chocolate 1, creatina 3",   /* no se suma en las opciones «sinBase» */
                ops: ["pescado_azul 130, arroz 105",
                      "huevos 1, claras 70, jamon_serrano 60, arroz 105",
                      "tofu 100, jamon_cocido 110, arroz 105",
                      "huevos 2, tomate 1, pan 150, aceite 5, jamon_serrano 60, creatina 3, fruta 1",
                      "arroz 90, salmon_ahumado 40, tostaditas 2, cottage 40, atun 1"] }
  }
};
