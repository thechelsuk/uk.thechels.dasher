(function () {
  var scene = document.querySelector(".scene");
  if (!scene) return;

  var canvas = scene.querySelector(".static");
  var context = canvas.getContext("2d");
  var buttons = document.querySelectorAll("[data-tv-theme]");
  var cards = scene.querySelectorAll(".stack .card");
  var dots = scene.querySelectorAll(".stack .dots i");
  var themes = ["ink", "plum", "sage", "christmas"];
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var visible = true;
  var chosen = false;
  var themeIndex = 0;
  var cardIndex = 0;
  var noiseFrame = 0;
  var timers = [];

  function reduced() {
    return motion.matches;
  }

  function noise() {
    var image = context.createImageData(canvas.width, canvas.height);
    var data = image.data;
    for (var i = 0; i < data.length; i += 4) {
      var value = Math.random() * 255;
      data[i] = data[i + 1] = data[i + 2] = value;
      data[i + 3] = 255;
    }
    context.putImageData(image, 0, 0);
    noiseFrame = requestAnimationFrame(noise);
  }

  function staticFor(ms, done) {
    scene.classList.add("booting");
    noise();
    setTimeout(function () {
      cancelAnimationFrame(noiseFrame);
      scene.classList.remove("booting");
      done();
    }, ms);
  }

  function boot() {
    if (reduced()) return;
    scene.classList.remove("on");
    setTimeout(function () {
      staticFor(1300, function () {
        scene.classList.add("on", "powering");
        setTimeout(function () { scene.classList.remove("powering"); }, 900);
        start();
      });
    }, 450);
  }

  function setTheme(name, quick) {
    themeIndex = Math.max(themes.indexOf(name), 0);
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", String(buttons[i].getAttribute("data-tv-theme") === name));
    }
    if (reduced() || quick) {
      scene.setAttribute("data-tv", name);
      return;
    }
    staticFor(220, function () {
      scene.setAttribute("data-tv", name);
      scene.classList.add("switching");
      setTimeout(function () { scene.classList.remove("switching"); }, 500);
    });
  }

  function showCard(index) {
    cardIndex = index % cards.length;
    for (var i = 0; i < cards.length; i++) {
      cards[i].classList.toggle("is-on", i === cardIndex);
      if (dots[i]) dots[i].classList.toggle("is-on", i === cardIndex);
    }
  }

  function stop() {
    while (timers.length) clearInterval(timers.pop());
  }

  function start() {
    stop();
    if (reduced() || !visible || !scene.classList.contains("on")) return;
    timers.push(setInterval(function () { showCard(cardIndex + 1); }, 4500));
    if (!chosen) {
      timers.push(setInterval(function () { setTheme(themes[(themeIndex + 1) % themes.length]); }, 9000));
    }
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function (event) {
      chosen = true;
      setTheme(event.currentTarget.getAttribute("data-tv-theme"));
      start();
    });
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      scene.classList.toggle("paused", !visible);
      if (visible) start(); else stop();
    }).observe(scene);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });

  if (motion.addEventListener) {
    motion.addEventListener("change", function () {
      if (reduced()) {
        stop();
        scene.classList.add("on");
      } else {
        start();
      }
    });
  }

  showCard(0);
  boot();
})();
