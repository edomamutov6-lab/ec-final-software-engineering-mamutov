(function () {
  "use strict";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Закрыть" : "Меню";
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A" && nav.classList.contains("is-open")) toggle.click();
  });

  // Prism rays <-> track list
  var raysGroup = document.querySelector(".rays");
  var rays = document.querySelectorAll(".ray");
  var tracks = document.querySelectorAll(".track");

  function highlight(id) {
    raysGroup.classList.toggle("has-active", Boolean(id));
    rays.forEach(function (r) { r.classList.toggle("is-active", r.dataset.track === id); });
    tracks.forEach(function (t) { t.classList.toggle("is-active", t.dataset.track === id); });
  }

  function currentOpen() {
    var open = document.querySelector(".track.is-open");
    return open ? open.dataset.track : null;
  }

  function openTrack(id, scroll) {
    tracks.forEach(function (t) {
      var match = t.dataset.track === id;
      var isOpen = match && !t.classList.contains("is-open");
      t.classList.toggle("is-open", isOpen);
      t.querySelector(".track-head").setAttribute("aria-expanded", String(isOpen));
      if (isOpen && scroll) t.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    highlight(currentOpen());
  }

  rays.forEach(function (ray) {
    ray.addEventListener("mouseenter", function () { highlight(ray.dataset.track); });
    ray.addEventListener("mouseleave", function () { highlight(currentOpen()); });
    ray.addEventListener("click", function () {
      var t = document.querySelector('.track[data-track="' + ray.dataset.track + '"]');
      if (!t.classList.contains("is-open")) openTrack(ray.dataset.track, true);
      else t.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  tracks.forEach(function (t) {
    t.querySelector(".track-head").addEventListener("click", function () { openTrack(t.dataset.track, false); });
    t.addEventListener("mouseenter", function () { highlight(t.dataset.track); });
    t.addEventListener("mouseleave", function () { highlight(currentOpen()); });
  });

  // Application form (client-side only)
  var form = document.getElementById("apply-form");
  var status = document.getElementById("form-status");

  function check(input, errorId, valid) {
    var err = document.getElementById(errorId);
    err.hidden = valid;
    input.setAttribute("aria-invalid", String(!valid));
    if (valid) input.removeAttribute("aria-describedby");
    else input.setAttribute("aria-describedby", errorId);
    return valid;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements.name;
    var phone = form.elements.phone;
    var okName = check(name, "e-name", name.value.trim().length >= 2);
    var okPhone = check(phone, "e-phone", phone.value.replace(/\D/g, "").length >= 9);

    status.classList.remove("ok");
    if (!okName || !okPhone) {
      status.textContent = "Проверьте выделенные поля.";
      (okName ? phone : name).focus();
      return;
    }
    status.textContent = "Заявка отправлена. Куратор позвонит в течение двух рабочих дней.";
    status.classList.add("ok");
    form.reset();
  });
})();
