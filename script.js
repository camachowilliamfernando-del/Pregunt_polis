// ----------------------------
// DATOS COMPLETOS
// ----------------------------

const preguntas = {
  quimica: {
    bajo: [
      { p:"Símbolo del oxígeno",o:["O","Ox","Og","On"],c:"O"},
      { p:"Estado del agua a 100°C",o:["Sólido","Líquido","Gas","Plasma"],c:"Gas"},
      { p:"pH del agua pura",o:["5","7","9","12"],c:"7"},
      { p:"H2 corresponde a",o:["Hidrógeno","Helio","Plasma","Oxígeno"],c:"Hidrógeno"},
      { p:"Electrones tienen carga",o:["Positiva","Negativa","Neutra","Variable"],c:"Negativa"},
      { p:"Mezcla homogénea",o:["Arena","Ensalada","Agua salada","Aceite"],c:"Agua salada"},
      { p:"Gases nobles se caracterizan por",o:["Alta reactividad","Inercia química","Ser sólidos","Olor fuerte"],c:"Inercia química"},
      { p:"Número atómico del helio",o:["1","2","3","4"],c:"2"},
      { p:"El hielo es",o:["Líquido","Gas","Sólido","Plasma"],c:"Sólido"},
      { p:"Fórmula del dióxido de carbono",o:["CO","C2O","CO2","CO3"],c:"CO2"}
    ],
    medio: [
      { p:"Enlace por transferencia de electrones",o:["Covalente","Iónico","Metálico","Simple"],c:"Iónico"},
      { p:"Átomo con más protones",o:["Hierro","Carbono","Oro","Hidrógeno"],c:"Oro"},
      { p:"Valencia del oxígeno",o:["-1","-2","+1","+2"],c:"-2"},
      { p:"pH ácido",o:["7","8","10","4"],c:"4"},
      { p:"Símbolo del nitrógeno",o:["Ni","N","Nt","Na"],c:"N"},
      { p:"Propiedad extensiva",o:["Temperatura","Color","Masa","Densidad"],c:"Masa"},
      { p:"Compuesto orgánico básico",o:["H2O","CO2","CH4","NH3"],c:"CH4"},
      { p:"Amina pertenece a",o:["Sales","Óxidos","Orgánicos","Ácidos"],c:"Orgánicos"},
      { p:"Metal líquido a temperatura ambiente",o:["Mercurio","Sodio","Litio","Magnesio"],c:"Mercurio"},
      { p:"Unidad del mol",o:["mol/L","mol","g","kg"],c:"mol"}
    ],
    alto: [
      { p:"Constante universal de gases",o:["8.31","3.14","6.2","9.81"],c:"8.31"},
      { p:"Gases ideales cumplen",o:["PV=nRT","E=mc²","Ley de Faraday","Ley de Coulomb"],c:"PV=nRT"},
      { p:"Orbital con forma de mancuerna",o:["s","p","d","f"],c:"p"},
      { p:"Hibridación del metano",o:["sp","sp2","sp3","dsp"],c:"sp3"},
      { p:"Electronegatividad máxima",o:["Cl","O","H","F"],c:"F"},
      { p:"Número cuántico principal",o:["n","l","m","s"],c:"n"},
      { p:"Catión es un átomo que",o:["Gana e-","Pierde e-","No cambia","Se divide"],c:"Pierde e-"},
      { p:"Enlace más fuerte",o:["Iónico","Covalente","Metálico","Puente H"],c:"Covalente"},
      { p:"Valor de Avogadro",o:["3.14","9.8","6.02×10²³","1.6×10⁻¹⁹"],c:"6.02×10²³"},
      { p:"Gas responsable del efecto invernadero",o:["N2","O2","CO2","Ar"],c:"CO2"}
    ]
  },

  biologia: {
    bajo: [
      { p:"Unidad básica de la vida",o:["Célula","Tejido","Átomo","Molécula"],c:"Célula"},
      { p:"Gas exhalado",o:["O2","H","CO2","He"],c:"CO2"},
      { p:"Tejido que cubre el cuerpo",o:["Muscular","Epitelial","Conectivo","Nervioso"],c:"Epitelial"},
      { p:"Organelo de energía",o:["Núcleo","Ribosoma","Mitocondria","Cloroplasto"],c:"Mitocondria"},
      { p:"ADN significa",o:["Ácido Dioxígeno","Ácido Desoxirribonucleico","Ácido Núcleo","Ácido Neutro"],c:"Ácido Desoxirribonucleico"},
      { p:"Las plantas producen",o:["CO2","Clorofila","O2","Nitrógeno"],c:"O2"},
      { p:"Sistema encargado del movimiento",o:["Endocrino","Digestivo","Muscular","Respiratorio"],c:"Muscular"},
      { p:"Las bacterias son",o:["Eucariotas","Procariotas","Multicelulares","Hongos"],c:"Procariotas"},
      { p:"El corazón es un",o:["Hueso","Músculo","Pulmón","Nervio"],c:"Músculo"},
      { p:"Las neuronas pertenecen al sistema",o:["Óseo","Digestivo","Nervioso","Reproductor"],c:"Nervioso"}
    ],
    medio: [
      { p:"Fotosíntesis en",o:["Mitocondria","Cloroplasto","Ribosoma","Citoplasma"],c:"Cloroplasto"},
      { p:"Grupo sanguíneo universal donante",o:["A","B","AB","O-"],c:"O-"},
      { p:"Molécula portadora de energía",o:["ADP","ATP","ARN","AG"],c:"ATP"},
      { p:"Tipo de reproducción humana",o:["Asexual","Clonación","Sexual","Gemación"],c:"Sexual"},
      { p:"Enzimas son",o:["Vitaminas","Proteínas","Lípidos","Carbohidratos"],c:"Proteínas"},
      { p:"Organismo que causa enfermedades",o:["Patógeno","Antígeno","Enzima","Neutral"],c:"Patógeno"},
      { p:"El ARN usa la base",o:["Timina","Uranilo","Uracilo","X"],c:"Uracilo"},
      { p:"Glóbulos rojos transportan",o:["Glucosa","O2","Ácidos","Agua"],c:"O2"},
      { p:"La meiosis produce",o:["Somáticas","Gametos","Plaquetas","Neuronas"],c:"Gametos"},
      { p:"El páncreas produce",o:["Insulina","Dopamina","Ácido","H2O"],c:"Insulina"}
    ],
    alto: [
      { p:"Neuronas transmiten señales por",o:["Osmosis","Impulsos eléctricos","Difusión","Radiación"],c:"Impulsos eléctricos"},
      { p:"Base nitrogenada exclusiva del ADN",o:["Timina","Uracilo","Guanina","Citocina"],c:"Timina"},
      { p:"Cromosomas humanos",o:["23 pares","22 pares","30 pares","10 pares"],c:"23 pares"},
      { p:"Primer paso de replicación del ADN",o:["Polimerización","Desenrollamiento","Empalme","Traducción"],c:"Desenrollamiento"},
      { p:"Huesos se unen mediante",o:["Tendones","Ligamentos","Músculos","Venas"],c:"Ligamentos"},
      { p:"La homeostasis es",o:["Movimiento","Crecimiento","Equilibrio interno","Digestión"],c:"Equilibrio interno"},
      { p:"El hipotálamo controla",o:["Emoción","Temperatura","Digestión","Movimiento"],c:"Temperatura"},
      { p:"Número de aminoácidos esenciales",o:["2","6","9","20"],c:"9"},
      { p:"Huesos del oído",o:["Martillo, yunque y estribo","Radio, cúbito, lunar","Carpos","Falanges"],c:"Martillo, yunque y estribo"},
      { p:"La sangre se filtra en",o:["Páncreas","Cerebelo","Riñón","Vasos"],c:"Riñón"}
    ]
  },

  anatomia: {
    bajo: [
      { p:"Pulmones del ser humano",o:["1","2","3","4"],c:"2"},
      { p:"Órgano que bombea sangre",o:["Pulmón","Hígado","Corazón","Riñón"],c:"Corazón"},
      { p:"Hueso más largo",o:["Húmero","Radio","Fémur","Tibia"],c:"Fémur"},
      { p:"Cantidad de costillas",o:["12","24","20","18"],c:"24"},
      { p:"Sistema que controla funciones",o:["Óseo","Nervioso","Digestivo","Respiratorio"],c:"Nervioso"},
      { p:"Órgano de la visión",o:["Nariz","Lengua","Ojo","Piel"],c:"Ojo"},
      { p:"La tráquea pertenece al sistema",o:["Digestivo","Respiratorio","Óseo","Urinario"],c:"Respiratorio"},
      { p:"El estómago ayuda a",o:["Pensar","Oír","Digerir","Respirar"],c:"Digerir"},
      { p:"El cráneo protege",o:["Corazón","Cerebro","Pulmón","Oído"],c:"Cerebro"},
      { p:"Cantidad de dedos en una mano",o:["3","4","5","6"],c:"5"}
    ],
    medio: [
      { p:"Hueso que protege al corazón",o:["Costillas","Cráneo","Radio","Tibia"],c:"Costillas"},
      { p:"Junta que permite movimiento circular",o:["Bisagra","Esférica","Plana","Sutura"],c:"Esférica"},
      { p:"Órgano más grande",o:["Corazón","Hígado","Piel","Riñón"],c:"Piel"},
      { p:"Músculo del corazón",o:["Liso","Cardíaco","Estriado","Mixto"],c:"Cardíaco"},
      { p:"El duodeno pertenece al",o:["Cerebro","Intestino delgado","Estómago","Colón"],c:"Intestino delgado"},
      { p:"Células de la sangre",o:["Neuronas","Plaquetas","Melanocitos","Condrocitos"],c:"Plaquetas"},
      { p:"Hormona del crecimiento",o:["ADH","GH","ACTH","TSH"],c:"GH"},
      { p:"El diafragma ayuda a",o:["Caminar","Comer","Respirar","Escuchar"],c:"Respirar"},
      { p:"La cadera es una articulación",o:["Esférica","Silla de montar","Plana","Pivot"],c:"Esférica"},
      { p:"La tibia está en",o:["Brazo","Cabeza","Pierna","Mano"],c:"Pierna"}
    ],
    alto: [
      { p:"Válvula entre aurícula y ventrículo izquierdo",o:["Tricúspide","Mitral","Pulmonar","Aórtica"],c:"Mitral"},
      { p:"Número de vértebras cervicales",o:["5","6","7","10"],c:"7"},
      { p:"Parte del cerebro que controla equilibrio",o:["Bulbo","Cerebelo","Tálamo","Hipófisis"],c:"Cerebelo"},
      { p:"Capacidad total pulmonar approx",o:["1L","2L","6L","10L"],c:"6L"},
      { p:"La sinapsis ocurre entre",o:["Neuronas","Huesos","Músculos","Venas"],c:"Neuronas"},
      { p:"Hormona de respuesta al estrés",o:["Insulina","Cortisol","Melatonina","Tiroxina"],c:"Cortisol"},
      { p:"La médula espinal pertenece al SNC",o:["Sí","No","Solo a veces","Depende"],c:"Sí"},
      { p:"Capas de la piel",o:["2","3","4","5"],c:"3"},
      { p:"Función del hígado",o:["Filtrar sangre","Bombear sangre","Pensar","Oxigenar"],c:"Filtrar sangre"},
      { p:"Hueso que forma la mandíbula",o:["Maxilar","Mandíbula","Temporal","Occipital"],c:"Mandíbula"}
    ]
  }
};

let tema = "";
let nivel = "";
let lista = [];
let num = 0;
let puntaje = 0;
let tiempo = 15;
let timer;

// ----------------------------
// FUNCIONES
// ----------------------------

function seleccionarTema(t) {
  tema = t;
  mostrar("menuNivel");
  ocultar("menuTema");
  document.getElementById("tituloNivel").innerHTML = "Nivel para " + tema.toUpperCase();
}

function seleccionarNivel(n) {
  nivel = n;
  lista = preguntas[tema][nivel];
  num = 0;
  puntaje = 0;

  mostrar("juego");
  ocultar("menuNivel");

  cargarPregunta();
}

function cargarPregunta() {
  let p = lista[num];
  
  document.getElementById("contador").innerText = num + 1;
  document.getElementById("pregunta").innerText = p.p;

  const cont = document.getElementById("opciones");
  cont.innerHTML = "";

  p.o.forEach(op => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.innerText = op;
    btn.onclick = () => validar(op, btn);
    cont.appendChild(btn);
  });

  iniciarTimer();

  document.getElementById("btn-next").classList.add("oculto");
}

function validar(op, btn) {
  detenerTimer();

  let correcto = lista[num].c;

  if (op === correcto) {
    btn.classList.add("correcto");
    puntaje++;
    sonidoCorrecto();
  } else {
    btn.classList.add("incorrecto");
    sonidoIncorrecto();
  }

  document.querySelectorAll("#opciones button").forEach(b => b.disabled = true);

  document.getElementById("puntaje").textContent = puntaje;

  document.getElementById("btn-next").classList.remove("oculto");
}

function siguiente() {
  num++;
  if (num >= 10) return finalizar();

  cargarPregunta();
}

function reiniciar() {
  mostrar("menuTema");
  ocultar("final");
}

function finalizar() {
  ocultar("juego");
  mostrar("final");

  document.getElementById("tituloFinal").innerText = "¡Juego terminado!";
  document.getElementById("textoFinal").innerText =
      "Tu puntaje final es: " + puntaje + "/10";

  if (puntaje === 10) lanzarConfeti();
}

// ----------------------------
// TEMPORIZADOR
// ----------------------------

function iniciarTimer() {
  tiempo = 15;

  timer = setInterval(() => {
    tiempo--;
    document.getElementById("timer-fill").style.width = ((tiempo / 15) * 100) + "%";

    if (tiempo <= 0) {
      detenerTimer();
      siguiente();
    }
  }, 1000);
}

function detenerTimer() {
  clearInterval(timer);
}

// ----------------------------
// SONIDOS
// ----------------------------

function sonidoCorrecto() {
  document.getElementById("sound-correct").play();
}

function sonidoIncorrecto() {
  document.getElementById("sound-wrong").play();
}

// ----------------------------
// CONFETI
// ----------------------------

function lanzarConfeti() {
  const duration = 2 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      spread: 60
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  }());
}

// ----------------------------
// UTILIDADES
// ----------------------------

function mostrar(id) {
  document.getElementById(id).classList.remove("oculto");
}

function ocultar(id) {
  document.getElementById(id).classList.add("oculto");
}
