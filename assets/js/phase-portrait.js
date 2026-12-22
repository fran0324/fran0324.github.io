/* Fig. 1 on the home page: the phase portrait of a two-unit recurrent network,

       dx/dt = -x + W tanh(x),     W = [[A, -B], [B, A]].

   With A > 1 the origin is an unstable spiral, and tanh keeps everything
   bounded, so every other state ends up on a single limit cycle. Clicking
   the plot drops a state and draws where the dynamics take it.

   To change the picture, edit A and B below. */
(function () {
  "use strict";

  var canvas = document.getElementById("phase");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var button = document.getElementById("drop");

  var A = 1.6, B = 2.2;   // the weights
  var H = 0.02;           // integration step (model time)
  var RANGE = 3;          // the plot shows -RANGE..RANGE on both axes
  var SPEED = 4.5;        // model time drawn per second of animation
  var MAX_TRAILS = 7;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var darkScheme = window.matchMedia("(prefers-color-scheme: dark)");

  // ----- the dynamics -----

  function flow(x, y) {
    var u = Math.tanh(x), v = Math.tanh(y);
    return [-x + A * u - B * v, -y + B * u + A * v];
  }

  function rk4(p) {
    var k1 = flow(p[0], p[1]);
    var k2 = flow(p[0] + H / 2 * k1[0], p[1] + H / 2 * k1[1]);
    var k3 = flow(p[0] + H / 2 * k2[0], p[1] + H / 2 * k2[1]);
    var k4 = flow(p[0] + H * k3[0], p[1] + H * k3[1]);
    return [
      p[0] + H / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
      p[1] + H / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
    ];
  }

  // One lap of the limit cycle: run long enough to land on it, then record
  // until the state comes back to where the recording started.
  var cycle = (function () {
    var p = [1, 0], pts = [], i;
    for (i = 0; i < 4000; i++) p = rk4(p);
    var start = p;
    for (i = 0; i < 2000; i++) {
      pts.push(p);
      p = rk4(p);
      if (i > 20 && Math.hypot(p[0] - start[0], p[1] - start[1]) < 0.03) break;
    }
    pts.push(start);
    return pts;
  })();

  function distanceToCycle(p) {
    var best = Infinity;
    for (var i = 0; i < cycle.length; i += 2) {
      var d = Math.hypot(cycle[i][0] - p[0], cycle[i][1] - p[1]);
      if (d < best) best = d;
    }
    return best;
  }

  // The path a dropped state follows until it has settled on the cycle.
  function trajectory(x, y) {
    var p = [x, y], pts = [p], settledAt = -1;
    for (var i = 0; i < 3000; i++) {
      p = rk4(p);
      pts.push(p);
      if (settledAt < 0 && distanceToCycle(p) < 0.02) settledAt = i;
      if (settledAt >= 0 && i - settledAt > 25) break;
    }
    return pts;
  }

  // ----- drawing -----

  var dpr = 1, box = { left: 0, top: 0, size: 0 };
  var backdrop = null;   // axes, direction field and limit cycle, painted once
  var trails = [];
  var frameRequest = 0;

  function sx(x) { return box.left + (x + RANGE) / (2 * RANGE) * box.size; }
  function sy(y) { return box.top + (RANGE - y) / (2 * RANGE) * box.size; }

  function palette() {
    var style = getComputedStyle(document.documentElement);
    function read(name) { return style.getPropertyValue(name).trim(); }
    return {
      paper: read("--paper"), ink: read("--ink"), muted: read("--muted"),
      excite: read("--excite"), emit: read("--emit")
    };
  }

  function withAlpha(hex, alpha) {
    var n = parseInt(hex.replace("#", ""), 16);
    return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + alpha + ")";
  }

  function layout() {
    var rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    var left = 30, bottom = 26, top = 4, right = 4;   // room for tick labels
    var size = Math.max(10, Math.min(rect.width - left - right, rect.height - top - bottom));
    box = { left: left, top: top, size: size };
  }

  function paintBackdrop() {
    var c = palette();
    backdrop = document.createElement("canvas");
    backdrop.width = canvas.width;
    backdrop.height = canvas.height;
    var g = backdrop.getContext("2d");
    g.scale(dpr, dpr);
    g.lineCap = "round";
    g.lineJoin = "round";

    g.save();
    g.beginPath();
    g.rect(box.left, box.top, box.size, box.size);
    g.clip();

    // Direction field: short streaks that fade in along the flow.
    var cells = Math.max(9, Math.round(box.size / 28));
    var cell = 2 * RANGE / cells;
    var streak = cell * 0.62, parts = 6;
    g.lineWidth = 1;
    for (var i = 0; i < cells; i++) {
      for (var j = 0; j < cells; j++) {
        var x = -RANGE + (i + 0.5) * cell, y = -RANGE + (j + 0.5) * cell;
        var x0 = x, y0 = y;
        g.beginPath();
        g.moveTo(sx(x), sy(y));
        for (var k = 0; k < parts; k++) {
          var v = flow(x, y), speed = Math.hypot(v[0], v[1]);
          if (speed < 1e-6) break;
          x += v[0] / speed * streak / parts;
          y += v[1] / speed * streak / parts;
          g.lineTo(sx(x), sy(y));
        }
        var fade = g.createLinearGradient(sx(x0), sy(y0), sx(x), sy(y));
        fade.addColorStop(0, withAlpha(c.muted, 0));
        fade.addColorStop(1, withAlpha(c.muted, 0.6));
        g.strokeStyle = fade;
        g.stroke();
      }
    }

    // The limit cycle.
    g.beginPath();
    cycle.forEach(function (p, n) {
      if (n === 0) g.moveTo(sx(p[0]), sy(p[1])); else g.lineTo(sx(p[0]), sy(p[1]));
    });
    g.strokeStyle = c.ink;
    g.lineWidth = 1.6;
    g.stroke();

    // The unstable fixed point at the origin (open circle, by convention).
    g.beginPath();
    g.arc(sx(0), sy(0), 3.5, 0, 2 * Math.PI);
    g.fillStyle = c.paper;
    g.fill();
    g.lineWidth = 1.2;
    g.stroke();
    g.restore();

    // Frame, ticks and labels, like a plot in a paper.
    g.strokeStyle = c.ink;
    g.lineWidth = 1;
    g.strokeRect(box.left + 0.5, box.top + 0.5, box.size - 1, box.size - 1);

    g.fillStyle = c.muted;
    g.font = '400 11px "Fira Sans", Helvetica, Arial, sans-serif';
    for (var t = -RANGE + 1; t < RANGE; t++) {
      var px = Math.round(sx(t)) + 0.5, py = Math.round(sy(t)) + 0.5;
      var bottomEdge = box.top + box.size;
      g.beginPath();
      g.moveTo(px, bottomEdge); g.lineTo(px, bottomEdge - 4);
      g.moveTo(box.left, py); g.lineTo(box.left + 4, py);
      g.stroke();
      if (t % 2 === 0) {
        var label = (t < 0 ? "\u2212" : "") + Math.abs(t);
        g.textAlign = "center"; g.textBaseline = "top";
        g.fillText(label, px, bottomEdge + 6);
        g.textAlign = "right"; g.textBaseline = "middle";
        g.fillText(label, box.left - 7, py);
      }
    }

    // Axis names: x1 along the bottom, x2 up the side.
    g.fillStyle = c.ink;
    axisName(g, "1", box.left + box.size - 14, box.top + box.size + 5, "top");
    axisName(g, "2", box.left - 18, box.top + 12, "middle");
  }

  function axisName(g, index, x, y, baseline) {
    g.textAlign = "left";
    g.textBaseline = baseline;
    g.font = 'italic 400 15px "STIX Two Text", "Times New Roman", serif';
    g.fillText("x", x, y);
    var w = g.measureText("x").width;
    g.font = '400 10px "STIX Two Text", "Times New Roman", serif';
    g.fillText(index, x + w + 1, y + (baseline === "top" ? 7 : 5));
  }

  function draw(now) {
    frameRequest = 0;
    var c = palette();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (backdrop) ctx.drawImage(backdrop, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.save();
    ctx.beginPath();
    ctx.rect(box.left, box.top, box.size, box.size);
    ctx.clip();

    var moving = false;
    trails.forEach(function (trail) {
      if (!trail.settled) {
        var shown = 1 + Math.floor((now - trail.born) / 1000 * SPEED / H);
        trail.shown = Math.min(trail.points.length, Math.max(trail.shown, shown));
        if (trail.shown >= trail.points.length) trail.settled = true; else moving = true;
      }
      var pts = trail.points, last = pts[trail.shown - 1];

      ctx.beginPath();
      ctx.moveTo(sx(pts[0][0]), sy(pts[0][1]));
      for (var i = 1; i < trail.shown; i++) ctx.lineTo(sx(pts[i][0]), sy(pts[i][1]));
      ctx.strokeStyle = withAlpha(c.excite, trail.settled ? 0.5 : 0.95);
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Where it was dropped.
      ctx.beginPath();
      ctx.arc(sx(pts[0][0]), sy(pts[0][1]), 2.5, 0, 2 * Math.PI);
      ctx.strokeStyle = c.excite;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Where it is now: blue while moving, green once it has settled.
      ctx.beginPath();
      ctx.arc(sx(last[0]), sy(last[1]), 4, 0, 2 * Math.PI);
      ctx.fillStyle = trail.settled ? c.emit : c.excite;
      ctx.fill();
    });
    ctx.restore();

    if (moving) requestFrame();
  }

  function requestFrame() {
    if (!frameRequest) frameRequest = requestAnimationFrame(draw);
  }

  function drop(x, y) {
    var points = trajectory(x, y);
    var instant = reduceMotion.matches;
    trails.push({
      points: points,
      born: performance.now(),
      shown: instant ? points.length : 1,
      settled: instant
    });
    if (trails.length > MAX_TRAILS) trails.shift();
    requestFrame();
  }

  function repaint() {
    layout();
    paintBackdrop();
    requestFrame();
  }

  // ----- events -----

  canvas.addEventListener("click", function (event) {
    var rect = canvas.getBoundingClientRect();
    var x = (event.clientX - rect.left - box.left) / box.size * 2 * RANGE - RANGE;
    var y = RANGE - (event.clientY - rect.top - box.top) / box.size * 2 * RANGE;
    if (Math.abs(x) <= RANGE && Math.abs(y) <= RANGE) drop(x, y);
  });

  if (button) {
    button.addEventListener("click", function () {
      var reach = RANGE - 0.2;
      drop((Math.random() * 2 - 1) * reach, (Math.random() * 2 - 1) * reach);
    });
  }

  if (darkScheme.addEventListener) darkScheme.addEventListener("change", repaint);
  if (window.ResizeObserver) new ResizeObserver(repaint).observe(canvas);
  else window.addEventListener("resize", repaint);

  // ----- start -----

  function start() {
    repaint();
    // Two examples to begin with: one from beside the center, one from outside.
    var begin = function () { drop(0.05, 0.02); drop(2.7, 1.2); };
    if (!window.IntersectionObserver) return begin();
    var seen = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { seen.disconnect(); begin(); }
    }, { threshold: 0.4 });
    seen.observe(canvas);
  }

  var fonts = document.fonts;
  if (fonts && fonts.load) {
    Promise.all([
      fonts.load('italic 15px "STIX Two Text"'),
      fonts.load('11px "Fira Sans"')
    ]).then(start, start);
  } else {
    start();
  }
})();
