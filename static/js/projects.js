// Projects section: each question is a link; choosing one shows its project
// underneath and hides the others. Without JavaScript every project is shown.
(function () {
  "use strict";
  var questions = Array.prototype.slice.call(document.querySelectorAll(".questions a"));
  var projects = questions.map(function (q) {
    return document.getElementById(q.hash.slice(1));
  });
  if (!questions.length || projects.indexOf(null) !== -1) return;

  function show(index) {
    questions.forEach(function (q, i) {
      if (i === index) q.setAttribute("aria-current", "true");
      else q.removeAttribute("aria-current");
      projects[i].hidden = i !== index;
    });
  }

  function indexFromAddress() {
    for (var i = 0; i < questions.length; i++) {
      if (questions[i].hash === window.location.hash) return i;
    }
    return -1;
  }

  questions.forEach(function (q, i) {
    q.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(i);
      if (window.location.hash !== q.hash) history.pushState(null, "", q.hash);
      var box = projects[i].getBoundingClientRect();
      if (box.bottom > window.innerHeight - 12) projects[i].scrollIntoView({ block: "nearest" });
    });
  });

  window.addEventListener("hashchange", function () {
    var i = indexFromAddress();
    if (i >= 0) show(i);
  });

  // First load: the project named in the address, otherwise the first one.
  var start = indexFromAddress();
  show(start >= 0 ? start : 0);
  if (start >= 0) document.getElementById("projects").scrollIntoView();
})();
