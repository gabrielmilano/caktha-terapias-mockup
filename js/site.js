/* Caktha — prévia. Pilares interativos + animações leves (GSAP). Sem GSAP, tudo continua visível. */
(function () {
    "use strict";
    var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Topo ganha linha ao rolar
    var topo = document.querySelector(".topo");
    var marcarTopo = function () { topo.classList.toggle("rolou", window.scrollY > 8); };
    window.addEventListener("scroll", marcarTopo, { passive: true });
    marcarTopo();

    // Pilares: um aberto por vez (toque/clique; no computador, também ao passar o mouse)
    var pilares = Array.prototype.slice.call(document.querySelectorAll(".pilar"));
    function abrir(p) {
        pilares.forEach(function (q) {
            var ativo = q === p;
            q.classList.toggle("ativo", ativo);
            q.querySelector(".pilar-bt").setAttribute("aria-expanded", ativo ? "true" : "false");
        });
    }
    pilares.forEach(function (p) {
        p.querySelector(".pilar-bt").addEventListener("click", function () { abrir(p); });
        if (mouse) p.addEventListener("mouseenter", function () { abrir(p); });
    });

    window.addEventListener("load", function () {
        if (!window.gsap) return;
        var gsap = window.gsap;
        if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
        var desloca = function (v) { return reduz ? 0 : v; };

        // Entrada: o letreiro monta letra a letra, como a logo
        var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".marca-letras .l", { opacity: 0, y: desloca(60), rotate: desloca(-8), duration: .8, stagger: .09 })
          .from(".l-a .coracao", { scale: reduz ? 1 : 0, transformOrigin: "50% 60%", opacity: 0, duration: .5, ease: "back.out(3)" }, "-=.25")
          .from(".marca-sub", { opacity: 0, y: desloca(12), duration: .6 }, "-=.3")
          .from(".marca-sub .traco", { scaleX: reduz ? 1 : 0, transformOrigin: "center", duration: .6 }, "<")
          .from(".heroi-frase, .heroi-acoes", { opacity: 0, y: desloca(16), duration: .6, stagger: .1 }, "-=.3")
          .from(".heroi-arte img", { opacity: 0, scale: reduz ? 1 : .9, duration: 1.1 }, .25);

        if (!window.ScrollTrigger) return;

        // Pilares acendem um a um
        gsap.from(".pilar", {
            opacity: 0, y: desloca(40), duration: .7, stagger: .09, ease: "power2.out",
            scrollTrigger: { trigger: ".pilares", start: "top 82%" }
        });

        // Linha da vida se desenha com a rolagem; cada fase aparece quando a linha chega nela
        gsap.from(".linha-faixa span", {
            scaleX: window.innerWidth > 960 ? 0 : 1, scaleY: window.innerWidth > 960 ? 1 : 0, ease: "none",
            scrollTrigger: { trigger: ".linha-vida", start: "top 75%", end: "bottom 60%", scrub: reduz ? false : .6 }
        });
        gsap.utils.toArray(".fase").forEach(function (f, i) {
            gsap.from(f, {
                opacity: 0, y: desloca(30), duration: .7, delay: i * .08, ease: "power2.out",
                scrollTrigger: { trigger: f, start: "top 85%" }
            });
        });

        gsap.from(".passos li", {
            opacity: 0, x: desloca(-20), duration: .6, stagger: .12, ease: "power2.out",
            scrollTrigger: { trigger: ".passos", start: "top 80%" }
        });
        gsap.from(".faixa-marca p", {
            opacity: 0, scale: reduz ? 1 : .96, duration: .8, ease: "power2.out",
            scrollTrigger: { trigger: ".faixa-marca", start: "top 88%" }
        });
    });
})();
