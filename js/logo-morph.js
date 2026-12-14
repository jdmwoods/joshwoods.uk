/* Logo -> back-arrow morph on hover/focus.
   Each stroke of the logo is drawn as a centreline path; on hover every point
   slides to its place in the arrow. Works in all browsers (no CSS `d` needed). */
(function () {
  var DURATION = 700; // ms – raise for a slower morph

  // Each shape: a path template ('#' = number) plus start (logo) and end (arrow) values.
  var SHAPES = {
    // Main stroke: top -> left point -> corner -> bottom -> right  ==>  arrow head
    head: {
      tpl: 'M#,#L#,#L#,#L#,#L#,#',
      from: [23.29, 9.88, 9.88, 23.29, 18.82, 23.29, 18.82, 32.22, 27.75, 23.29],
      to:   [21.04, 14.69, 10.84, 24.89, 21.04, 35.09, 21.04, 35.09, 21.04, 35.09]
    },
    // Short dash  ==>  arrow shaft
    shaft: {
      tpl: 'M#,#L#,#',
      from: [23.29, 18.82, 27.75, 14.35],
      to:   [10.84, 24.89, 38.95, 24.89]
    },
    // Curved stroke  ==>  retracts into the end of the shaft
    curve: {
      tpl: 'M#,#L#,#C#,# #,# #,#C#,# #,# #,#',
      from: [32.22, 18.82, 36.69, 23.29, 39.15, 25.75, 38.15, 30.75, 34.45, 34.45,
             30.75, 38.15, 25.75, 39.15, 23.29, 36.69],
      to:   [38.95, 24.89, 38.95, 24.89, 38.95, 24.89, 38.95, 24.89, 38.95, 24.89,
             38.95, 24.89, 38.95, 24.89, 38.95, 24.89],
      fade: true
    }
  };

  function ease(t) { // easeInOutCubic
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function build(shape, t) {
    var i = 0;
    return shape.tpl.replace(/#/g, function () {
      var v = shape.from[i] + (shape.to[i] - shape.from[i]) * t;
      i++;
      return v.toFixed(2);
    });
  }

  function setup(svg) {
    var link = svg.closest('a') || svg;
    var paths = {};
    Object.keys(SHAPES).forEach(function (k) {
      paths[k] = svg.querySelector('[data-shape="' + k + '"]');
    });

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var progress = 0, target = 0, last = null, raf = null;

    function draw() {
      var t = ease(progress);
      Object.keys(SHAPES).forEach(function (k) {
        var p = paths[k];
        if (!p) return;
        p.setAttribute('d', build(SHAPES[k], t));
        if (SHAPES[k].fade) p.style.opacity = Math.max(0, 1 - t / 0.6);
      });
    }

    function step(now) {
      if (last === null) last = now;
      var delta = (now - last) / (reduce ? 1 : DURATION);
      last = now;
      progress = target > progress ? Math.min(target, progress + delta)
                                   : Math.max(target, progress - delta);
      draw();
      if (progress !== target) raf = requestAnimationFrame(step);
      else { raf = null; last = null; }
    }

    function go(to) {
      target = to;
      if (!raf) raf = requestAnimationFrame(step);
    }

    link.addEventListener('mouseenter', function () { go(1); });
    link.addEventListener('mouseleave', function () { go(0); });
    link.addEventListener('focus', function () { go(1); });
    link.addEventListener('blur', function () { go(0); });
    draw();
  }

  var svgs = document.querySelectorAll('.logo-morph');
  for (var i = 0; i < svgs.length; i++) setup(svgs[i]);
})();
