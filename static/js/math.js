// Renders the equations in a post with KaTeX.
// Hugo passes $...$ and $$...$$ through as \( ... \) and \[ ... \].
(function () {
  "use strict";
  var prose = document.querySelector(".prose");
  if (!prose || typeof renderMathInElement !== "function") return;
  renderMathInElement(prose, {
    delimiters: [
      { left: "\\[", right: "\\]", display: true },
      { left: "\\(", right: "\\)", display: false }
    ],
    throwOnError: false
  });
})();
