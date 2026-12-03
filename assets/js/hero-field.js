// Home hero background: signal waves on the left turning into a connected network on the right.
(function () {
  var canvas = document.querySelector('.hero-field canvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var width = 0, height = 0, ratio = 1, nodes = [], pulses = [], color = '120,160,255', frame = 0, visible = true, start = performance.now();

  function readColor() {
    var probe = document.createElement('span');
    probe.style.color = 'var(--global-theme-color)';
    document.body.appendChild(probe);
    var match = getComputedStyle(probe).color.match(/[\d.]+/g);
    document.body.removeChild(probe);
    if (match && match.length >= 3) color = match.slice(0, 3).join(',');
  }

  function resize() {
    var box = canvas.parentNode.getBoundingClientRect();
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(box.width, 1);
    height = Math.max(box.height, 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    var count = Math.round(Math.min(70, Math.max(22, width / 22)));
    nodes = [];
    for (var i = 0; i < count; i++) {
      // Nodes gather towards the right, where the waves resolve into a network.
      var x = Math.pow(Math.random(), 0.55);
      nodes.push({ x: width * (0.3 + 0.72 * x), y: Math.random() * height, vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.16, r: 1 + Math.random() * 1.8 });
    }
    pulses = [];
  }

  function waves(t) {
    var lines = 5;
    for (var i = 0; i < lines; i++) {
      var base = height * (0.3 + 0.1 * i);
      var amplitude = 16 + i * 6;
      var gradient = ctx.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, 'rgba(' + color + ',0)');
      gradient.addColorStop(0.18, 'rgba(' + color + ',' + (0.3 - i * 0.035) + ')');
      gradient.addColorStop(0.62, 'rgba(' + color + ',' + (0.12 - i * 0.015) + ')');
      gradient.addColorStop(0.85, 'rgba(' + color + ',0)');
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (var x = 0; x <= width; x += 6) {
        var fade = 1 - Math.min(1, x / (width * 0.9));
        var y = base + Math.sin(x * 0.011 + t * (0.5 + i * 0.07) + i * 1.3) * amplitude * fade
          + Math.sin(x * 0.027 - t * 0.35 + i) * amplitude * 0.35 * fade;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  function network(moving) {
    var reach = Math.min(170, width * 0.14 + 60);
    for (var i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      if (moving) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < width * 0.25 || a.x > width + 20) a.vx = -a.vx;
        if (a.y < -20 || a.y > height + 20) a.vy = -a.vy;
      }
      for (var j = i + 1; j < nodes.length; j++) {
        var b = nodes[j];
        var dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < reach) {
          ctx.strokeStyle = 'rgba(' + color + ',' + (0.2 * (1 - d / reach)) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          if (moving && pulses.length < 7 && Math.random() < 0.0009) pulses.push({ a: a, b: b, p: 0 });
        }
      }
    }
    for (var k = 0; k < nodes.length; k++) {
      var n = nodes[k];
      ctx.fillStyle = 'rgba(' + color + ',0.6)';
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
    }
    for (var m = pulses.length - 1; m >= 0; m--) {
      var pulse = pulses[m];
      pulse.p += 0.012;
      if (pulse.p >= 1) { pulses.splice(m, 1); continue; }
      var px = pulse.a.x + (pulse.b.x - pulse.a.x) * pulse.p, py = pulse.a.y + (pulse.b.y - pulse.a.y) * pulse.p;
      ctx.fillStyle = 'rgba(' + color + ',0.95)';
      ctx.beginPath(); ctx.arc(px, py, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(' + color + ',0.18)';
      ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
    }
  }

  function draw(now) {
    frame = 0;
    var moving = !reduce.matches;
    ctx.clearRect(0, 0, width, height);
    waves(moving ? (now - start) / 1000 : 2);
    network(moving);
    if (moving && visible) frame = requestAnimationFrame(draw);
  }

  function restart() { if (frame) cancelAnimationFrame(frame); readColor(); resize(); frame = requestAnimationFrame(draw); }

  var resizeTimer;
  window.addEventListener('resize', function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(restart, 150); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }).observe(canvas);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (frame) cancelAnimationFrame(frame); frame = 0; } else if (visible && !frame) frame = requestAnimationFrame(draw);
  });
  // The theme toggle changes the accent colour.
  new MutationObserver(function () { readColor(); if (!frame) frame = requestAnimationFrame(draw); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (reduce.addEventListener) reduce.addEventListener('change', restart);
  restart();
})();
