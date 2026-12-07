import * as THREE from 'three'

/* Hero scene ported from the static site: a live ringed planet
   over the hero art. Decorative only. */
export function createHeroScene(container, hero, toggle) {
  if (!container || !hero) {
    if (toggle) toggle.style.display = 'none';
    return function () {};
  }
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var alive = true;
  var rafId = 0;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) {
    if (toggle) toggle.style.display = 'none';
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 300);
  camera.position.set(0, 0, 6.4);

  /* Lights: warm key, teal fill, coral rim */
  scene.add(new THREE.AmbientLight(0x8fb8b2, 0.55));
  var key = new THREE.DirectionalLight(0xffe3c0, 2.2);
  key.position.set(5, 3, 6);
  scene.add(key);
  var fill = new THREE.DirectionalLight(0x1fd8c6, 0.7);
  fill.position.set(-6, -2, 3);
  scene.add(fill);
  var rim = new THREE.PointLight(0xff5a3c, 18, 40);
  rim.position.set(-4, 2, -4);
  scene.add(rim);

  /* Deterministic random so the planet looks the same on every load */
  var seed = 1234567;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  /* Procedural planet texture painted on a canvas: teal oceans, clustered
     continents in teal, green and ochre, pale polar caps. */
  function planetTexture() {
    var c = document.createElement('canvas');
    c.width = 1024; c.height = 512;
    var g = c.getContext('2d');
    var grad = g.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, '#0d4256');
    grad.addColorStop(0.5, '#0f6070');
    grad.addColorStop(1, '#0b3a4e');
    g.fillStyle = grad;
    g.fillRect(0, 0, 1024, 512);
    var palette = ['#1fd8c6', '#2ea88a', '#57b06a', '#d99a4e', '#e8b26a'];
    for (var k = 0; k < 30; k++) {
      var cx = rnd() * 1024, cy = 80 + rnd() * 350;
      var blobs = 8 + Math.floor(rnd() * 10);
      for (var i = 0; i < blobs; i++) {
        g.fillStyle = palette[Math.floor(rnd() * palette.length)];
        g.globalAlpha = 0.55 + rnd() * 0.45;
        var bx = cx + (rnd() - 0.5) * 150, by = cy + (rnd() - 0.5) * 64;
        var r = 10 + rnd() * 38;
        g.beginPath();
        g.ellipse(bx, by, r, r * 0.62, rnd() * 3.14, 0, 6.2832);
        g.fill();
      }
    }
    g.globalAlpha = 0.9;
    g.fillStyle = '#eef7f5';
    for (var p = 0; p < 40; p++) {
      g.beginPath();
      g.ellipse(rnd() * 1024, rnd() * 16, 14 + rnd() * 30, 6 + rnd() * 8, 0, 0, 6.2832);
      g.fill();
      g.beginPath();
      g.ellipse(rnd() * 1024, 496 + rnd() * 16, 14 + rnd() * 30, 6 + rnd() * 8, 0, 0, 6.2832);
      g.fill();
    }
    g.globalAlpha = 0.16;
    g.fillStyle = '#ffffff';
    for (var s = 0; s < 2600; s++) {
      g.fillRect(rnd() * 1024, rnd() * 512, 2, 2);
    }
    g.globalAlpha = 1;
    var tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function softDot() {
    var c = document.createElement('canvas');
    c.width = 64; c.height = 64;
    var g = c.getContext('2d');
    var grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.4, 'rgba(255,255,255,.7)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  var world = new THREE.Group();
  scene.add(world);

  /* Planet */
  var spin = new THREE.Group();
  world.add(spin);
  var tex = planetTexture();
  var planet = new THREE.Mesh(
    new THREE.SphereGeometry(1.15, 64, 48),
    new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 0.6, roughness: 0.75, metalness: 0.05 })
  );
  spin.add(planet);

  /* Cloud wisps */
  var clouds = new THREE.Mesh(
    new THREE.SphereGeometry(1.19, 48, 36),
    new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.14, roughness: 1, depthWrite: false })
  );
  spin.add(clouds);

  /* Atmosphere glow (fresnel shell) */
  var atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.42, 48, 36),
    new THREE.ShaderMaterial({
      vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec3 vN; void main(){ float i = pow(0.68 - dot(vN, vec3(0.0, 0.0, 1.0)), 3.5); gl_FragColor = vec4(0.12, 0.85, 0.78, 1.0) * i; }',
      blending: THREE.AdditiveBlending, side: THREE.BackSide, transparent: true, depthWrite: false
    })
  );
  world.add(atmosphere);

  /* Tilted ring system + orbiting rubble */
  var tilt = new THREE.Group();
  tilt.rotation.set(1.15, 0, -0.28);
  world.add(tilt);
  function makeRing(inner, outer, color, opacity) {
    var geo = new THREE.RingGeometry(inner, outer, 128, 1);
    var pos = geo.attributes.position;
    var uv = geo.attributes.uv;
    var v = new THREE.Vector3();
    for (var i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      var t = (v.length() - inner) / (outer - inner);
      uv.setXY(i, t, 1);
    }
    var m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: opacity, side: THREE.DoubleSide, depthWrite: false }));
    m.rotation.x = Math.PI / 2;
    return m;
  }
  tilt.add(makeRing(1.5, 2.25, 0x1fd8c6, 0.34));
  tilt.add(makeRing(1.62, 1.95, 0xffb454, 0.28));
  tilt.add(makeRing(2.3, 2.48, 0xff5a3c, 0.18));

  var rockGeo = new THREE.DodecahedronGeometry(0.045, 0);
  var rockMat = new THREE.MeshStandardMaterial({ color: 0x9db8b2, roughness: 0.9, metalness: 0.1 });
  var rocks = new THREE.InstancedMesh(rockGeo, rockMat, 110);
  var dummy = new THREE.Object3D();
  for (var r = 0; r < 110; r++) {
    var ang = rnd() * Math.PI * 2;
    var rad = 1.55 + rnd() * 0.95;
    dummy.position.set(Math.cos(ang) * rad, (rnd() - 0.5) * 0.05, Math.sin(ang) * rad);
    dummy.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
    var sc = 0.5 + rnd() * 1.3;
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    rocks.setMatrixAt(r, dummy.matrix);
  }
  tilt.add(rocks);

  /* Two moons on their own orbits */
  var moonPivot1 = new THREE.Group();
  var moon1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.21, 32, 24),
    new THREE.MeshStandardMaterial({ color: 0xffb454, roughness: 0.65, metalness: 0.05 })
  );
  moon1.position.set(3.1, 0.5, -0.6);
  moonPivot1.add(moon1);
  world.add(moonPivot1);
  var moonPivot2 = new THREE.Group();
  var moon2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 32, 24),
    new THREE.MeshStandardMaterial({ color: 0xff5a3c, roughness: 0.7, metalness: 0.05 })
  );
  moon2.position.set(-2.8, -0.9, 0.9);
  moonPivot2.add(moon2);
  world.add(moonPivot2);

  /* Starfield: soft round sprites, teal / white / amber */
  var starCount = 850;
  var positions = new Float32Array(starCount * 3);
  var colors = new Float32Array(starCount * 3);
  var starPalette = [new THREE.Color(0xffffff), new THREE.Color(0x1fd8c6), new THREE.Color(0xffb454)];
  for (var st = 0; st < starCount; st++) {
    var sr = 16 + rnd() * 42;
    var th = rnd() * Math.PI * 2;
    var ph = Math.acos(2 * rnd() - 1);
    positions[st * 3] = sr * Math.sin(ph) * Math.cos(th);
    positions[st * 3 + 1] = sr * Math.cos(ph) * 0.7;
    positions[st * 3 + 2] = -Math.abs(sr * Math.sin(ph) * Math.sin(th)) - 4;
    var col = starPalette[Math.floor(rnd() * starPalette.length)];
    colors[st * 3] = col.r; colors[st * 3 + 1] = col.g; colors[st * 3 + 2] = col.b;
  }
  var starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  var stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
    size: 0.32, map: softDot(), vertexColors: true, transparent: true,
    opacity: 0.9, depthWrite: false, sizeAttenuation: true
  }));
  scene.add(stars);

  /* Responsive layout: planet sits right of the headline on desktop,
     up in the sky area on phones where the copy sits low. */
  var heroW = 0, heroH = 0;
  function layout() {
    var w = container.clientWidth || hero.clientWidth || 1;
    var h = container.clientHeight || hero.clientHeight || 1;
    heroW = container.clientWidth || 0; heroH = container.clientHeight || 0;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (w < 760) {
      world.position.set(1.05, 1.3, 0);
      world.scale.setScalar(0.66);
    } else {
      world.position.set(2.5, 0.15, 0);
      world.scale.setScalar(1.02);
    }
    camera.updateProjectionMatrix();
  }
  layout();
  window.addEventListener('resize', layout);

  /* Interaction: drag the hero to spin the planet, move for parallax */
  var paused = false;
  var dragging = false, lastX = 0, lastY = 0;
  var velY = 0, velX = 0;
  var userRotY = 0.4, userRotX = 0.08;
  var parX = 0, parY = 0, parTX = 0, parTY = 0;

  function onHeroPointerDown(ev) {
    if (ev.target.closest && ev.target.closest('a, button')) return;
    dragging = true;
    lastX = ev.clientX; lastY = ev.clientY;
  }
  hero.addEventListener('pointerdown', onHeroPointerDown);
  function onPointerMove(ev) {
    if (dragging) {
      var dx = ev.clientX - lastX, dy = ev.clientY - lastY;
      lastX = ev.clientX; lastY = ev.clientY;
      velY = dx * 0.005;
      velX = dy * 0.003;
      userRotY += velY;
      userRotX += velX;
      if (userRotX > 0.6) userRotX = 0.6;
      if (userRotX < -0.6) userRotX = -0.6;
    } else {
      parTX = (ev.clientX / Math.max(window.innerWidth, 1) - 0.5) * 0.5;
      parTY = (ev.clientY / Math.max(window.innerHeight, 1) - 0.5) * 0.3;
    }
  }
  window.addEventListener('pointermove', onPointerMove);
  function onPointerUp() { dragging = false; }
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);

  function onToggleClick() {
    paused = !paused;
    toggle.textContent = paused ? 'Resume orbit' : 'Pause orbit';
    toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
  }
  if (toggle) toggle.addEventListener('click', onToggleClick);

  var heroVisible = true;
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting;
    }, { threshold: 0.02 });
    io.observe(hero);
  }

  var clock = new THREE.Clock();
  function tick() {
    rafId = requestAnimationFrame(tick);
    if (!alive || !heroVisible || document.hidden) return;
    /* Self-heal size if the hero was hidden (display:none) at first layout,
       e.g. landing directly on another route and navigating back home. */
    if (container.clientWidth && (container.clientWidth !== heroW || container.clientHeight !== heroH)) layout();
    var t = clock.getElapsedTime();
    try {
      if (!paused) {
        if (!reduced) {
          spin.rotation.y += 0.0016;
          clouds.rotation.y += 0.0006;
          tilt.rotation.z += 0.0007;
          moonPivot1.rotation.y += 0.0016;
          moonPivot2.rotation.y -= 0.0011;
          stars.rotation.y += 0.00012;
        }
        if (!dragging) {
          userRotY += velY;
          userRotX += velX;
          velY *= 0.95; velX *= 0.95;
          if (userRotX > 0.6) userRotX = 0.6;
          if (userRotX < -0.6) userRotX = -0.6;
        }
      }
      world.rotation.y = userRotY + (reduced ? 0 : Math.sin(t * 0.18) * 0.05);
      world.rotation.x = userRotX;
      world.position.y += (((window.innerWidth < 760 ? 1.3 : 0.15) + (reduced ? 0 : Math.sin(t * 0.6) * 0.07)) - world.position.y) * 0.06;
      parX += (parTX - parX) * 0.04;
      parY += (parTY - parY) * 0.04;
      camera.position.x = parX;
      camera.position.y = -parY;
      camera.lookAt(1.1, 0.3, 0);
      renderer.render(scene, camera);
    } catch (e) { /* decorative layer: never break the page */ }
  }
  tick();
  return function destroy() {
    alive = false;
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('resize', layout);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
    hero.removeEventListener('pointerdown', onHeroPointerDown);
    if (toggle) toggle.removeEventListener('click', onToggleClick);
    if (io) io.disconnect();
    try { renderer.dispose(); } catch (e) {}
  };

}
