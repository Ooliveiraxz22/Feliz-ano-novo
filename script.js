// ===== PERSONALIZE AQUI =====
// imagem: arquivo (png, jpg ou gif) na mesma pasta. Se não existir, aparece o emoji.
const CARTAS = [
  { imagem: "foto1.jpg", emoji: "🥰", titulo: "Amor da minha vida", texto: "Quanto mais tempo passamos juntos, mais eu te amo." },
  { imagem: "foto2.jpg", emoji: "🌹", titulo: "Para você", texto: "Obrigado por cada riso e cada abraço deste ano. Você deixou tudo mais bonito." },
  { imagem: "foto3.jpg", emoji: "✨", titulo: "Para sempre", texto: "Que 2027 seja o nosso ano. Quero viver cada dia dele ao seu lado. Te amo!" }
];
// palavra que gira na galáxia : mensagem que aparece ao tocar nela
const PALAVRAS = {
  "Feliz Ano Novo ♥": "Que o ano novo traga muita felicidade para você, e que eu esteja do seu lado em cada momento.",
  "Te amo": "Te amo mais do que ontem e menos do que amanhã.",
  "Meu amor eterno ♥": "Não importa quantos anos passem, é você que eu quero escolher.",
  "Você é mágica": "Você transforma um dia comum em um dia que eu quero lembrar.",
  "Te adoro": "Adoro seu sorriso, seu jeito e até suas manias.",
  "Feliz 2027 ♥": "Que 2027 venha cheio de sonhos realizados, e muitos deles juntos.",
  "Minha vida": "Com você, a vida ficou muito mais bonita.",
  "Para sempre nós": "Meu plano para o futuro tem uma certeza: nós dois.",
  "Meu porto seguro": "Quando o mundo fica pesado, é no seu abraço que eu descanso.",
  "Minha paz": "Perto de você, até o silêncio é gostoso.",
  "Meu sonho bom": "Você é o sonho que eu não quero acordar, porque é de verdade.",
  "Luz dos meus dias": "Seu jeito ilumina até os dias mais cinzentos.",
  "Meu destino": "Entre tantos caminhos, o melhor foi o que me levou até você.",
  "Sorriso lindo": "Seu sorriso é o meu lugar favorito para olhar.",
  "Meu aconchego": "Onde você está, eu me sinto em casa.",
  "Só você": "Meu coração já fez a escolha dele, e é você.",
  "Minha estrela": "Nesta galáxia inteira, nenhuma brilha como você.",
  "Amor sem fim": "Quero te amar em todos os anos que ainda vão chegar."
};
const FRASES = Object.keys(PALAVRAS);
// ============================

const $ = id => document.getElementById(id);
let atual = 0, entrou = 0;

// ----- cartas -----
function mostrar(i) {
  atual = i;
  const c = CARTAS[i], fig = $("figura"), img = new Image();
  fig.textContent = c.emoji;
  img.alt = "";
  img.onload = () => { if (atual === i) fig.replaceChildren(img); };
  img.src = c.imagem;
  $("titulo").textContent = c.titulo;
  $("texto").textContent = c.texto;
  $("proximo").textContent = i < CARTAS.length - 1 ? "Próxima" : "Voltar à galáxia";
}
$("abrirCartas").onclick = () => { mostrar(0); $("cartas").classList.remove("some"); };
$("proximo").onclick = () => atual < CARTAS.length - 1 ? mostrar(atual + 1) : $("cartas").classList.add("some");

function abrirPalavra(frase) {
  atual = CARTAS.length;
  $("figura").textContent = "💖";
  $("titulo").textContent = frase;
  $("texto").textContent = PALAVRAS[frase];
  $("proximo").textContent = "Voltar à galáxia";
  $("cartas").classList.remove("some");
}

// ----- música (opcional: musica.mp3 na pasta) -----
const audio = new Audio("musica.mp3");
audio.loop = true;
audio.onloadedmetadata = () => $("musica").hidden = false;
$("musica").onclick = () => audio.paused ? audio.play() : audio.pause();

$("entrar").onclick = () => {
  entrou = performance.now();
  $("inicio").classList.add("some");
  audio.play().catch(() => {});
  setTimeout(() => $("abrirCartas").hidden = false, 3500);
};

// ----- galáxia -----
function iniciar3D() {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.5 : 2));
  renderer.setClearColor("#0b0203");
  document.body.prepend(renderer.domElement);
  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, .1, 500);
  const ajustar = () => {
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  };
  addEventListener("resize", ajustar); ajustar();

  function textura(w, h, desenhar) {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    desenhar(cv.getContext("2d"));
    return new THREE.CanvasTexture(cv);
  }
  const brilho = textura(64, 64, c => {
    const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "#fff"); g.addColorStop(.35, "rgba(255,255,255,.7)"); g.addColorStop(1, "transparent");
    c.fillStyle = g; c.fillRect(0, 0, 64, 64);
  });
  function pontos(n, tam, gerar) {
    const pos = new Float32Array(n * 3), cor = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const [p, c] = gerar(i), k = new THREE.Color(c);
      pos.set(p, i * 3); cor.set([k.r, k.g, k.b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(cor, 3));
    const o = new THREE.Points(geo, new THREE.PointsMaterial({
      size: tam, map: brilho, vertexColors: true, transparent: true,
      depthWrite: false, blending: THREE.AdditiveBlending
    }));
    cena.add(o); return o;
  }
  const sorte = a => a[Math.random() * a.length | 0];
  const celular = innerWidth < 700;

  const galaxia = pontos(celular ? 14000 : 28000, .16, i => {
    const r = .7 + Math.pow(Math.random(), 1.4) * 17;
    const a = (i % 3) * Math.PI * 2 / 3 + r * .6;
    const e = () => (Math.random() - .5) * Math.random() * (.6 + r * .22);
    return [[Math.cos(a) * r + e(), e() * .3, Math.sin(a) * r + e()],
      r < 3 ? sorte(["#ffffff", "#ffd9d9"]) : sorte(["#ff1f2d", "#c40012", "#ffffff", "#7a000a"])];
  });
  const poeira = pontos(2500, .5, () =>
    [[0, 0, 0].map(() => (Math.random() - .5) * 120), sorte(["#fff", "#ff3b46", "#b00014"])]);

  // coração gigante sobre o centro
  const coracao = pontos(celular ? 3500 : 6000, .18, () => {
    const t = Math.random() * Math.PI * 2, f = (Math.random() < .7 ? .9 + Math.random() * .1 : Math.random()) * .28;
    return [[16 * Math.sin(t) ** 3 * f,
      (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * f,
      (Math.random() - .5) * 1.2], sorte(["#ff1f2d", "#ff5a63", "#ffffff"])];
  });

  // frases e corações em órbita
  const orbita = [];
  function sprite(map, largura, altura, raio, angulo, y) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false }));
    s.scale.set(largura, altura, 1); cena.add(s);
    orbita.push({ s, raio, angulo, y });
    return s;
  }
  FRASES.forEach((frase, i) => {
    const mapa = textura(512, 96, c => {
      c.font = "700 44px Quicksand, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
      c.shadowColor = "#ff1f2d"; c.shadowBlur = 18; c.fillStyle = "#ffffff";
      c.fillText(frase, 256, 48, 490);
    });
    sprite(mapa, 6, 1.12, 8 + (i % 3) * 3, i * 2.4, .8 + (i % 4) * .6).userData.frase = frase;
  });
  const mini = textura(64, 64, c => {
    c.font = "48px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("❤️", 32, 34);
  });
  for (let i = 0; i < 30; i++)
    sprite(mini, .8, .8, 4 + Math.random() * 13, Math.random() * 7, .5 + Math.random() * 5);

  // arrastar gira, rolar ou pinçar aproxima
  const dedos = new Map(), tela = renderer.domElement;
  let giro = 0, incl = .36, zoom = 1, pinca = 0;
  const limitar = (v, a, b) => Math.max(a, Math.min(b, v));
  let toque = null;
  const raio = new THREE.Raycaster();
  tela.onpointerdown = e => {
    tela.setPointerCapture(e.pointerId); dedos.set(e.pointerId, e);
    toque = dedos.size === 1 ? { x: e.clientX, y: e.clientY } : null;
  };
  tela.onpointercancel = e => { dedos.delete(e.pointerId); pinca = 0; toque = null; };
  tela.onpointerup = e => {
    dedos.delete(e.pointerId); pinca = 0;
    if (!entrou || !toque || Math.hypot(e.clientX - toque.x, e.clientY - toque.y) > 10) return;
    raio.setFromCamera({ x: e.clientX / innerWidth * 2 - 1, y: 1 - e.clientY / innerHeight * 2 }, camera);
    const achou = raio.intersectObjects(orbita.map(o => o.s)).find(h => h.object.userData.frase);
    if (achou) abrirPalavra(achou.object.userData.frase);
  };
  tela.onpointermove = e => {
    const antes = dedos.get(e.pointerId);
    if (!antes) return;
    dedos.set(e.pointerId, e);
    if (dedos.size === 2) {
      const [a, b] = [...dedos.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      if (pinca) zoom = limitar(zoom * pinca / d, .5, 1.8);
      pinca = d;
    } else {
      giro += (e.clientX - antes.clientX) * .005;
      incl = limitar(incl + (e.clientY - antes.clientY) * .003, .1, 1.3);
    }
  };
  tela.onwheel = e => zoom = limitar(zoom + e.deltaY * .001, .5, 1.8);

  const relogio = new THREE.Clock();
  (function animar() {
    requestAnimationFrame(animar);
    if (window.pausaGalaxia) return; // economiza bateria
    const t = relogio.getElapsedTime();
    // voo de entrada: a câmera mergulha até a galáxia
    const p = entrou ? Math.min(1, (performance.now() - entrou) / 4000) : 0, s = 1 - (1 - p) ** 3;
    const dist = 26 * Math.max(1, .8 / camera.aspect) * zoom + (1 - s) * 90;
    const elev = 1.5 + (incl - 1.5) * s;
    camera.position.set(Math.sin(giro) * Math.cos(elev) * dist, Math.sin(elev) * dist, Math.cos(giro) * Math.cos(elev) * dist);
    camera.lookAt(0, 3, 0);
    galaxia.rotation.y = -t * .15;
    poeira.rotation.y = t * .01;
    coracao.position.y = 7 + Math.sin(t) * .3;
    coracao.rotation.y = giro + Math.sin(t * .5) * .6;
    coracao.scale.setScalar(1 + Math.max(0, Math.sin(t * 3.5)) ** 4 * .08);
    orbita.forEach(o => {
      const a = o.angulo + t * .12;
      o.s.position.set(Math.cos(a) * o.raio, o.y, Math.sin(a) * o.raio);
    });
    renderer.render(cena, camera);
  })();
}

try { iniciar3D(); } catch (e) { console.warn("3D indisponível:", e); }
