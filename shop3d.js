/* Realistic 3D spice shop (WebGL, three.js). Loaded on demand; the classic CSS scene is the fallback. */
import * as THREE from './vendor/three/three.module.js';

function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var R = mulberry(20260);
function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, rx, ry, srgb) { var t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx || 1, ry || 1); t.anisotropy = 8; if (srgb !== false) t.colorSpace = THREE.SRGBColorSpace; return t; }

function woodTex(base) {
  var c = cv(512, 512), g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (var i = 0; i < 260; i++) { var y = R() * 512, a = .05 + R() * .16; g.strokeStyle = (R() > .5 ? 'rgba(30,12,2,' : 'rgba(255,200,140,') + a * (R() > .5 ? 1 : .5) + ')'; g.lineWidth = .6 + R() * 2.2; g.beginPath(); g.moveTo(0, y); for (var x = 0; x <= 512; x += 64) g.lineTo(x, y + Math.sin(x * .02 + i) * 3 + (R() - .5) * 2); g.stroke(); }
  for (var k = 0; k < 4; k++) { var kx = R() * 512, ky = R() * 512; for (var r = 24; r > 2; r -= 4) { g.strokeStyle = 'rgba(30,12,2,' + (.05 + (24 - r) * .008) + ')'; g.beginPath(); g.ellipse(kx, ky, r * 1.7, r * .6, 0, 0, 6.3); g.stroke(); } }
  return tex(c);
}
function tileTex() {
  var c = cv(1024, 1024), g = c.getContext('2d'), n = 4, s = 1024 / n;
  for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
    var l = 38 + R() * 8, h = 18 + R() * 4; g.fillStyle = 'hsl(' + h + ',58%,' + l + '%)'; g.fillRect(i * s, j * s, s, s);
    for (var k = 0; k < 420; k++) { g.fillStyle = 'rgba(' + (R() > .5 ? '255,220,170' : '60,20,5') + ',' + (R() * .07) + ')'; g.fillRect(i * s + R() * s, j * s + R() * s, 1 + R() * 5, 1 + R() * 5); }
    var gr = g.createLinearGradient(i * s, j * s, (i + 1) * s, (j + 1) * s); gr.addColorStop(0, 'rgba(255,230,190,.12)'); gr.addColorStop(1, 'rgba(0,0,0,.14)'); g.fillStyle = gr; g.fillRect(i * s, j * s, s, s);
  }
  g.strokeStyle = 'rgba(40,18,8,.85)'; g.lineWidth = 7; for (var m = 0; m <= n; m++) { g.beginPath(); g.moveTo(m * s, 0); g.lineTo(m * s, 1024); g.stroke(); g.beginPath(); g.moveTo(0, m * s); g.lineTo(1024, m * s); g.stroke(); }
  return tex(c);
}
function plasterTex(col) {
  var c = cv(512, 512), g = c.getContext('2d'); g.fillStyle = col; g.fillRect(0, 0, 512, 512);
  for (var i = 0; i < 3500; i++) { g.fillStyle = 'rgba(' + (R() > .5 ? '255,255,255' : '0,0,0') + ',' + (R() * .028) + ')'; var r = 2 + R() * 22; g.beginPath(); g.arc(R() * 512, R() * 512, r, 0, 6.3); g.fill(); }
  return tex(c);
}
function runnerTex() {
  var c = cv(256, 512), g = c.getContext('2d'); g.fillStyle = '#7B1230'; g.fillRect(0, 0, 256, 512);
  g.strokeStyle = '#E4A62A'; g.lineWidth = 10; g.strokeRect(14, 0, 228, 512); g.lineWidth = 3; g.strokeRect(34, -4, 188, 520);
  for (var y = 0; y < 512; y += 128) { g.save(); g.translate(128, y + 64); g.fillStyle = '#E8662C'; g.beginPath(); for (var a = 0; a < 8; a++) { var r = a % 2 ? 26 : 56; g.lineTo(Math.cos(a * Math.PI / 4) * r, Math.sin(a * Math.PI / 4) * r); } g.closePath(); g.fill(); g.fillStyle = '#4A2A7C'; g.beginPath(); g.arc(0, 0, 18, 0, 6.3); g.fill(); g.fillStyle = '#E4A62A'; g.beginPath(); g.arc(0, 0, 8, 0, 6.3); g.fill(); g.restore(); }
  for (var k = 0; k < 4000; k++) { g.fillStyle = 'rgba(' + (R() > .5 ? '255,255,255' : '0,0,0') + ',.05)'; g.fillRect(R() * 256, R() * 512, 2, 2); }
  return tex(c);
}
function plaqueTex(text) {
  var c = cv(512, 128), g = c.getContext('2d'); var gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#F8EBC9'); gr.addColorStop(1, '#E9D3A0'); g.fillStyle = gr; g.fillRect(0, 0, 512, 128);
  g.strokeStyle = '#B88A2E'; g.lineWidth = 6; g.strokeRect(5, 5, 502, 118);
  var fs = 54; g.fillStyle = '#4A1230'; g.textAlign = 'center'; g.textBaseline = 'middle';
  do { g.font = fs + 'px "Rozha One", Georgia, serif'; fs -= 2; } while (g.measureText(text).width > 440 && fs > 20);
  g.fillText(text, 256, 68); return tex(c);
}
function dotTex() { var c = cv(64, 64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,236,190,1)'); gr.addColorStop(.4, 'rgba(255,200,120,.35)'); gr.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return tex(c, 1, 1); }

var KIND = { haldi: 'powder', amchur: 'powder', jaggery: 'chunk', misri: 'crystal', kalanamak: 'crystal', dalchini: 'stick', elaichi: 'pod', onion: 'flake' };

export function start(opts) {
  var mount = opts.mount, items = opts.items, onIndex = opts.onIndex || function () {};
  var mobile = Math.min(window.innerWidth, window.innerHeight) < 700 || /Mobi|Android/i.test(navigator.userAgent);
  var renderer = new THREE.WebGLRenderer({ antialias: !mobile, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .98;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  var canvas = renderer.domElement; canvas.className = 'gl'; canvas.setAttribute('aria-hidden', 'true'); mount.appendChild(canvas);

  var scene = new THREE.Scene(); scene.background = new THREE.Color(0x120824); scene.fog = new THREE.Fog(0x160a2a, 9, 34);
  var camera = new THREE.PerspectiveCamera(60, 1, .1, 80);

  /* environment reflections from a tiny lit room */
  (function () {
    var pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene();
    var room = new THREE.Mesh(new THREE.BoxGeometry(10, 6, 10), new THREE.MeshBasicMaterial({ color: 0x2b1c3a, side: THREE.BackSide })); es.add(room);
    [[0, 2.9, 0, 6, 0xffd9a0, 6], [-4.8, 1.5, 0, 3, 0xffb070, 3], [4.8, 1.5, 0, 3, 0xe9b4ff, 2.2]].forEach(function (l) {
      var m = new THREE.Mesh(new THREE.PlaneGeometry(l[3], l[3]), new THREE.MeshBasicMaterial({ color: new THREE.Color(l[4]).multiplyScalar(l[5]), side: THREE.DoubleSide }));
      m.position.set(l[0], l[1], l[2]); m.lookAt(0, 0, 0); es.add(m);
    });
    scene.environment = pm.fromScene(es, .04).texture; scene.environmentIntensity = .55; pm.dispose();
  })();

  var n = items.length, DZ = 1.95, Z0 = 3.2, LEN = Z0 + n * DZ + 4, W = 3.5, H = 3.5, zc = -(LEN / 2) + 4;
  var zStart = 3.0, zEnd = -(Z0 + (n - 1) * DZ) + 1.2;

  var woodDark = new THREE.MeshStandardMaterial({ map: woodTex('#6C3F1E'), roughness: .62, metalness: .02 });
  var woodLight = new THREE.MeshStandardMaterial({ map: woodTex('#9B6A38'), roughness: .55, metalness: .02 });
  var ftex = tileTex(); ftex.repeat.set(W * 2 / 2.4, LEN / 2.4);
  var floorMat = new THREE.MeshStandardMaterial({ map: ftex, roughness: .5, metalness: .05 });
  var wtex = plasterTex('#4C2A7C'); wtex.repeat.set(LEN / 4, 1);
  var wallMat = new THREE.MeshStandardMaterial({ map: wtex, roughness: .92 });

  var floor = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, LEN), floorMat); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, zc); floor.receiveShadow = true; scene.add(floor);
  var rt = runnerTex(); rt.repeat.set(1, LEN / 4);
  var runner = new THREE.Mesh(new THREE.PlaneGeometry(1.5, LEN - 1), new THREE.MeshStandardMaterial({ map: rt, roughness: .95 })); runner.rotation.x = -Math.PI / 2; runner.position.set(0, .006, zc); runner.receiveShadow = true; scene.add(runner);
  var ceil = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, LEN), new THREE.MeshStandardMaterial({ map: woodTex('#6A3F22'), roughness: .8 })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H, zc); scene.add(ceil);
  [-1, 1].forEach(function (s) {
    var w = new THREE.Mesh(new THREE.PlaneGeometry(LEN, H), wallMat); w.position.set(s * W, H / 2, zc); w.rotation.y = -s * Math.PI / 2; w.receiveShadow = true; scene.add(w);
    var skirt = new THREE.Mesh(new THREE.BoxGeometry(.06, .16, LEN), woodDark); skirt.position.set(s * (W - .03), .08, zc); scene.add(skirt);
  });
  for (var b = 0; b < LEN / 1.9; b++) { var beam = new THREE.Mesh(new THREE.BoxGeometry(W * 2, .22, .2), woodDark); beam.position.set(0, H - .11, 4 - b * 1.9); scene.add(beam); }
  var endWall = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, H), wallMat); endWall.position.set(0, H / 2, zc - LEN / 2); scene.add(endWall);
  var backWall = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, H), wallMat); backWall.position.set(0, H / 2, zc + LEN / 2); backWall.rotation.y = Math.PI; scene.add(backWall);

  /* shelves with instanced jars on both walls */
  var shelfYs = [.62, 1.12, 1.62], jarCount = 0, jarSpots = [];
  [-1, 1].forEach(function (s) {
    shelfYs.forEach(function (y) {
      var pl = new THREE.Mesh(new THREE.BoxGeometry(.42, .05, LEN - 1), woodLight); pl.position.set(s * (W - .23), y, zc); pl.castShadow = true; pl.receiveShadow = true; scene.add(pl);
      for (var z = zc + LEN / 2 - 1; z > zc - LEN / 2 + 1; z -= .3 + R() * .12) { jarSpots.push([s * (W - .24), y + .025, z, .9 + R() * .5]); }
    });
    [-1, 1].forEach(function (e) { var br = new THREE.Mesh(new THREE.BoxGeometry(.4, 1.5, .04), woodDark); br.position.set(s * (W - .22), 1.1, zc + e * (LEN / 2 - .5)); scene.add(br); });
  });
  jarCount = jarSpots.length;
  var jarGeo = new THREE.CylinderGeometry(.075, .08, .27, 14), lidGeo = new THREE.CylinderGeometry(.08, .08, .04, 14), labGeo = new THREE.CylinderGeometry(.0815, .0865, .11, 14, 1, true);
  var jars = new THREE.InstancedMesh(jarGeo, new THREE.MeshPhysicalMaterial({ roughness: .22, metalness: .05, clearcoat: .8, clearcoatRoughness: .15 }), jarCount);
  var lids = new THREE.InstancedMesh(lidGeo, new THREE.MeshStandardMaterial({ color: 0xC99A2E, roughness: .35, metalness: .85 }), jarCount);
  var labs = new THREE.InstancedMesh(labGeo, new THREE.MeshStandardMaterial({ color: 0xF4E8CC, roughness: .8, side: THREE.DoubleSide }), jarCount);
  var pal = [0xE4A62A, 0x9C1A3E, 0xE8662C, 0xB3318A, 0x6B43A3, 0xD9C9A0, 0xC46A1C, 0x3E7D4F, 0x8A5A2B], mt = new THREE.Matrix4(), col = new THREE.Color();
  jarSpots.forEach(function (j, i) {
    var sc = j[3]; mt.compose(new THREE.Vector3(j[0], j[1] + .135 * sc, j[2]), new THREE.Quaternion(), new THREE.Vector3(1, sc, 1)); jars.setMatrixAt(i, mt);
    jars.setColorAt(i, col.setHex(pal[Math.floor(R() * pal.length)]));
    mt.compose(new THREE.Vector3(j[0], j[1] + .27 * sc + .02, j[2]), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)); lids.setMatrixAt(i, mt);
    mt.compose(new THREE.Vector3(j[0], j[1] + .12 * sc, j[2]), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)); labs.setMatrixAt(i, mt);
  });
  jars.castShadow = true; jars.receiveShadow = true; scene.add(jars, lids, labs);

  /* stations */
  var loader = new THREE.TextureLoader(), pending = 0, stations = [];
  var seedGeo = new THREE.SphereGeometry(1, 8, 6), boxGeo = new THREE.BoxGeometry(1, 1, 1), octGeo = new THREE.IcosahedronGeometry(1, 0), stickGeo = new THREE.CylinderGeometry(1, 1, 1, 8), flakeGeo = new THREE.BoxGeometry(1, 1, 1);
  var bowlPts = [], i0;
  for (i0 = 0; i0 <= 10; i0++) { var t = i0 / 10; bowlPts.push(new THREE.Vector2(.06 + Math.sin(t * Math.PI / 2) * .30, .02 + (1 - Math.cos(t * Math.PI / 2)) * .17)); }
  bowlPts.push(new THREE.Vector2(.37, .205), new THREE.Vector2(.345, .21));
  for (i0 = 10; i0 >= 0; i0--) { var u = i0 / 10; bowlPts.push(new THREE.Vector2(.0 + Math.sin(u * Math.PI / 2) * .30, .05 + (1 - Math.cos(u * Math.PI / 2)) * .15)); }
  var bowlGeo = new THREE.LatheGeometry(bowlPts, 40);

  items.forEach(function (it, i) {
    var s = i % 2 ? 1 : -1, z = -(Z0 + i * DZ), g = new THREE.Group(); g.position.set(s * 1.95, 0, z); scene.add(g);
    var top = new THREE.Mesh(new THREE.BoxGeometry(1.0, .07, 1.3), woodLight); top.position.y = .86; top.castShadow = true; top.receiveShadow = true; g.add(top);
    [[-.44, -.58], [.44, -.58], [-.44, .58], [.44, .58]].forEach(function (p) { var leg = new THREE.Mesh(new THREE.BoxGeometry(.07, .83, .07), woodDark); leg.position.set(p[0], .415, p[1]); leg.castShadow = true; g.add(leg); });
    var cloth = new THREE.Mesh(new THREE.BoxGeometry(.9, .01, 1.2), new THREE.MeshStandardMaterial({ color: 0xC9A66B, roughness: 1 })); cloth.position.y = .9; cloth.receiveShadow = true; g.add(cloth);
    var cg = new THREE.Group(); cg.scale.setScalar(1.55); cg.position.set(0, -.9 * .55, 0); g.add(cg);
    var bowl = new THREE.Mesh(bowlGeo, new THREE.MeshStandardMaterial({ map: woodTex('#8A4F26'), roughness: .5, side: THREE.DoubleSide })); bowl.position.set(0, .905, 0); bowl.scale.setScalar(1.15); bowl.castShadow = true; bowl.receiveShadow = true; cg.add(bowl);
    var base = new THREE.Color(it.color || '#C46A1C'), kind = KIND[it.id] || 'seed';
    var heapGeo = new THREE.SphereGeometry(.27, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2); var pos = heapGeo.attributes.position;
    for (var v = 0; v < pos.count; v++) { var x = pos.getX(v), yv = pos.getY(v), zz = pos.getZ(v), nz = (Math.sin(x * 40) + Math.sin(zz * 37 + 1) + Math.sin((x + zz) * 23)) * .004; pos.setXYZ(v, x * (1 + nz * 4), yv * .6 + nz, zz * (1 + nz * 4)); }
    heapGeo.computeVertexNormals();
    var heap = new THREE.Mesh(heapGeo, new THREE.MeshStandardMaterial({ color: kind === 'powder' ? base : base.clone().multiplyScalar(.75), roughness: kind === 'powder' ? 1 : .9 })); heap.position.set(0, .995, 0); heap.castShadow = true; heap.receiveShadow = true; cg.add(heap);
    if (kind !== 'powder') {
      var cnt = mobile ? 140 : 260, geo = kind === 'chunk' ? boxGeo : kind === 'crystal' ? octGeo : kind === 'stick' ? stickGeo : kind === 'flake' ? flakeGeo : seedGeo;
      var mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: kind === 'crystal' ? .15 : .55, metalness: 0 });
      if (kind === 'crystal') { mat.transparent = true; mat.opacity = .88; }
      var inst = new THREE.InstancedMesh(geo, mat, cnt); inst.castShadow = true; var m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
      for (var k = 0; k < cnt; k++) {
        var th = R() * Math.PI * 2, ph = Math.acos(1 - R() * .92) * .98, rad = .27, px = Math.sin(ph) * Math.cos(th) * rad, pz = Math.sin(ph) * Math.sin(th) * rad, py = Math.cos(ph) * rad * .6;
        e.set(R() * 6, R() * 6, R() * 6); q.setFromEuler(e);
        var sc = kind === 'chunk' ? new THREE.Vector3(.045, .035, .04).multiplyScalar(.7 + R() * .6) : kind === 'crystal' ? new THREE.Vector3(1, 1, 1).multiplyScalar(.022 + R() * .014) : kind === 'stick' ? new THREE.Vector3(.01, .22 + R() * .06, .01) : kind === 'flake' ? new THREE.Vector3(.04, .005, .03).multiplyScalar(.7 + R() * .6) : kind === 'pod' ? new THREE.Vector3(.02, .014, .014).multiplyScalar(.8 + R() * .5) : new THREE.Vector3(.013, .008, .008).multiplyScalar(.8 + R() * .6);
        if (kind === 'stick') { px *= .6; pz *= .6; e.set(Math.PI / 2 + (R() - .5) * .5, R() * 6, (R() - .5) * .5); q.setFromEuler(e); }
        m4.compose(new THREE.Vector3(px, .995 + py + (kind === 'stick' ? .02 : 0), pz), q, sc); inst.setMatrixAt(k, m4);
        var cc = kind === 'crystal' ? (it.id === 'misri' ? col.setHex(0xF4F1EA).offsetHSL(0, 0, -R() * .08) : col.copy(base).offsetHSL(0, 0, R() * .08)) : kind === 'pod' ? col.setHex(0x6E8F3A).offsetHSL(0, 0, R() * .1 - .05) : col.copy(base).offsetHSL((R() - .5) * .03, (R() - .5) * .1, (R() - .5) * .12);
        inst.setColorAt(k, cc);
      }
      cg.add(inst);
    }
    var pl = new THREE.Mesh(new THREE.PlaneGeometry(.78, .195), new THREE.MeshStandardMaterial({ map: plaqueTex(it.name), roughness: .6 })); pl.rotation.set(-.8, 0, 0); pl.position.set(0, .99, .52); g.add(pl);
    /* framed photo on wall */
    var fr = new THREE.Group(); fr.position.set(s * (W - .03), 2.35, z); fr.rotation.y = -s * Math.PI / 2; scene.add(fr);
    var frame = new THREE.Mesh(new THREE.BoxGeometry(1.34, 1.04, .06), new THREE.MeshStandardMaterial({ color: 0xB88A2E, roughness: .3, metalness: .8 })); fr.add(frame);
    pending++;
    var photo = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .9), new THREE.MeshStandardMaterial({ color: 0x333333, roughness: .85 })); photo.position.z = .034; fr.add(photo);
    loader.load(opts.photoBase + it.id + '.jpg', function (tx) { tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; photo.material = new THREE.MeshStandardMaterial({ map: tx, roughness: .8 }); done(); }, undefined, done);
    var lamp = new THREE.Mesh(new THREE.BoxGeometry(.7, .03, .06), new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xFFD79A, emissiveIntensity: 2.5 })); lamp.position.set(0, .62, .14); fr.add(lamp);
    stations.push({ x: s * 1.95, z: z, side: s, name: it.name });
  });
  function done() { pending--; if (pending <= 0 && opts.onReady) opts.onReady(); }

  /* sign on the far wall */
  var logoTex = loader.load(opts.logo || 'mark.png', function (t) { t.colorSpace = THREE.SRGBColorSpace; });
  var sign = new THREE.Mesh(new THREE.CircleGeometry(.9, 48), new THREE.MeshStandardMaterial({ map: logoTex, emissive: 0xffffff, emissiveMap: logoTex, emissiveIntensity: .55, roughness: .6 })); sign.position.set(0, 2, zc - LEN / 2 + .02); scene.add(sign);
  var farLight = new THREE.PointLight(0xFFD7A0, 18, 12, 2); farLight.position.set(0, 2.2, zc - LEN / 2 + 3); scene.add(farLight);

  /* pendant lamps (emissive meshes; a few real lights follow the camera) */
  var lampGeo = new THREE.ConeGeometry(.22, .2, 20, 1, true), bulbGeo = new THREE.SphereGeometry(.07, 12, 8);
  var lampMat = new THREE.MeshStandardMaterial({ color: 0x9C1A3E, roughness: .4, metalness: .5, side: THREE.DoubleSide }), bulbMat = new THREE.MeshStandardMaterial({ color: 0xFFE3B0, emissive: 0xFFC878, emissiveIntensity: 3 });
  for (var lz = 3; lz > zc - LEN / 2 + 1; lz -= 3.9) {
    var lp = new THREE.Group(); lp.position.set(0, 2.75, lz);
    var cord = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .75, 6), new THREE.MeshStandardMaterial({ color: 0x111111 })); cord.position.y = .4; lp.add(cord);
    var sh = new THREE.Mesh(lampGeo, lampMat); lp.add(sh); var bu = new THREE.Mesh(bulbGeo, bulbMat); bu.position.y = -.05; lp.add(bu); scene.add(lp);
  }
  scene.add(new THREE.HemisphereLight(0xCFB8FF, 0x6A3A1E, .55));
  var sun = new THREE.DirectionalLight(0xFFE2B8, 1.5); sun.castShadow = true; sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  var sc2 = sun.shadow.camera; sc2.left = -9; sc2.right = 9; sc2.top = 9; sc2.bottom = -9; sc2.near = .5; sc2.far = 30; sun.shadow.bias = -.0004; sun.shadow.normalBias = .03; sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  var spots = [], pts = [];
  for (var si = 0; si < 4; si++) { var sp = new THREE.SpotLight(0xFFD9A0, 60, 9, .55, .7, 2); scene.add(sp, sp.target); spots.push(sp); }
  for (var pi = 0; pi < 3; pi++) { var pl2 = new THREE.PointLight(0xFFC27A, 14, 11, 2); scene.add(pl2); pts.push(pl2); }

  /* dust */
  var dn = mobile ? 160 : 380, dg = new THREE.BufferGeometry(), dp = new Float32Array(dn * 3), dv = [];
  for (var d = 0; d < dn; d++) { dp[d * 3] = (R() - .5) * W * 1.8; dp[d * 3 + 1] = .3 + R() * 2.8; dp[d * 3 + 2] = zc + (R() - .5) * LEN; dv.push([(R() - .5) * .05, .02 + R() * .04, (R() - .5) * .05]); }
  dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  var dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: .06, map: dotTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .8 })); scene.add(dust);

  /* camera rig */
  var p = 0, curZ = zStart, mx = 0, my = 0, tmx = 0, tmy = 0, active = false, raf = 0, last = performance.now(), lastIdx = -1, time = 0;
  function size() { var w = mount.clientWidth || 800, h = mount.clientHeight || 500; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < .8 ? 74 : 60; camera.updateProjectionMatrix(); }
  var ro = new ResizeObserver(size); ro.observe(mount); size();
  function tick(now) {
    if (!active) { raf = 0; return; }
    var dt = Math.min(.05, (now - last) / 1000); last = now; time += dt;
    var tz = zStart + (zEnd - zStart) * p; curZ += (tz - curZ) * Math.min(1, dt * 5);
    mx += (tmx - mx) * Math.min(1, dt * 3); my += (tmy - my) * Math.min(1, dt * 3);
    var sway = Math.sin(p * 18) * .18, bob = Math.sin(time * 1.6) * .012;
    camera.position.set(sway, 1.58 + bob, curZ);
    camera.rotation.set(-.02 - my * .09, -mx * .42 + Math.sin(p * 18 + 1) * .04, 0, 'YXZ');
    sun.position.set(2, 8, curZ + 2.5); sun.target.position.set(0, 0, curZ - 3); sun.target.updateMatrixWorld();
    var ord = stations.map(function (s, i) { return { i: i, d: Math.abs(s.z - (curZ - 2.2)) }; }).sort(function (a, b) { return a.d - b.d; });
    spots.forEach(function (sp, k) { var s = stations[ord[k].i]; sp.position.set(s.x * .9, 3.1, s.z); sp.target.position.set(s.x, .9, s.z); sp.target.updateMatrixWorld(); });
    pts.forEach(function (pt, k) { var base = Math.round((curZ - 3) / 3.9); pt.position.set(0, 2.5, 3 - Math.max(0, base + k - 1) * 3.9); });
    var arr = dg.attributes.position.array;
    for (var q = 0; q < dn; q++) { arr[q * 3] += dv[q][0] * dt; arr[q * 3 + 1] += dv[q][1] * dt; arr[q * 3 + 2] += dv[q][2] * dt; if (arr[q * 3 + 1] > 3.2) arr[q * 3 + 1] = .3; }
    dg.attributes.position.needsUpdate = true;
    var best = 0, bd = 1e9; stations.forEach(function (s, i) { var dd = curZ - s.z; if (dd > .3 && Math.abs(dd - 3.4) < bd) { bd = Math.abs(dd - 3.4); best = i; } });
    if (best !== lastIdx) { lastIdx = best; onIndex(best); }
    renderer.render(scene, camera); raf = requestAnimationFrame(tick);
  }
  function stillFrame() { curZ = zStart + (zEnd - zStart) * p; active = true; tick(performance.now()); active = false; }
  return {
    setProgress: function (v) { p = Math.max(0, Math.min(1, v)); },
    setPointer: function (x, y) { tmx = x; tmy = y; },
    setActive: function (a) { if (a === active) return; active = a; if (a && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } },
    still: stillFrame, resize: size,
    dispose: function () { active = false; ro.disconnect(); renderer.dispose(); if (canvas.parentNode) canvas.parentNode.removeChild(canvas); }
  };
}
