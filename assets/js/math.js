// Renders the equations in a post with KaTeX.
// Jekyll turns $$...$$ in Markdown into \( ... \) inline and \[ ... \] on its own line.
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
