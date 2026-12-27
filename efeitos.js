// Efeitos 3D: inclinação, giro dos cartões, deslizar e botões com profundidade
(() => {
  const css = document.createElement("style");
  css.textContent = `
  .tela{perspective:1100px}
  .cartao{transform-style:preserve-3d;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));
    transition:transform .5s cubic-bezier(.2,.8,.2,1)}
  .tela.some .cartao{transform:translateZ(-600px) rotateY(100deg)}
  .cartao>*{transform:translateZ(35px)}
  .figura{animation:flutua 3.5s ease-in-out infinite}
  @keyframes flutua{50%{transform:translateZ(70px) translateY(-8px) rotateY(14deg)}}
  button{transition:transform .2s,box-shadow .2s;touch-action:manipulation;
    box-shadow:0 6px 0 #8c0010,0 12px 26px #ff1f2d77!important}
  button:hover{transform:perspective(400px) translateY(-3px) rotateX(14deg)}
  button:active{transform:translateY(5px);box-shadow:0 1px 0 #8c0010!important}
  @media (max-height:560px){.figura{height:100px;font-size:64px}.figura img{max-height:100px}.cartao{padding:16px}}
  @media (max-width:360px){button{padding:11px 16px;font-size:.9rem}}
  @media (prefers-reduced-motion:reduce){.figura{animation:none}}`;
  document.head.append(css);

  const raiz = document.documentElement.style;
  addEventListener("pointermove", e => {
    raiz.setProperty("--ry", (e.clientX / innerWidth - .5) * 14 + "deg");
    raiz.setProperty("--rx", (.5 - e.clientY / innerHeight) * 10 + "deg");
  });

  const cartas = document.getElementById("cartas"), cartao = cartas.querySelector(".cartao");
  let sentido = 1, x0 = null;
  new MutationObserver(() => cartao.animate(
    [{ transform: `translateX(${sentido * 70}%) translateZ(-500px) rotateY(${sentido * -80}deg)`, opacity: 0 },
     { transform: "none", opacity: 1 }], { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)" }
  )).observe(document.getElementById("titulo"), { childList: true });

  // deslizar ou usar as setas para trocar de cartão
  function passar(d) {
    sentido = d;
    if (d > 0) document.getElementById("proximo").click();
    else if (atual > 0 && atual < CARTAS.length) mostrar(atual - 1);
    sentido = 1;
  }
  cartas.addEventListener("pointerdown", e => x0 = e.clientX);
  cartas.addEventListener("pointerup", e => {
    if (x0 !== null && Math.abs(e.clientX - x0) > 50) passar(e.clientX < x0 ? 1 : -1);
    x0 = null;
  });
  addEventListener("keydown", e => {
    if (cartas.classList.contains("some")) return;
    if (e.key === "ArrowRight") passar(1);
    if (e.key === "ArrowLeft") passar(-1);
    if (e.key === "Escape") cartas.classList.add("some");
  });
})();
