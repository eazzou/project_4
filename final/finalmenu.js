(function () {
  window.myFunction = function () {
    var nav = document.getElementById("myTopnav");
    if (!nav) return;

    var isOpen = nav.classList.toggle("responsive");
    var btn = nav.querySelector(".icon");
    if (btn) btn.setAttribute("aria-expanded", String(isOpen));
  };

  window.showBrowserSize = function () {
    var el = document.getElementById("sizeInfo");
    if (!el) return;
    var w = window.innerWidth || document.documentElement.clientWidth;
    var h = window.innerHeight || document.documentElement.clientHeight;
    el.textContent = w + "×" + h;
  };

  window.addEventListener("resize", function () {
    var nav = document.getElementById("myTopnav");
    if (!nav) return;
    if (window.innerWidth > 660 && nav.classList.contains("responsive")) {
      nav.classList.remove("responsive");
      var btn = nav.querySelector(".icon");
      if (btn) btn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var nav = document.getElementById("myTopnav");
      if (nav && nav.classList.contains("responsive")) {
        nav.classList.remove("responsive");
        var btn = nav.querySelector(".icon");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    }
  });

})();