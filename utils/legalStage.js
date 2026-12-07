import * as THREE from 'three'

/* 3D stages ported from the static site: Privacy BLACK HOLE,
   Terms STARSHIP TRAFFIC, Games ALIEN INVASION. Decorative only. */
let dotTex = null

export function createLegalStage(container, variant) {

  function softDotTex() {
    var c = document.createElement('canvas'); c.width = 64; c.height = 64;
    var g = c.getContext('2d');
    var grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,255,255,.75)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  /* Radial glow sprite texture (warm core fading out) for the lensing halo */
  function glowTex() {
    var c = document.createElement('canvas'); c.width = 256; c.height = 256;
    var g = c.getContext('2d');
    var grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, 'rgba(255,190,110,0)');
    grad.addColorStop(0.34, 'rgba(255,170,80,.10)');
    grad.addColorStop(0.46, 'rgba(255,205,130,.55)');
    grad.addColorStop(0.55, 'rgba(255,150,60,.20)');
    grad.addColorStop(0.75, 'rgba(255,120,50,.05)');
    grad.addColorStop(1, 'rgba(255,120,50,0)');
    g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }

  /* Accretion-disk texture: x wraps around the disk, y runs inner->outer.
     Bright white-amber at the inner edge, streaked, fading to deep orange. */
  function diskTexture(rnd) {
    var c = document.createElement('canvas'); c.width = 1024; c.height = 256;
    var g = c.getContext('2d');
    var grad = g.createLinearGradient(0, 256, 0, 0);
    grad.addColorStop(0, 'rgba(255,246,220,1)');
    grad.addColorStop(0.16, 'rgba(255,214,130,.98)');
    grad.addColorStop(0.42, 'rgba(255,158,60,.85)');
    grad.addColorStop(0.72, 'rgba(214,92,26,.45)');
    grad.addColorStop(1, 'rgba(120,42,10,0)');
    g.fillStyle = grad; g.fillRect(0, 0, 1024, 256);
    for (var s = 0; s < 900; s++) {
      var y = Math.pow(rnd(), 1.4) * 250;
      var x = rnd() * 1024, len = 30 + rnd() * 190;
      g.strokeStyle = rnd() > 0.72 ? 'rgba(255,252,240,.75)' : (rnd() > 0.4 ? 'rgba(255,170,80,.5)' : 'rgba(150,55,15,.45)');
      g.lineWidth = 0.6 + rnd() * 2.4;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + len, y + (rnd() - 0.5) * 3); g.stroke();
    }
    for (var p = 0; p < 2600; p++) {
      g.fillStyle = rnd() > 0.6 ? 'rgba(255,240,210,.8)' : 'rgba(255,140,50,.6)';
      g.fillRect(rnd() * 1024, Math.pow(rnd(), 1.3) * 250, 1.6, 1.6);
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /* Ring geometry with polar UVs: u = angle, v = radial (0 inner, 1 outer),
     baked flat into the XZ plane so a group rotation.y spins it cleanly. */
  function diskGeometry(inner, outer) {
    var geo = new THREE.RingGeometry(inner, outer, 180, 1);
    var pos = geo.attributes.position, uv = geo.attributes.uv;
    var v = new THREE.Vector3();
    for (var i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      var t = (v.length() - inner) / (outer - inner);
      var a = Math.atan2(v.y, v.x) / (Math.PI * 2) + 0.5;
      uv.setXY(i, a, t);
    }
    geo.rotateX(-Math.PI / 2);
    return geo;
  }

  /* Procedural planet texture for Terms: teal oceans, warm continents */
  function planetTexture(rnd) {
    var c = document.createElement('canvas'); c.width = 1024; c.height = 512;
    var g = c.getContext('2d');
    var grad = g.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, '#0d4256'); grad.addColorStop(0.5, '#0f6070'); grad.addColorStop(1, '#0b3a4e');
    g.fillStyle = grad; g.fillRect(0, 0, 1024, 512);
    var palette = ['#ffb454', '#d99a4e', '#ff5a3c', '#2ea88a', '#57b06a', '#1fd8c6'];
    for (var k = 0; k < 30; k++) {
      var cx = rnd() * 1024, cy = 80 + rnd() * 350, blobs = 8 + Math.floor(rnd() * 10);
      for (var i = 0; i < blobs; i++) {
        g.fillStyle = palette[Math.floor(rnd() * palette.length)];
        g.globalAlpha = 0.55 + rnd() * 0.45;
        var r = 10 + rnd() * 38;
        g.beginPath();
        g.ellipse(cx + (rnd() - 0.5) * 150, cy + (rnd() - 0.5) * 64, r, r * 0.62, rnd() * 3.14, 0, 6.2832);
        g.fill();
      }
    }
    g.globalAlpha = 0.9; g.fillStyle = '#eef7f5';
    for (var p = 0; p < 40; p++) {
      g.beginPath(); g.ellipse(rnd() * 1024, rnd() * 16, 14 + rnd() * 30, 6 + rnd() * 8, 0, 0, 6.2832); g.fill();
      g.beginPath(); g.ellipse(rnd() * 1024, 496 + rnd() * 16, 14 + rnd() * 30, 6 + rnd() * 8, 0, 0, 6.2832); g.fill();
    }
    g.globalAlpha = 0.16; g.fillStyle = '#ffffff';
    for (var s = 0; s < 2600; s++) g.fillRect(rnd() * 1024, rnd() * 512, 2, 2);
    g.globalAlpha = 1;
    var tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function starfield(rnd, count, radius, size, paletteHex) {
    var pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
    var palette = paletteHex.map(function (h) { return new THREE.Color(h); });
    for (var i = 0; i < count; i++) {
      var pr = radius * (0.45 + rnd() * 0.75), pt = rnd() * Math.PI * 2, pp = Math.acos(2 * rnd() - 1);
      pos[i * 3] = pr * Math.sin(pp) * Math.cos(pt);
      pos[i * 3 + 1] = pr * Math.cos(pp) * 0.75;
      pos[i * 3 + 2] = -Math.abs(pr * Math.sin(pp) * Math.sin(pt)) - 1.5;
      var pc = palette[Math.floor(rnd() * palette.length)];
      col[i * 3] = pc.r; col[i * 3 + 1] = pc.g; col[i * 3 + 2] = pc.b;
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return new THREE.Points(geo, new THREE.PointsMaterial({
      size: size, map: dotTex, vertexColors: true, transparent: true,
      opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending
    }));
  }

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!dotTex) dotTex = softDotTex();
  var alive = true;
  var rafId = 0;
    var hero = container.closest ? container.closest('[data-legal-hero]') : null;
    var pauseBtn = document.querySelector('[data-legal-pause="' + variant + '"]');
    if (!hero) return function () {};
    var isPrivacy = variant === 'privacy';
    var isGames = variant === 'games';

    var renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch (e) { if (pauseBtn) pauseBtn.style.display = 'none'; return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    var seed = isPrivacy ? 1357911 : 8642097;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
    camera.position.set(0, 0, 7.2);

    scene.add(new THREE.AmbientLight(0x9fc8c2, 0.7));
    var key = new THREE.DirectionalLight(0xffe3c0, 2.1); key.position.set(4, 4, 6); scene.add(key);
    var fill = new THREE.DirectionalLight(0x1fd8c6, 0.8); fill.position.set(-5, -2, 4); scene.add(fill);
    var rim = new THREE.PointLight(0xff5a3c, 16, 36); rim.position.set(-3, 3, -3); scene.add(rim);

    var world = new THREE.Group(); scene.add(world);
    var anim = {}; /* per-variant animated parts */

    if (isPrivacy) {
      /* ================= BLACK HOLE ================= */
      var bh = new THREE.Group(); world.add(bh); anim.root = bh;

      /* Lensing halo glow behind the hole */
      var glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex(), transparent: true, opacity: 0.95,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      glow.scale.set(5.6, 5.6, 1); glow.position.z = -0.6;
      bh.add(glow); anim.glow = glow;

      /* Gravitational lensing shell: fresnel halo hugging the horizon */
      var lens = new THREE.Mesh(
        new THREE.SphereGeometry(1.0, 48, 36),
        new THREE.ShaderMaterial({
          vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: 'varying vec3 vN; void main(){ float i = pow(0.74 - dot(vN, vec3(0.0, 0.0, 1.0)), 3.0); gl_FragColor = vec4(1.0, 0.68, 0.30, 1.0) * i * 1.6; }',
          blending: THREE.AdditiveBlending, side: THREE.BackSide, transparent: true, depthWrite: false
        })
      );
      bh.add(lens); anim.lens = lens;

      /* Event horizon: pure black sphere that swallows the glow behind it */
      var horizon = new THREE.Mesh(
        new THREE.SphereGeometry(0.72, 48, 36),
        new THREE.MeshBasicMaterial({ color: 0x000000 })
      );
      bh.add(horizon);

      /* Photon ring: the bright thin ring of light orbiting the horizon */
      var photon = new THREE.Mesh(
        new THREE.TorusGeometry(0.8, 0.028, 12, 128),
        new THREE.MeshBasicMaterial({ color: 0xffe9c4 })
      );
      photon.rotation.x = 0.32;
      bh.add(photon); anim.photon = photon;
      var photon2 = new THREE.Mesh(
        new THREE.TorusGeometry(0.87, 0.012, 10, 128),
        new THREE.MeshBasicMaterial({ color: 0x1fd8c6, transparent: true, opacity: 0.85 })
      );
      photon2.rotation.x = 0.32;
      bh.add(photon2);

      /* Accretion disk, tilted toward the viewer */
      var tilt = new THREE.Group();
      tilt.rotation.set(0.52, 0, -0.16);
      bh.add(tilt);
      var diskTex = diskTexture(rnd);
      var diskSpin = new THREE.Group(); tilt.add(diskSpin); anim.diskSpin = diskSpin;
      var disk = new THREE.Mesh(
        diskGeometry(0.9, 2.25),
        new THREE.MeshBasicMaterial({ map: diskTex, transparent: true, opacity: 0.98, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      diskSpin.add(disk);
      var diskOuter = new THREE.Mesh(
        diskGeometry(0.9, 2.85),
        new THREE.MeshBasicMaterial({ map: diskTex, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      diskOuter.rotation.y = 1.7;
      tilt.add(diskOuter); anim.diskOuter = diskOuter;

      /* Matter spiralling in the disk plane */
      var nP = 650, pPos = new Float32Array(nP * 3), pCol = new Float32Array(nP * 3);
      var pPal = [new THREE.Color(0xfff2d8), new THREE.Color(0xffb454), new THREE.Color(0xff7a2e), new THREE.Color(0xffffff)];
      for (var pi = 0; pi < nP; pi++) {
        var pr2 = 0.95 + Math.pow(rnd(), 1.5) * 1.7, pa = rnd() * Math.PI * 2;
        pPos[pi * 3] = Math.cos(pa) * pr2;
        pPos[pi * 3 + 1] = (rnd() - 0.5) * 0.07;
        pPos[pi * 3 + 2] = Math.sin(pa) * pr2;
        var pc2 = pPal[Math.floor(rnd() * pPal.length)];
        pCol[pi * 3] = pc2.r; pCol[pi * 3 + 1] = pc2.g; pCol[pi * 3 + 2] = pc2.b;
      }
      var pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
      var diskPts = new THREE.Points(pGeo, new THREE.PointsMaterial({
        size: 0.075, map: dotTex, vertexColors: true, transparent: true, opacity: 0.95,
        depthWrite: false, blending: THREE.AdditiveBlending
      }));
      diskSpin.add(diskPts);

      /* Background stars being lensed around the hole */
      var stars = starfield(rnd, 620, 11, 0.14, [0xffffff, 0x1fd8c6, 0xffb454]);
      scene.add(stars); anim.stars = stars;
    } else if (isGames) {
      /* ================= ALIEN INVASION =================
         A lush planet under attack: tentacled monsters ride its surface
         as it turns, a mothership hovers overhead with a monster pilot
         in its dome, a tractor beam hauls debris up off the surface,
         drop pods rain down, drones patrol wide orbits, two scout
         monsters tumble in open space, and alarm beacons pulse red. */
      var inv = new THREE.Group(); world.add(inv); anim.root = inv;

      /* ---- Monster factory: squashy body, glowing spikes, one big eye
         on a stalk, a grin, and six swaying tentacles. ---- */
      function makeMonster(bodyHex, glowHex, mScale) {
        var m = new THREE.Group();
        var bodyMat = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.5, metalness: 0.05 });
        var darkMat = new THREE.MeshStandardMaterial({ color: 0x0b2018, roughness: 0.6, metalness: 0.05 });
        var spikeMat = new THREE.MeshStandardMaterial({ color: glowHex, roughness: 0.4, metalness: 0.1, emissive: glowHex, emissiveIntensity: 0.45 });
        var body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 18), bodyMat);
        body.scale.set(1, 0.85, 1); body.position.y = 0.15; m.add(body);
        for (var si = 0; si < 3; si++) {
          var sa = (si / 3) * Math.PI * 2 + 0.5;
          var spike = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.11, 8), spikeMat);
          spike.position.set(Math.cos(sa) * 0.07, 0.28, Math.sin(sa) * 0.07);
          spike.rotation.set(Math.sin(sa) * 0.5, 0, -Math.cos(sa) * 0.5);
          m.add(spike);
        }
        var stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.1, 8), bodyMat);
        stalk.position.set(0, 0.3, 0.03); stalk.rotation.x = 0.3; m.add(stalk);
        var eye = new THREE.Group(); eye.position.set(0, 0.37, 0.06);
        var white = new THREE.Mesh(new THREE.SphereGeometry(0.062, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 }));
        eye.add(white);
        var pupil = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 10), darkMat);
        pupil.position.set(0, 0.005, 0.045); eye.add(pupil);
        var shine = new THREE.Sprite(new THREE.SpriteMaterial({
          map: dotTex, color: glowHex, transparent: true, opacity: 0.9,
          blending: THREE.AdditiveBlending, depthWrite: false
        }));
        shine.scale.set(0.17, 0.17, 1); shine.position.set(0, 0.01, 0.05); eye.add(shine);
        m.add(eye); m.userData.eye = eye;
        var mouth = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.012, 8, 20, Math.PI), darkMat);
        mouth.position.set(0, 0.135, 0.135); mouth.rotation.set(0.15, 0, Math.PI); m.add(mouth);
        var tents = [];
        for (var ti = 0; ti < 6; ti++) {
          var ta = (ti / 6) * Math.PI * 2 + 0.3;
          var pivot = new THREE.Group();
          pivot.position.set(Math.cos(ta) * 0.1, 0.06, Math.sin(ta) * 0.1);
          var tent = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.17, 8), bodyMat);
          tent.position.y = -0.07; tent.rotation.x = Math.PI;
          pivot.add(tent); m.add(pivot); tents.push(pivot);
        }
        m.userData.tentacles = tents;
        m.scale.setScalar(mScale);
        return m;
      }

      /* ---- The planet under attack ---- */
      var planetGroup = new THREE.Group(); inv.add(planetGroup); anim.planetGroup = planetGroup;
      var gTex = planetTexture(rnd);
      var gPlanet = new THREE.Mesh(
        new THREE.SphereGeometry(0.88, 64, 48),
        new THREE.MeshStandardMaterial({ map: gTex, bumpMap: gTex, bumpScale: 0.5, roughness: 0.75, metalness: 0.05 })
      );
      planetGroup.add(gPlanet);
      var gClouds = new THREE.Mesh(
        new THREE.SphereGeometry(0.92, 48, 36),
        new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.13, roughness: 1, depthWrite: false })
      );
      planetGroup.add(gClouds);

      /* Sickly green atmosphere of a world under siege */
      var gAtmo = new THREE.Mesh(
        new THREE.SphereGeometry(1.05, 48, 36),
        new THREE.ShaderMaterial({
          vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: 'varying vec3 vN; void main(){ float i = pow(0.68 - dot(vN, vec3(0.0, 0.0, 1.0)), 3.5); gl_FragColor = vec4(0.32, 0.92, 0.45, 1.0) * i; }',
          blending: THREE.AdditiveBlending, side: THREE.BackSide, transparent: true, depthWrite: false
        })
      );
      inv.add(gAtmo);

      /* Monsters riding the surface: each holder is pinned to a point on
         the sphere with its up aligned to the surface normal, so the
         creatures march around the planet as it turns. */
      var monsters = [];
      function addMonster(latDeg, lonDeg, mScale, bodyHex, glowHex) {
        var phi = (90 - latDeg) * Math.PI / 180, theta = (lonDeg + 180) * Math.PI / 180;
        var pos = new THREE.Vector3(
          -0.88 * Math.sin(phi) * Math.cos(theta),
          0.88 * Math.cos(phi),
          0.88 * Math.sin(phi) * Math.sin(theta)
        );
        var holder = new THREE.Group();
        holder.position.copy(pos);
        holder.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pos.clone().normalize());
        var mon = makeMonster(bodyHex, glowHex, mScale);
        mon.rotation.y = rnd() * Math.PI * 2;
        holder.add(mon); planetGroup.add(holder);
        monsters.push({ root: mon, tentacles: mon.userData.tentacles, eye: mon.userData.eye, phase: rnd() * 6.28 });
      }
      addMonster(25, 20, 1.15, 0x4ade80, 0xffb454);
      addMonster(-10, 90, 0.9, 0x2fd68a, 0xff5a3c);
      addMonster(42, 160, 1.0, 0x8bd450, 0xffb454);
      addMonster(-35, -60, 0.8, 0x3fd0c9, 0xffb454);
      addMonster(5, -130, 1.3, 0x57b06a, 0xff5a3c);
      addMonster(-48, 130, 0.7, 0x4ade80, 0x1fd8c6);
      anim.monsters = monsters;

      /* Alarm beacons pulsing on the surface */
      var beaconMat = new THREE.SpriteMaterial({
        map: dotTex, color: 0xff5a3c, transparent: true, opacity: 0.8,
        blending: THREE.AdditiveBlending, depthWrite: false
      });
      anim.beaconMat = beaconMat;
      var beaconSpots = [[15, -30], [-20, 40], [55, 80], [-5, -100], [30, -160]];
      for (var bi = 0; bi < beaconSpots.length; bi++) {
        var bPhi = (90 - beaconSpots[bi][0]) * Math.PI / 180, bTheta = (beaconSpots[bi][1] + 180) * Math.PI / 180;
        var bPos = new THREE.Vector3(
          -0.9 * Math.sin(bPhi) * Math.cos(bTheta),
          0.9 * Math.cos(bPhi),
          0.9 * Math.sin(bPhi) * Math.sin(bTheta)
        );
        var beacon = new THREE.Sprite(beaconMat);
        beacon.scale.set(0.22, 0.22, 1); beacon.position.copy(bPos);
        planetGroup.add(beacon);
      }

      /* ---- The mothership, hovering over the planet ---- */
      var shipPos = new THREE.Vector3(0.4, 1.62, -0.15);
      var shipGroup = new THREE.Group(); shipGroup.position.copy(shipPos);
      inv.add(shipGroup); anim.shipGroup = shipGroup; anim.shipBaseY = shipPos.y;
      var hullMat = new THREE.MeshStandardMaterial({ color: 0xb9c8c4, roughness: 0.3, metalness: 0.75 });
      var saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.64, 0.15, 32), hullMat);
      shipGroup.add(saucer);
      var dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.3, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
        new THREE.MeshStandardMaterial({ color: 0x1fd8c6, transparent: true, opacity: 0.5, roughness: 0.15, metalness: 0.1, emissive: 0x0f766e, emissiveIntensity: 0.5 })
      );
      dome.position.y = 0.06; shipGroup.add(dome);
      /* The pilot: a little monster at the controls, visible through the dome */
      var pilot = makeMonster(0x4ade80, 0xffb454, 0.55);
      pilot.position.y = 0.03; shipGroup.add(pilot);
      anim.monsters.push({ root: pilot, tentacles: pilot.userData.tentacles, eye: pilot.userData.eye, phase: 1.3 });
      var hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.2, 0.13, 16), new THREE.MeshStandardMaterial({ color: 0x14242f, roughness: 0.45, metalness: 0.6 }));
      hub.position.y = -0.13; shipGroup.add(hub);
      var underGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: dotTex, color: 0x63ff9a, transparent: true, opacity: 0.85,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      underGlow.scale.set(0.85, 0.85, 1); underGlow.position.y = -0.16; shipGroup.add(underGlow);
      /* Ring of running lights around the saucer rim */
      var lightsG = new THREE.Group(); shipGroup.add(lightsG); anim.shipLights = lightsG;
      for (var li = 0; li < 10; li++) {
        var la = (li / 10) * Math.PI * 2;
        var bulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.035, 10, 8),
          new THREE.MeshStandardMaterial({ color: li % 2 ? 0xffb454 : 0xff5a3c, emissive: li % 2 ? 0xffb454 : 0xff5a3c, emissiveIntensity: 0.9, roughness: 0.4 })
        );
        bulb.position.set(Math.cos(la) * 0.59, -0.02, Math.sin(la) * 0.59);
        lightsG.add(bulb);
      }

      /* ---- Tractor beam: ship underside down to the planet surface,
         built in world space, then parented to the ship so it bobs
         with it. Debris particles spiral up the beam. ---- */
      var beamA = new THREE.Vector3(0.4, 1.5, -0.15);
      var beamB = new THREE.Vector3(0.195, 0.846, -0.054);
      var beamDir = new THREE.Vector3().subVectors(beamA, beamB);
      var beamLen = beamDir.length();
      var beamMat = new THREE.MeshBasicMaterial({ color: 0x63ff9a, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
      var beamMat2 = new THREE.MeshBasicMaterial({ color: 0xb6ffd2, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
      anim.beamMat = beamMat; anim.beamMat2 = beamMat2;
      function beamCone(radius, mat) {
        var cone = new THREE.Mesh(new THREE.ConeGeometry(radius, beamLen, 24, 1, true), mat);
        cone.position.copy(beamA).add(beamB).multiplyScalar(0.5).sub(shipPos);
        cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), beamDir.clone().normalize());
        shipGroup.add(cone);
      }
      beamCone(0.3, beamMat);
      beamCone(0.16, beamMat2);
      var beamAxis = new THREE.Vector3().subVectors(beamB, beamA).normalize();
      var beamU = new THREE.Vector3().crossVectors(beamAxis, new THREE.Vector3(0, 0, 1)).normalize();
      var beamV = new THREE.Vector3().crossVectors(beamAxis, beamU).normalize();
      var nBeam = 90, beamPos = new Float32Array(nBeam * 3), beamData = [];
      for (var bpi = 0; bpi < nBeam; bpi++) {
        beamData.push({ h: rnd(), speed: 0.002 + rnd() * 0.004, ang: rnd() * Math.PI * 2, rf: 0.3 + rnd() * 0.7 });
      }
      var beamGeo = new THREE.BufferGeometry();
      beamGeo.setAttribute('position', new THREE.BufferAttribute(beamPos, 3));
      var beamPts = new THREE.Points(beamGeo, new THREE.PointsMaterial({
        size: 0.07, map: dotTex, color: 0xb6ffd2, transparent: true, opacity: 0.95,
        depthWrite: false, blending: THREE.AdditiveBlending
      }));
      shipGroup.add(beamPts);
      anim.beamP = { geo: beamGeo, data: beamData, a: beamA, b: beamB, u: beamU, v: beamV, origin: shipPos };

      /* ---- Drop pods raining from the ship toward the surface ---- */
      var pods = [];
      var podStart = new THREE.Vector3(0.28, 1.44, 0.02);
      var podEnd = new THREE.Vector3(-0.35, 0.74, 0.3);
      for (var pi2 = 0; pi2 < 3; pi2++) {
        var pod = new THREE.Group();
        var podBody = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.19, 10), new THREE.MeshStandardMaterial({ color: 0x9db8b2, roughness: 0.35, metalness: 0.7 }));
        podBody.rotation.x = Math.PI; pod.add(podBody);
        var podGlow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: dotTex, color: 0xff5a3c, transparent: true, opacity: 0.95,
          blending: THREE.AdditiveBlending, depthWrite: false
        }));
        podGlow.scale.set(0.24, 0.24, 1); podGlow.position.y = 0.08; pod.add(podGlow);
        pod.rotation.z = 0.35;
        inv.add(pod);
        pods.push({ mesh: pod, off: pi2 / 3 });
      }
      anim.pods = pods; anim.podStart = podStart; anim.podEnd = podEnd;

      /* ---- Patrol drones on wide tilted orbits ---- */
      function makeDrone(accentHex) {
        var d = new THREE.Group();
        var dBody = new THREE.Mesh(new THREE.SphereGeometry(0.12, 18, 12), hullMat);
        dBody.scale.set(1, 0.45, 1); d.add(dBody);
        var dDome = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10), new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.3, metalness: 0.2, emissive: accentHex, emissiveIntensity: 0.6 }));
        dDome.position.y = 0.045; d.add(dDome);
        var dGlow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: dotTex, color: accentHex, transparent: true, opacity: 0.9,
          blending: THREE.AdditiveBlending, depthWrite: false
        }));
        dGlow.scale.set(0.3, 0.3, 1); dGlow.position.y = -0.06; d.add(dGlow);
        return d;
      }
      var dronePivots = [];
      function addDrone(radius, speed, y, accentHex, tiltZ) {
        var pivot = new THREE.Group();
        pivot.rotation.z = tiltZ;
        var dr = makeDrone(accentHex);
        dr.position.set(radius, y, 0);
        pivot.add(dr); pivot.userData.speed = speed;
        inv.add(pivot); dronePivots.push(pivot);
      }
      addDrone(1.4, 0.01, 0.3, 0x1fd8c6, 0.3);
      addDrone(1.65, -0.008, -0.45, 0xffb454, -0.5);
      addDrone(1.9, 0.006, 0.85, 0xff5a3c, 0.9);
      anim.dronePivots = dronePivots;

      /* ---- Scout monsters tumbling in open space ---- */
      var floaters = [];
      function addFloater(x, y, z, fScale, bodyHex, glowHex) {
        var fm = makeMonster(bodyHex, glowHex, fScale);
        fm.position.set(x, y, z);
        inv.add(fm);
        floaters.push({ m: fm, tentacles: fm.userData.tentacles, y: y, phase: rnd() * 6.28 });
      }
      addFloater(-1.45, 0.85, -0.35, 0.85, 0x8bd450, 0xffb454);
      addFloater(-1.25, -0.75, 0.45, 0.65, 0x2fd68a, 0xff5a3c);
      anim.floaters = floaters;

      /* Starfield the invasion fleet arrived through */
      var gStars = starfield(rnd, 820, 12, 0.15, [0xffffff, 0x1fd8c6, 0xffb454, 0xff5a3c]);
      scene.add(gStars); anim.stars = gStars;
    } else {
      /* ================= STARSHIP TRAFFIC =================
         A ringed planet hangs in a dense starfield while a fleet of
         starships flies loops around it, and two bigger cruisers
         streak back and forth past the planet with glowing trails. */
      var pg = new THREE.Group(); world.add(pg); anim.root = pg;
      var spin = new THREE.Group(); pg.add(spin); anim.spin = spin;

      var pTex = planetTexture(rnd);
      var planet = new THREE.Mesh(
        new THREE.SphereGeometry(0.8, 64, 48),
        new THREE.MeshStandardMaterial({ map: pTex, bumpMap: pTex, bumpScale: 0.5, roughness: 0.75, metalness: 0.05 })
      );
      spin.add(planet);
      var clouds = new THREE.Mesh(
        new THREE.SphereGeometry(0.84, 48, 36),
        new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.15, roughness: 1, depthWrite: false })
      );
      spin.add(clouds); anim.clouds = clouds;

      /* Atmosphere glow */
      var atmo = new THREE.Mesh(
        new THREE.SphereGeometry(1.0, 48, 36),
        new THREE.ShaderMaterial({
          vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: 'varying vec3 vN; void main(){ float i = pow(0.68 - dot(vN, vec3(0.0, 0.0, 1.0)), 3.5); gl_FragColor = vec4(1.0, 0.70, 0.32, 1.0) * i; }',
          blending: THREE.AdditiveBlending, side: THREE.BackSide, transparent: true, depthWrite: false
        })
      );
      pg.add(atmo);

      /* Slim ring system the fleet weaves around */
      var ringTilt = new THREE.Group(); ringTilt.rotation.set(0.5, 0, -0.22); pg.add(ringTilt);
      function flatRing(inner, outer, color, opacity) {
        var g2 = diskGeometry(inner, outer);
        var m2 = new THREE.Mesh(g2, new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: opacity, side: THREE.DoubleSide, depthWrite: false }));
        ringTilt.add(m2); return m2;
      }
      flatRing(1.08, 1.46, 0xffb454, 0.30);
      flatRing(1.18, 1.34, 0x1fd8c6, 0.28);
      anim.ringTilt = ringTilt;

      /* Two moons, slower traffic on wide orbits */
      var pivots = [];
      function moon(r, size, color, speed, y) {
        var pivot = new THREE.Group();
        var mm = new THREE.Mesh(
          new THREE.SphereGeometry(size, 28, 20),
          new THREE.MeshStandardMaterial({ color: color, roughness: 0.7, metalness: 0.05 })
        );
        mm.position.set(r, y, 0);
        pivot.add(mm); pivot.userData.speed = speed;
        pg.add(pivot); pivots.push(pivot);
      }
      moon(2.5, 0.15, 0xffb454, 0.0022, 0.6);
      moon(-2.75, 0.11, 0x1fd8c6, -0.0016, -0.85);
      anim.pivots = pivots;

      /* ---- Starship factory: hull, nose cone, canopy, swept wings,
         tail fin and a pulsing engine glow. Nose points along +Z. ---- */
      function makeShip(accentHex, scale) {
        var ship = new THREE.Group();
        var hullMat = new THREE.MeshStandardMaterial({ color: 0xe9f2f0, roughness: 0.35, metalness: 0.6 });
        var accentMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.4, metalness: 0.35, emissive: accentHex, emissiveIntensity: 0.4 });
        var darkMat = new THREE.MeshStandardMaterial({ color: 0x14242f, roughness: 0.45, metalness: 0.6 });
        var body = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.078, 0.44, 12), hullMat);
        body.rotation.x = Math.PI / 2; ship.add(body);
        var nose = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.24, 12), accentMat);
        nose.rotation.x = Math.PI / 2; nose.position.z = 0.34; ship.add(nose);
        var canopy = new THREE.Mesh(new THREE.SphereGeometry(0.046, 12, 10), darkMat);
        canopy.position.set(0, 0.05, 0.08); canopy.scale.set(1, 0.7, 1.7); ship.add(canopy);
        var wingGeo = new THREE.BoxGeometry(0.36, 0.016, 0.13);
        var wingL = new THREE.Mesh(wingGeo, accentMat);
        wingL.position.set(-0.2, 0, -0.12); wingL.rotation.y = 0.5; ship.add(wingL);
        var wingR = new THREE.Mesh(wingGeo, accentMat);
        wingR.position.set(0.2, 0, -0.12); wingR.rotation.y = -0.5; ship.add(wingR);
        var fin = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.13, 0.1), accentMat);
        fin.position.set(0, 0.07, -0.18); ship.add(fin);
        var glowS = new THREE.Sprite(new THREE.SpriteMaterial({
          map: dotTex, color: accentHex, transparent: true, opacity: 0.95,
          blending: THREE.AdditiveBlending, depthWrite: false
        }));
        glowS.scale.set(0.24, 0.24, 1); glowS.position.z = -0.27;
        ship.add(glowS); ship.userData.glow = glowS;
        ship.rotation.order = 'YXZ';
        ship.scale.setScalar(scale);
        return ship;
      }

      /* Position a ship on its elliptical flight loop around the planet
         and aim its nose along the direction of travel, banked. */
      function placeShip(ship) {
        var u = ship.userData, a = u.angle;
        ship.position.set(
          Math.cos(a) * u.radius,
          Math.sin(a) * u.incl * 0.55,
          Math.sin(a) * u.radius * 0.72
        );
        var dx = -Math.sin(a) * u.radius * u.speed;
        var dy = Math.cos(a) * u.incl * 0.55 * u.speed;
        var dz = Math.cos(a) * u.radius * 0.72 * u.speed;
        var len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
        ship.rotation.y = Math.atan2(dx, dz);
        ship.rotation.x = -Math.asin(Math.max(-1, Math.min(1, dy / len)));
        ship.rotation.z = u.bank;
      }

      /* The fleet: four ships on tilted loops at different radii,
         speeds and directions, weaving around planet, rings and moons. */
      var fleet = [];
      var fleetSpecs = [
        { radius: 1.5, speed: 0.011, incl: 0.5, angle: 0.4, accent: 0x1fd8c6, scale: 1.0, bank: -0.5 },
        { radius: 1.8, speed: -0.0085, incl: -0.7, angle: 2.4, accent: 0xffb454, scale: 0.85, bank: 0.5 },
        { radius: 2.1, speed: 0.0068, incl: 1.15, angle: 4.4, accent: 0xff5a3c, scale: 1.2, bank: -0.42 },
        { radius: 1.65, speed: 0.014, incl: -1.35, angle: 5.5, accent: 0x1fd8c6, scale: 0.7, bank: -0.55 }
      ];
      for (var fs = 0; fs < fleetSpecs.length; fs++) {
        var spec = fleetSpecs[fs];
        var fship = makeShip(spec.accent, spec.scale);
        fship.userData.radius = spec.radius;
        fship.userData.speed = spec.speed;
        fship.userData.incl = spec.incl;
        fship.userData.angle = spec.angle;
        fship.userData.bank = spec.bank;
        placeShip(fship);
        pg.add(fship); fleet.push(fship);
      }
      anim.fleet = fleet;

      /* Cruisers: bigger ships flying straight passes across the whole
         stage, back and forth, each dragging a fading engine trail. */
      var cruisers = [];
      function makeCruiser(y, z, dir, speed, accentHex) {
        var cship = makeShip(accentHex, 1.6);
        cship.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        scene.add(cship);
        var tLen = 30;
        var tPos = new Float32Array(tLen * 3);
        var tCol = new Float32Array(tLen * 3);
        var ac = new THREE.Color(accentHex);
        for (var ti = 0; ti < tLen; ti++) {
          var fade = Math.pow(1 - ti / tLen, 1.6);
          tCol[ti * 3] = ac.r * fade; tCol[ti * 3 + 1] = ac.g * fade; tCol[ti * 3 + 2] = ac.b * fade;
        }
        var tGeo = new THREE.BufferGeometry();
        tGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3));
        tGeo.setAttribute('color', new THREE.BufferAttribute(tCol, 3));
        var trail = new THREE.Line(tGeo, new THREE.LineBasicMaterial({
          vertexColors: true, transparent: true, opacity: 0.9,
          blending: THREE.AdditiveBlending, depthWrite: false
        }));
        scene.add(trail);
        var hist = [];
        for (var hi = 0; hi < tLen; hi++) hist.push(new THREE.Vector3(dir > 0 ? -9.5 : 9.5, y, z));
        cruisers.push({ ship: cship, trail: trail, hist: hist, x: dir > 0 ? -9.5 : 9.5, y: y, z: z, dir: dir, speed: speed });
      }
      makeCruiser(1.9, -2.2, 1, 0.028, 0x1fd8c6);
      makeCruiser(-1.7, 0.6, -1, 0.022, 0xffb454);
      anim.cruisers = cruisers;

      /* Dense starfield: the traffic flies among the stars */
      var starsA = starfield(rnd, 950, 12, 0.15, [0xffffff, 0x1fd8c6, 0xffb454, 0xff5a3c]);
      scene.add(starsA); anim.stars = starsA;
      var starsB = starfield(rnd, 130, 10, 0.34, [0xffffff, 0xffb454]);
      scene.add(starsB); anim.starsB = starsB;
    }

    /* ---- Layout: re-measure EVERY time the stage could have changed size.
       This is the fix for the invisible 3D: never trust a size measured
       while the page was display:none. ---- */
    var lastW = 0, lastH = 0, baseX = 2.45, baseY = 0.25, lookX = 0.95;
    function layout() {
      var w = container.clientWidth || hero.clientWidth || 0;
      var h = container.clientHeight || hero.clientHeight || 0;
      if (!w || !h) return;
      lastW = w; lastH = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      if (w < 760) {
        baseX = 0; baseY = 1.5; lookX = 0;
        world.scale.setScalar(isPrivacy ? 0.8 : 0.85);
      } else if (w / h < 1.55) {
        baseX = 1.95; baseY = 0.25; lookX = 0.75;
        world.scale.setScalar(0.88);
      } else {
        baseX = 2.45; baseY = 0.25; lookX = 0.95;
        world.scale.setScalar(1.05);
      }
      world.position.x = baseX;
      camera.updateProjectionMatrix();
    }
    layout();
    window.addEventListener('resize', layout);
    if ('ResizeObserver' in window) {
      var ro = null;
      try { ro = new ResizeObserver(function () { layout(); }); ro.observe(hero); } catch (e) {}
    }

    /* ---- Interaction: drag to rotate, mouse move for parallax ---- */
    var paused = false, dragging = false, lastX = 0, lastY = 0;
    var velY = 0, velX = 0, rotY = isPrivacy ? 0.2 : 0.4, rotX = 0.1;
    var parX = 0, parY = 0, parTX = 0, parTY = 0;
    function onHeroPointerDown(ev) {
      if (ev.target.closest && ev.target.closest('a,button')) return;
      dragging = true; lastX = ev.clientX; lastY = ev.clientY;
    }
    hero.addEventListener('pointerdown', onHeroPointerDown);
    function onPointerMove(ev) {
      if (dragging) {
        var dx = ev.clientX - lastX, dy = ev.clientY - lastY;
        lastX = ev.clientX; lastY = ev.clientY;
        velY = dx * 0.005; velX = dy * 0.003; rotY += velY; rotX += velX;
        if (rotX > 0.65) rotX = 0.65; if (rotX < -0.65) rotX = -0.65;
      } else {
        parTX = (ev.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
        parTY = (ev.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      }
    }
    window.addEventListener('pointermove', onPointerMove);
    function onPointerUp() { dragging = false; }
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    function onPauseClick() {
      paused = !paused;
      pauseBtn.textContent = paused ? 'Resume 3D' : 'Pause 3D';
      pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    }
    if (pauseBtn) pauseBtn.addEventListener('click', onPauseClick);

    var visible = true;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }, { threshold: 0.02 });
      io.observe(hero);
    }

    var clock = new THREE.Clock();
    function tick() {
      rafId = requestAnimationFrame(tick);
      if (!alive || document.hidden) return;
      /* Self-heal the canvas size while visible (SPA activation, font
         loads, orientation changes): this keeps the object crisp and
         on-stage instead of a stretched 1x1 blur. */
      if (container.clientWidth && (container.clientWidth !== lastW || container.clientHeight !== lastH)) layout();
      if (!visible || !lastW) return;
      var t = clock.getElapsedTime();
      try {
        if (!paused && !reduced) {
          if (isPrivacy) {
            if (anim.diskSpin) anim.diskSpin.rotation.y += 0.011;
            if (anim.diskOuter) anim.diskOuter.rotation.y -= 0.004;
            if (anim.photon) { var ps = 1 + Math.sin(t * 2.1) * 0.025; anim.photon.scale.set(ps, ps, 1); }
            if (anim.glow) anim.glow.material.opacity = 0.85 + Math.sin(t * 1.4) * 0.12;
            if (anim.root) anim.root.rotation.y += 0.0012;
          } else if (isGames) {
            if (anim.planetGroup) anim.planetGroup.rotation.y += 0.0021;
            /* Mothership hovers and bobs, rim lights running */
            if (anim.shipGroup) {
              anim.shipGroup.position.y = anim.shipBaseY + Math.sin(t * 0.9) * 0.055;
              if (anim.shipLights) anim.shipLights.rotation.y -= 0.025;
            }
            if (anim.beamMat) anim.beamMat.opacity = 0.12 + Math.sin(t * 2.8) * 0.045;
            if (anim.beamMat2) anim.beamMat2.opacity = 0.17 + Math.sin(t * 2.8 + 1) * 0.06;
            /* Debris spirals up the tractor beam into the ship */
            if (anim.beamP) {
              var bp = anim.beamP, bAttr = bp.geo.attributes.position;
              for (var bi2 = 0; bi2 < bp.data.length; bi2++) {
                var bd = bp.data[bi2];
                bd.h += bd.speed; if (bd.h > 1) bd.h = 0;
                bd.ang += 0.03;
                var rr = ((1 - bd.h) * 0.24 + 0.02) * bd.rf;
                var cx = bp.b.x + (bp.a.x - bp.b.x) * bd.h + (bp.u.x * Math.cos(bd.ang) + bp.v.x * Math.sin(bd.ang)) * rr;
                var cy = bp.b.y + (bp.a.y - bp.b.y) * bd.h + (bp.u.y * Math.cos(bd.ang) + bp.v.y * Math.sin(bd.ang)) * rr;
                var cz = bp.b.z + (bp.a.z - bp.b.z) * bd.h + (bp.u.z * Math.cos(bd.ang) + bp.v.z * Math.sin(bd.ang)) * rr;
                bAttr.setXYZ(bi2, cx - bp.origin.x, cy - bp.origin.y, cz - bp.origin.z);
              }
              bAttr.needsUpdate = true;
            }
            /* Drop pods rain down and loop back to the ship */
            if (anim.pods) for (var poi = 0; poi < anim.pods.length; poi++) {
              var podO = anim.pods[poi];
              var pt2 = (t * 0.13 + podO.off) % 1;
              podO.mesh.position.set(
                anim.podStart.x + (anim.podEnd.x - anim.podStart.x) * pt2,
                anim.podStart.y + (anim.podEnd.y - anim.podStart.y) * pt2,
                anim.podStart.z + (anim.podEnd.z - anim.podStart.z) * pt2
              );
              podO.mesh.rotation.y += 0.05;
              var pScale = 0.25 + Math.sin(Math.min(pt2, 1) * Math.PI) * 0.85;
              podO.mesh.scale.setScalar(pScale);
            }
            if (anim.dronePivots) for (var dri = 0; dri < anim.dronePivots.length; dri++) anim.dronePivots[dri].rotation.y += anim.dronePivots[dri].userData.speed;
            /* Every monster wiggles: hopping bodies, swaying tentacles,
               eyes glancing around */
            if (anim.monsters) for (var moi = 0; moi < anim.monsters.length; moi++) {
              var mo = anim.monsters[moi];
              mo.root.position.y = Math.abs(Math.sin(t * 2.2 + mo.phase)) * 0.022;
              for (var tej = 0; tej < mo.tentacles.length; tej++) {
                mo.tentacles[tej].rotation.x = Math.sin(t * 3 + mo.phase + tej * 1.1) * 0.28;
                mo.tentacles[tej].rotation.z = Math.cos(t * 2.6 + mo.phase + tej) * 0.28;
              }
              if (mo.eye) mo.eye.rotation.y = Math.sin(t * 0.7 + mo.phase) * 0.45;
            }
            /* Scouts tumble slowly through open space */
            if (anim.floaters) for (var flo = 0; flo < anim.floaters.length; flo++) {
              var fl = anim.floaters[flo];
              fl.m.position.y = fl.y + Math.sin(t * 0.8 + fl.phase) * 0.09;
              fl.m.rotation.y += 0.004;
              fl.m.rotation.z = Math.sin(t * 0.5 + fl.phase) * 0.3;
              for (var flt = 0; flt < fl.tentacles.length; flt++) {
                fl.tentacles[flt].rotation.x = Math.sin(t * 2.4 + fl.phase + flt * 1.3) * 0.35;
              }
            }
            if (anim.beaconMat) anim.beaconMat.opacity = 0.5 + Math.sin(t * 4.5) * 0.38;
          } else {
            if (anim.spin) anim.spin.rotation.y += 0.0022;
            if (anim.clouds) anim.clouds.rotation.y += 0.0009;
            if (anim.ringTilt) anim.ringTilt.rotation.y += 0.001;
            if (anim.pivots) for (var mi = 0; mi < anim.pivots.length; mi++) anim.pivots[mi].rotation.y += anim.pivots[mi].userData.speed;
            /* Fleet ships fly their loops around the planet, engine
               glow pulsing as they go */
            if (anim.fleet) for (var fi = 0; fi < anim.fleet.length; fi++) {
              var fsh = anim.fleet[fi];
              fsh.userData.angle += fsh.userData.speed;
              placeShip(fsh);
              var fg = 0.2 + Math.sin(t * 9 + fi * 1.7) * 0.07;
              fsh.userData.glow.scale.set(fg, fg, 1);
            }
            /* Cruisers streak across the stage and wrap around,
               dragging their fading engine trails behind them */
            if (anim.cruisers) for (var ci = 0; ci < anim.cruisers.length; ci++) {
              var cr = anim.cruisers[ci];
              cr.x += cr.dir * cr.speed;
              if (cr.x > 10) cr.x = -10;
              if (cr.x < -10) cr.x = 10;
              var bobY = Math.sin(t * 1.3 + ci * 2.4) * 0.08;
              cr.ship.position.set(cr.x, cr.y + bobY, cr.z);
              cr.ship.rotation.z = Math.sin(t * 0.9 + ci * 2.0) * 0.08;
              var cg = 0.36 + Math.sin(t * 11 + ci * 3.1) * 0.1;
              cr.ship.userData.glow.scale.set(cg, cg, 1);
              var engine = new THREE.Vector3(cr.x - cr.dir * 0.5, cr.y + bobY, cr.z);
              for (var hi2 = cr.hist.length - 1; hi2 > 0; hi2--) cr.hist[hi2].copy(cr.hist[hi2 - 1]);
              cr.hist[0].copy(engine);
              if (Math.abs(cr.x) > 9.4) for (var hi3 = 0; hi3 < cr.hist.length; hi3++) cr.hist[hi3].copy(engine);
              var tp = cr.trail.geometry.attributes.position;
              for (var ti2 = 0; ti2 < cr.hist.length; ti2++) {
                tp.setXYZ(ti2, cr.hist[ti2].x, cr.hist[ti2].y, cr.hist[ti2].z);
              }
              tp.needsUpdate = true;
            }
            if (anim.starsB) anim.starsB.material.opacity = 0.7 + Math.sin(t * 1.8) * 0.3;
          }
          if (anim.stars) anim.stars.rotation.y += 0.00022;
          if (!dragging) {
            rotY += velY; rotX += velX; velY *= 0.94; velX *= 0.94;
            if (rotX > 0.65) rotX = 0.65; if (rotX < -0.65) rotX = -0.65;
          }
        }
        /* Scroll parallax: the stage slowly turns and drifts as the
           hero scrolls out of view. */
        var rect = hero.getBoundingClientRect();
        var scrolled = Math.max(0, Math.min(-rect.top, 620));
        var scrollSpin = scrolled * 0.0009;
        var scrollLift = scrolled * 0.0009;

        /* Mouse parallax, smoothed: camera, world offset AND world tilt
           all move, at different rates, so the depth is unmistakable. */
        parX += (parTX - parX) * 0.045;
        parY += (parTY - parY) * 0.045;
        world.rotation.y = rotY + scrollSpin + parX * 0.38 + (reduced ? 0 : Math.sin(t * 0.22) * 0.04);
        world.rotation.x = rotX + parY * 0.22;
        world.position.x = baseX + parX * 0.34;
        var bob = reduced ? 0 : Math.sin(t * 0.65) * 0.06;
        world.position.y += ((baseY + bob + scrollLift - parY * 0.2) - world.position.y) * 0.07;
        camera.position.x = parX * 0.4;
        camera.position.y = -parY * 0.26;
        camera.lookAt(lookX, 0.22, 0);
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
      if (pauseBtn) pauseBtn.removeEventListener('click', onPauseClick);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      try { renderer.dispose(); } catch (e) {}
    };
  }
