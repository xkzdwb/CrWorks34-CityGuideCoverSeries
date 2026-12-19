/* Three.js 装帧：三层纸片 + 微距视差 + PNG 导出。 */
(function () {
  const THREE = window.THREE;
  const stage = document.getElementById("stage");
  const canvas = document.getElementById("scene");
  const loading = document.getElementById("loading");
  const gridModal = document.getElementById("gridModal");
  const gridWrap = document.getElementById("gridWrap");
  const railGroups = document.getElementById("railGroups");
  const counter = document.getElementById("counter");
  const select = document.getElementById("citySelect");

  let renderer;
  let scene;
  let camera;
  let coverGroup;
  let planes = {};
  let shadowMesh;
  let dust;
  let current = 0;
  let cityTextures = null;
  let pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let clock = new THREE.Clock();
  let transition = 1;
  let exporting = false;

  const COVER_W = 3;
  const COVER_H = 4;

  function textureFrom(cv) {
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer ? renderer.capabilities.getMaxAnisotropy() : 4;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = true;
    return t;
  }

  function shadowTexture() {
    const c = document.createElement("canvas");
    c.width = 660;
    c.height = 860;
    const x = c.getContext("2d");
    x.shadowColor = "rgba(0,0,0,0.55)";
    x.shadowBlur = 46;
    x.fillStyle = "rgba(20,18,15,0.55)";
    const r = 22;
    const ix = 70;
    const iy = 90;
    const w = c.width - ix * 2;
    const h = c.height - iy * 2;
    x.beginPath();
    x.moveTo(ix + r, iy);
    x.arcTo(ix + w, iy, ix + w, iy + h, r);
    x.arcTo(ix + w, iy + h, ix, iy + h, r);
    x.arcTo(ix, iy + h, ix, iy, r);
    x.arcTo(ix, iy, ix + w, iy, r);
    x.closePath();
    x.fill();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  function grainTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const x = c.getContext("2d");
    const img = x.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 30 + Math.random() * 40;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = Math.random() * 26;
    }
    x.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 2.7);
    return t;
  }

  function setupThree() {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    scene = new THREE.Scene();
    camera = new THREE.OrthographicCamera(-1.7, 1.7, 2.1, -2.1, 0.1, 30);
    camera.position.set(0, 0, 6);
    camera.lookAt(0, 0, 0);

    coverGroup = new THREE.Group();
    scene.add(coverGroup);

    planes.back = new THREE.Mesh(new THREE.PlaneGeometry(COVER_W, COVER_H), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }));
    planes.mid = new THREE.Mesh(new THREE.PlaneGeometry(COVER_W, COVER_H), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }));
    planes.front = new THREE.Mesh(new THREE.PlaneGeometry(COVER_W, COVER_H), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }));
    planes.grain = new THREE.Mesh(new THREE.PlaneGeometry(COVER_W, COVER_H), new THREE.MeshBasicMaterial({ map: grainTexture(), transparent: true, opacity: 0.55, depthWrite: false }));
    planes.back.position.z = 0;
    planes.mid.position.z = 0.05;
    planes.front.position.z = 0.1;
    planes.grain.position.z = 0.15;
    for (const k of ["back", "mid", "front", "grain"]) coverGroup.add(planes[k]);

    shadowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(COVER_W + 0.5, COVER_H + 0.5),
      new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false })
    );
    shadowMesh.position.z = -0.12;
    coverGroup.add(shadowMesh);

    makeDust();
    resize();
  }

  function makeDust() {
    const geo = new THREE.BufferGeometry();
    const n = 90;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = -3 + Math.random() * 5;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ size: 0.018, color: 0xd8c9ad, transparent: true, opacity: 0.4, sizeAttenuation: true, depthWrite: false });
    dust = new THREE.Points(geo, mat);
    scene.add(dust);
  }

  function resize() {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    renderer.setSize(w, h, false);
    const aspect = w / Math.max(1, h);
    let viewH = 4.7;
    let viewW = viewH * aspect;
    if (viewW < 3.55) {
      viewW = 3.55;
      viewH = viewW / aspect;
    }
    camera.left = -viewW / 2;
    camera.right = viewW / 2;
    camera.top = viewH / 2;
    camera.bottom = -viewH / 2;
    camera.updateProjectionMatrix();
  }

  function applyTextures(built) {
    const map = { back: built.back, mid: built.mid, front: built.front };
    for (const k of ["back", "mid", "front"]) {
      const old = planes[k].material.map;
      if (old) old.dispose();
      planes[k].material.map = textureFrom(map[k]);
      planes[k].material.needsUpdate = true;
    }
    cityTextures = built;
  }

  function setCity(index, instant) {
    current = ((index % window.CITIES.length) + window.CITIES.length) % window.CITIES.length;
    const city = window.CITIES[current];
    const built = window.Covers.build(city, 1200);
    applyTextures(built);
    if (!instant) {
      transition = 0;
    } else {
      transition = 1;
    }
    counter.textContent = `${String(current + 1).padStart(2, "0")} / ${window.CITIES.length}`;
    const gauge = document.getElementById("gaugeFill");
    if (gauge) gauge.style.transform = `scaleX(${(current + 1) / window.CITIES.length})`;
    document.getElementById("cityName").textContent = `${city.cn} · ${city.en}`;
    document.querySelectorAll(".city-item").forEach((el) => el.classList.toggle("active", Number(el.dataset.index) === current));
    if (select) select.value = String(current);
    location.hash = city.slug;
  }

  function buildRail() {
    railGroups.innerHTML = "";
    const groups = window.CITY_GROUPS || {};
    Object.keys(groups).forEach((key) => {
      const arr = window.CITIES.filter((c) => c.group === key);
      if (!arr.length) return;
      const title = document.createElement("div");
      title.className = "rail-title";
      title.innerHTML = `${groups[key]}<span>${arr.length} CITIES</span>`;
      railGroups.appendChild(title);
      const el = document.createElement("div");
      railGroups.appendChild(el);
      el.innerHTML = "";
      arr.forEach((city) => {
        const b = document.createElement("button");
        b.className = "city-item";
        b.dataset.index = city.index;
        b.innerHTML = `<span class="num">${String(city.index + 1).padStart(2, "0")}</span><span class="cn">${city.cn}</span><span class="en">${city.en}</span>`;
        b.onclick = () => setCity(city.index);
        el.appendChild(b);
      });
    });
    if (select) {
      select.innerHTML = "";
      Object.keys(groups).forEach((key) => {
        const arr = window.CITIES.filter((c) => c.group === key);
        if (!arr.length) return;
        const og = document.createElement("optgroup");
        og.label = groups[key];
        arr.forEach((city) => {
          const o = document.createElement("option");
          o.value = String(city.index);
          o.textContent = `${String(city.index + 1).padStart(2, "0")} ${city.cn} · ${city.en}`;
          og.appendChild(o);
        });
        select.appendChild(og);
      });
      select.onchange = () => setCity(Number(select.value));
    }
  }

  function buildGrid() {
    if (gridWrap.dataset.ready === "1") return;
    gridWrap.dataset.ready = "1";
    window.CITIES.forEach((city) => {
      const card = document.createElement("button");
      card.className = "grid-card";
      card.innerHTML = `<span class="ph">${city.en}</span><span class="cap">${String(city.index + 1).padStart(2, "0")} · ${city.cn}</span>`;
      card.onclick = () => {
        setCity(city.index);
        toggleGrid(false);
      };
      gridWrap.appendChild(card);
      setTimeout(() => {
        const cv = window.Covers.flatten(city, 340);
        const img = new Image();
        img.src = cv.toDataURL("image/png");
        img.alt = city.en;
        card.prepend(img);
        const ph = card.querySelector(".ph");
        if (ph) ph.remove();
      }, 30 + city.index * 60);
    });
  }

  function toggleGrid(open) {
    if (open) buildGrid();
    gridModal.classList.toggle("open", open);
    document.body.classList.toggle("modal-open", open);
  }

  function exportCanvas(city) {
    return new Promise((resolve) => {
      const built = window.Covers.build(city, 1200);
      const tmp = new THREE.Scene();
      const cam = new THREE.OrthographicCamera(-1.5, 1.5, 2, -2, 0.1, 10);
      cam.position.z = 5;
      const mats = [];
      [built.back, built.mid, built.front].forEach((cv, i) => {
        const tex = new THREE.CanvasTexture(cv);
        tex.colorSpace = THREE.SRGBColorSpace;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(3, 4), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
        m.position.z = i * 0.05;
        mats.push(m);
        tmp.add(m);
      });
      const grain = new THREE.Mesh(new THREE.PlaneGeometry(3, 4), new THREE.MeshBasicMaterial({ map: grainTexture(), transparent: true, opacity: 0.55, depthWrite: false }));
      grain.position.z = 0.15;
      tmp.add(grain);
      const rt = new THREE.WebGLRenderTarget(1200, 1600, { colorSpace: THREE.SRGBColorSpace });
      renderer.setRenderTarget(rt);
      renderer.setClearColor(0xf4efe4, 1);
      renderer.clear();
      renderer.render(tmp, cam);
      const pixels = new Uint8Array(1200 * 1600 * 4);
      renderer.readRenderTargetPixels(rt, 0, 0, 1200, 1600, pixels);
      renderer.setRenderTarget(null);
      renderer.setClearColor(0x000000, 0);
      const out = document.createElement("canvas");
      out.width = 1200;
      out.height = 1600;
      const ctx = out.getContext("2d");
      const img = ctx.createImageData(1200, 1600);
      for (let y = 0; y < 1600; y++) {
        const src = (1599 - y) * 1200 * 4;
        const dst = y * 1200 * 4;
        img.data.set(pixels.subarray(src, src + 1200 * 4), dst);
      }
      ctx.putImageData(img, 0, 0);
      mats.forEach((m) => { m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); });
      grain.geometry.dispose();
      grain.material.map.dispose();
      grain.material.dispose();
      rt.dispose();
      resolve(out.toDataURL("image/png"));
    });
  }

  async function exportCurrent() {
    if (exporting) return;
    exporting = true;
    const btn = document.getElementById("exportBtn");
    const old = btn.textContent;
    btn.textContent = "正在导出…";
    try {
      const data = await exportCanvas(window.CITIES[current]);
      const a = document.createElement("a");
      a.href = data;
      a.download = `${String(current + 1).padStart(2, "0")}-${window.CITIES[current].slug}.png`;
      a.click();
    } finally {
      exporting = false;
      btn.textContent = old;
    }
  }

  function bind() {
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    });
    document.getElementById("prev").onclick = () => setCity(current - 1);
    document.getElementById("next").onclick = () => setCity(current + 1);
    document.getElementById("exportBtn").onclick = exportCurrent;
    document.getElementById("gridBtn").onclick = () => toggleGrid(!gridModal.classList.contains("open"));
    document.getElementById("gridClose").onclick = () => toggleGrid(false);
    gridModal.addEventListener("click", (e) => {
      if (e.target === gridModal) toggleGrid(false);
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") setCity(current + 1);
      if (e.key === "ArrowLeft") setCity(current - 1);
      if (e.key.toLowerCase() === "e") exportCurrent();
      if (e.key.toLowerCase() === "g") toggleGrid(!gridModal.classList.contains("open"));
      if (e.key === "Escape") toggleGrid(false);
    });
    // 触屏左右滑
    let startX = null;
    let startY = null;
    canvas.addEventListener("pointerdown", (e) => { startX = e.clientX; startY = e.clientY; });
    canvas.addEventListener("pointerup", (e) => {
      if (startX == null) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      startX = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.2) setCity(current + (dx < 0 ? 1 : -1));
    });
  }

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    transition += (1 - transition) * 0.09;
    const e = 1 - Math.pow(1 - transition, 3);
    coverGroup.rotation.y = pointer.x * 0.07 + (1 - e) * -0.32;
    coverGroup.rotation.x = -pointer.y * 0.04;
    coverGroup.rotation.z = (1 - e) * 0.015;
    coverGroup.position.y = Math.sin(t * 0.55) * 0.012;
    planes.back.position.x = pointer.x * 0.004;
    planes.mid.position.x = pointer.x * 0.016 + (1 - e) * 0.05;
    planes.front.position.x = pointer.x * 0.03 + (1 - e) * 0.09;
    planes.grain.position.x = pointer.x * 0.035;
    for (const k of ["back", "mid", "front", "grain"]) {
      planes[k].material.opacity = k === "grain" ? 0.55 : 0.25 + e * 0.75;
    }
    dust.rotation.y = t * 0.008;
    dust.position.y = Math.sin(t * 0.1) * 0.1;
    renderer.render(scene, camera);
  }

  function boot() {
    setupThree();
    buildRail();
    bind();
    const hash = decodeURIComponent(location.hash.replace("#", ""));
    let start = 0;
    if (hash) {
      const i = window.CITIES.findIndex((c) => c.slug === hash || c.en.toLowerCase() === hash.toLowerCase());
      if (i >= 0) start = i;
    }
    setCity(start, true);
    animate();
    setTimeout(() => loading.classList.add("done"), 260);
    window.__coverApp = {
      ready: true,
      get current() { return current; },
      setCity,
      exportCurrent,
      exportCity: (i) => exportCanvas(window.CITIES[i]),
      cities: window.CITIES
    };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
