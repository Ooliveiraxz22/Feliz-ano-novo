// Buquê de tulipas e coração de "eu te amo"
(() => {
  const AMOR = ["Te amo", "Eu te amo", "I love you", "Je t'aime", "Ti amo", "Ich liebe dich", "愛してる", "사랑해", "我爱你",
    "Seni seviyorum", "Jag älskar dig", "Kocham cię", "Anh yêu em", "Aku cinta kamu", "Ik hou van jou", "Σ' αγαπώ",
    "Я тебя люблю", "Я тебе кохаю", "ฉันรักเธอ", "मैं तुमसे प्यार करता हूँ"];

  const tela = document.createElement("canvas"), c = tela.getContext("2d");
  const fechar = document.createElement("button"), menu = document.createElement("div");
  tela.style.cssText = "z-index:5;background:#0d0508;width:100%;height:100%;display:none";
  fechar.textContent = "✕ Voltar";
  fechar.style.cssText = "position:fixed;z-index:6;left:12px;top:calc(12px + env(safe-area-inset-top));margin:0;display:none";
  menu.style.cssText = "position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom));display:none;gap:10px";
  document.body.append(tela, menu, fechar);

  let modo = null, inicio = 0, W = 0, H = 0, frases = [];
  const sorte = a => a[Math.random() * a.length | 0];
  const R = Math.random;

  // arraste para girar em 3D
  let arraste = 0, ultimo = null;
  tela.style.touchAction = "none";
  tela.onpointerdown = e => { ultimo = e.clientX; tela.setPointerCapture(e.pointerId); };
  tela.onpointermove = e => { if (ultimo !== null) { arraste += (e.clientX - ultimo) * .01; ultimo = e.clientX; } };
  tela.onpointerup = tela.onpointercancel = () => ultimo = null;
  const sombras = {};
  function sombra(cor, z, fundo) { // mais escuro quanto mais atrás
    const nivel = Math.max(0, Math.min(7, Math.round((z / fundo + 1) * 3.5)));
    return sombras[cor + nivel] ||= "#" + [1, 3, 5].map(i =>
      Math.round(parseInt(cor.substr(i, 2), 16) * (.4 + nivel * .086)).toString(16).padStart(2, "0")).join("");
  }

  // ---------- buquê: pontos em 3D ----------
  const flores = [];
  function p(x, y, z, cor) {
    flores.push({ x, y, z, cor, ox: (R() - .5) * 30, oy: (R() - .5) * 34, atraso: (y + 8) / 14 });
  }
  for (let i = 0; i < 2600; i++) { // papel
    const a = R() * Math.PI * 2, topo = 3.6 - 4.2 * Math.max(0, Math.cos(a)) ** 2;
    const y = -4 + Math.sqrt(R()) * (topo + 4), r = .9 + (y + 4) * .7;
    p(Math.sin(a) * r, y, Math.cos(a) * r, topo - y < .25 ? "#e6c9a0" : sorte(["#a9825a", "#94704c", "#bd976b"]));
  }
  for (let i = 0; i < 700; i++) { // base
    const a = R() * Math.PI * 2, u = R(), r = .9 + u * 1.3;
    p(Math.sin(a) * r, -4 - u * 3, Math.cos(a) * r, sorte(["#a9825a", "#8a6644", "#bd976b"]));
  }
  for (let l = 0; l < 12; l++) { // lírios azuis
    const d = Math.sqrt((l + .3) / 12) * 4.5, g = l * 2.4;
    const cx = Math.sin(g) * d, cz = Math.cos(g) * d, cy = 5.3 - d * d * .08 - cz * .2;
    const unit = v => { const t = Math.hypot(...v); return v.map(a => a / t); };
    const n = unit([cx * .16, .65, cz * .16 + .55]), e1 = unit([n[2], 0, -n[0]]);
    const e2 = [n[1] * e1[2] - n[2] * e1[1], n[2] * e1[0] - n[0] * e1[2], n[0] * e1[1] - n[1] * e1[0]];
    const ponto = (ang, r, lado, alt, cor) => {
      const co = Math.cos(ang), se = Math.sin(ang);
      const q = [0, 1, 2].map(k => e1[k] * (co * r - se * lado) + e2[k] * (se * r + co * lado) + n[k] * alt);
      p(cx + q[0], cy + q[1], cz + q[2], cor);
    };
    for (let i = 0; i < 780; i++) {
      const ang = (i % 6) * Math.PI / 3 + l, u = Math.sqrt(R()), w = R() * 2 - 1;
      const cor = Math.abs(w) > .82 ? "#cfe6ff" : Math.abs(w) < .1 ? "#1535b5"
        : u < .55 && R() < .06 ? "#0a1a66" : u < .25 ? "#a9d4ff" : sorte(["#2f6bff", "#3d86ff", "#2457e0"]);
      ponto(ang, u * 2.1, w * .6 * Math.sin(Math.PI * u ** .8), u * 1.3 - u * u * .9 + Math.abs(w) * .18, cor);
    }
    for (let k = 0; k < 5; k++) for (let j = 0; j < 14; j++)
      ponto(k * 1.26, j * .05, 0, .2 + j * .1, j > 10 ? "#ffcf4d" : "#d6f0c0");
    for (let i = 0; i < 70; i++) { const u = R(); p(cx * u, -4 + (cy + 4) * u, cz * u, sorte(["#3f7a3a", "#5c9a4a"])); }
  }
  for (let i = 0; i < 600; i++) { // folhas
    const a = R() * Math.PI * 2, r = R() * 4;
    p(Math.sin(a) * r, 1 + R() * 3.5, Math.cos(a) * r, sorte(["#2f6b32", "#4d8c40", "#6aa352"]));
  }
  for (let i = 0; i < 900; i++) { // laço
    const s = i % 2 ? 1 : -1, t = R() * Math.PI * 2, u = R(), e = R() * .45;
    const rosa = sorte(["#4f8dff", "#2f6bff", "#8fbcff"]);
    if (i < 500) p(s * (1 - Math.cos(t)) * (1.3 - e * .5), -4 + Math.sin(t) * (1 - e), 2 + e, rosa);
    else p(s * (u * 2 + e), -4 - u * 3.8, 2 + e, rosa);
  }
  const petalas = Array.from({ length: 80 }, () => ({ x: R(), y: R(), v: .03 + R() * .06, f: R() * 7, t: 3 + R() * 5 }));

  const asa = []; // pontos de uma asa
  const curvaAsa = (a, xs, ys) => { let i = 1; while (i < xs.length - 1 && a > xs[i]) i++;
    return ys[i - 1] + (ys[i] - ys[i - 1]) * (a - xs[i - 1]) / (xs[i] - xs[i - 1]); };
  for (let x = .02; x < 1.1; x += .04) for (let y = -1; y < 1.1; y += .04) {
    const r = Math.hypot(x, y), a = Math.atan2(y, x) * 180 / Math.PI;
    const max = a > -12 && a < 72 ? curvaAsa(a, [-12, 2, 22, 42, 58, 72], [.4, .74, .96, 1.08, .8, 0])
      : a > -84 && a <= -12 ? curvaAsa(a, [-84, -70, -48, -28, -12], [0, .55, .8, .8, .68]) : 0;
    if (r < max) asa.push({ x, y, cor: r / max > .84 ? (R() < .08 ? "#ffffff" : "#101c55") : r / max < .4 ? "#8be4ff" : "#1c7dff" });
  }
  function borboleta(t, esc) {
    const bx = Math.sin(t * .7) * 4, by = 8.4 + Math.sin(t * 1.7) * .6, bz = 2 + Math.cos(t * .7) * 2;
    const bate = .15 + Math.abs(Math.sin(t * 7)) * .75, tam = 1.9, lista = [];
    const ponto = (x, y, z, cor, s) => {
      const persp = 24 / (24 - z);
      lista.push({ x: W / 2 + x * esc * persp, y: H / 2 - y * esc * persp, z, s: esc * s * persp, cor });
    };
    for (const q of asa) for (const lado of [-1, 1])
      ponto(bx + lado * q.x * Math.cos(bate) * tam, by + q.y * tam + q.x * Math.sin(bate) * .5, bz + q.x * Math.sin(bate) * tam, q.cor, .14);
    for (let i = 0; i < 24; i++) ponto(bx, by - .9 + i * .065, bz + .1, "#2a1d2e", .2);
    for (const lado of [-1, 1]) for (let i = 1; i < 10; i++) ponto(bx + lado * i * .06, by + .6 + i * .09, bz, "#bcd8ff", .08);
    return lista;
  }
  function buque(t) {
    const esc = Math.min(W / 15, H / 21), giro = Math.sin(t * .5) * .45 + arraste;
    const cos = Math.cos(giro), sen = Math.sin(giro);
    const lista = flores.map(q => {
      const k = 1 - (1 - Math.max(0, Math.min(1, (t - q.atraso * 1.5) / 1.8))) ** 3;
      const zg = q.z * cos - q.x * sen, z = zg * .91 + q.y * .42, persp = 24 / (24 - z);
      const x = (q.x * cos + q.z * sen) * k + q.ox * (1 - k), y = (q.y * .91 - zg * .42) * k + q.oy * (1 - k);
      return { x: W / 2 + x * esc * persp, y: H / 2 - y * esc * persp, z, s: esc * .3 * persp, cor: sombra(q.cor, z, 6) };
    }).concat(borboleta(t, esc)).sort((a, b) => a.z - b.z);
    for (const q of lista) { c.fillStyle = q.cor; c.fillRect(q.x, q.y, q.s, q.s); }
    c.fillStyle = "#8fc2ff";
    for (const q of petalas) {
      const y = ((q.y + t * q.v) % 1) * H, x = q.x * W + Math.sin(t + q.f) * 20;
      c.fillRect(x, y, q.t, q.t * (.5 + .5 * Math.abs(Math.sin(t * 2 + q.f))));
    }
    c.fillStyle = "#dcebff"; c.font = "600 22px 'Playfair Display', serif";
    c.fillText("Flores que nunca murcham, para você", W / 2, H - 36, W - 24);
  }

  // ---------- coração de frases ----------
  const contorno = Array.from({ length: 300 }, (_, i) => {
    const a = i / 300 * Math.PI * 2;
    return [16 * Math.sin(a) ** 3, 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)];
  });
  function montarCoracao() {
    frases = [];
    const esc = Math.min(W * .95 / 32, H * .8 / 29), passo = 1.15;
    for (let y = 11.3, linha = 0; y > -16; y -= passo, linha++) {
      const cortes = [];
      contorno.forEach(([x1, y1], i) => {
        const [x2, y2] = contorno[(i + 1) % contorno.length];
        if ((y1 > y) !== (y2 > y)) cortes.push(x1 + (y - y1) / (y2 - y1) * (x2 - x1));
      });
      cortes.sort((a, b) => a - b);
      for (let k = 0; k + 1 < cortes.length; k += 2) {
        const ini = cortes[k], larg = cortes[k + 1] - ini, palavras = [];
        let usado = 0;
        for (let tentativa = 0; tentativa < 80; tentativa++) {
          const texto = sorte(AMOR), tam = sorte([.8, .85, .95, 1.15]);
          c.font = `700 ${tam * 100}px Quicksand, sans-serif`;
          const l = c.measureText(texto).width / 100;
          if (usado + l <= larg) { palavras.push({ texto, tam, l }); usado += l + .4; }
        }
        const sobra = larg - palavras.reduce((a, q) => a + q.l, 0);
        const vao = palavras.length > 1 ? sobra / (palavras.length - 1) : 0;
        let x = ini + (palavras.length > 1 ? 0 : sobra / 2);
        for (const q of palavras) {
          const fonte = q.tam * esc, img = document.createElement("canvas"), g = img.getContext("2d");
          const lw = q.l * esc + 16, lh = fonte * 1.6 + 12;
          img.width = lw * 2; img.height = lh * 2; g.scale(2, 2);
          g.font = `700 ${fonte}px Quicksand, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
          g.fillStyle = sorte(["#ff3326", "#ff4133", "#f22a20", "#ff5040"]);
          g.shadowColor = "#ff2010"; g.shadowBlur = 8; g.fillText(q.texto, lw / 2, lh / 2);
          const px = x + q.l / 2, py = y + 2.5;
          frases.push({ img, lw, lh, x: px, y: py, esc, ordem: R(),
            z: 7 * Math.sqrt(Math.max(0, 1 - (px * px + (py - 1) ** 2) / 300)) });
          x += q.l + vao;
        }
      }
    }
    frases.sort((a, b) => a.ordem - b.ordem);
  }
  const INTERVALO = 0.3; // segundos entre cada par de frases (maior = mais lento)
  function coracao(t) {
    const pulso = 1 + Math.max(0, Math.sin(t * 3)) ** 4 * .025;
    const giro = Math.sin(t * .6) * .4 + arraste, cos = Math.cos(giro), sen = Math.sin(giro);
    c.textBaseline = "middle";
    frases.slice(0, 2 * (1 + Math.floor(t / INTERVALO))).forEach(f => {
      const z = f.z * cos - f.x * sen, persp = 60 / (60 - z), e = f.esc * persp * pulso;
      c.save();
      c.translate(W / 2 + (f.x * cos + f.z * sen) * e, H / 2 - f.y * e);
      c.scale(Math.max(.05, Math.abs(cos)) * persp * pulso, persp * pulso);
      c.drawImage(f.img, -f.lw / 2, -f.lh / 2, f.lw, f.lh);
      c.restore();
    });
    c.textBaseline = "alphabetic"; c.shadowBlur = 0;
  }

  function ajustar() {
    const d = Math.min(devicePixelRatio, 2);
    W = innerWidth; H = innerHeight; tela.width = W * d; tela.height = H * d;
    c.setTransform(d, 0, 0, d, 0, 0); c.textAlign = "center";
    if (modo === coracao) montarCoracao();
  }
  addEventListener("resize", () => modo && ajustar());

  function quadro() {
    if (!modo) return;
    c.clearRect(0, 0, W, H);
    modo((performance.now() - inicio) / 1000);
    requestAnimationFrame(quadro);
  }
  [["🌷", "Buquê", buque], ["❤️", "Coração", coracao]].forEach(([icone, nome, fn]) => {
    const b = document.createElement("button");
    b.textContent = `${icone} ${nome}`; b.style.margin = 0;
    b.onclick = () => {
      modo = fn; inicio = performance.now(); arraste = 0;
      tela.style.display = fechar.style.display = "block";
      ajustar(); quadro(); window.pausaGalaxia = true;
      tela.animate([{ transform: "perspective(900px) translateZ(-700px) rotateY(75deg)", opacity: 0 },
        { transform: "perspective(900px)", opacity: 1 }], { duration: 800, easing: "cubic-bezier(.2,.8,.2,1)" });
    };
    menu.append(b);
  });
  fechar.onclick = () => { window.pausaGalaxia = false; modo = null; tela.style.display = fechar.style.display = "none"; };
  document.getElementById("entrar").addEventListener("click", () => setTimeout(() => menu.style.display = "flex", 3500));
})();
