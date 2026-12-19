/* 2.0 城市建筑总谱：每城以地标建筑为主体，街区只在两侧做低层框景。 */
(function () {
  const BASE = 1248;
  const L2 = window.Landmarks2;

  /* 每城：主地标从后到前排布。t=绘制器，x=中心，y=基座，h=高，w=宽。 */
  const ARCH = {
    ningbo: [["pagoda", 600, BASE, 560, 170]],
    hangzhou: [["pagoda", 760, BASE, 500, 150], ["pavilion", 300, BASE, 220, 230]],
    shanghai: [["orientalPearl", 420, BASE, 700, 210], ["shanghaiTower", 780, BASE, 780, 150]],
    beijing: [["forbiddenGate", 600, BASE, 330, 560], ["templeOfHeaven", 150, BASE, 260, 230]],
    guangzhou: [["cantonTower", 600, BASE, 720, 200]],
    shenzhen: [["pingan", 620, BASE, 760, 190]],
    jinan: [["pavilion", 600, BASE, 300, 300]],
    suzhou: [["pagoda", 780, BASE, 480, 150], ["waterTownGate", 320, BASE, 250, 330]],
    qingdao: [["pierPavilion", 600, BASE, 260, 330]],
    nanjing: [["zifeng", 940, BASE, 620, 130], ["sunYatSen", 560, BASE, 300, 430]],
    harbin: [["sophia", 600, BASE, 340, 290]],
    shaoxing: [["waterTownGate", 600, BASE, 280, 430]],
    nanchang: [["pavilion", 600, BASE, 420, 350]],
    chongqing: [["cableBridge", 600, BASE, 300, 720], ["hongyadong", 600, BASE, 380, 430]],
    chengdu: [["anshunBridge", 600, BASE, 260, 640]],
    dali: [["threePagodas", 600, BASE, 420, 430]],
    "hong-kong": [["ifcTower", 800, BASE, 620, 130], ["bankOfChina", 470, BASE, 700, 180]],
    macau: [["grandLisboa", 860, BASE, 480, 150], ["stPaulsRuins", 470, BASE, 420, 260]],
    tokyo: [["tokyoTower", 650, BASE, 720, 210], ["sensoji", 290, BASE, 260, 140]],
    seoul: [["namsanTower", 950, BASE, 500, 150], ["gwanghwamun", 560, BASE, 300, 430]],
    singapore: [["marinaBaySands", 600, BASE, 340, 540]],
    dubai: [["burjKhalifa", 510, BASE, 820, 140], ["burjAlArab", 910, BASE, 380, 180]],
    "kuala-lumpur": [["klTower", 980, BASE, 560, 100], ["petronas", 580, BASE, 600, 320]],
    mumbai: [["tajPalace", 850, BASE, 320, 260], ["gatewayIndia", 500, BASE, 320, 360]],
    osaka: [["tsutenkaku", 960, BASE, 420, 100], ["osakaCastle", 560, BASE, 380, 400]],
    bangkok: [["mahanakhon", 990, BASE, 460, 110], ["watArun", 560, BASE, 560, 240]],
    london: [["towerBridge", 380, BASE, 320, 580], ["bigBen", 780, BASE, 620, 120]],
    paris: [["eiffel", 600, BASE, 760, 230]],
    berlin: [["fernsehturm", 920, BASE, 620, 110], ["brandenburg", 490, BASE, 280, 430]],
    moscow: [["onionDomes", 600, BASE, 500, 300]],
    "saint-petersburg": [["onionDomes", 600, BASE, 480, 280]],
    venice: [["campanile", 780, BASE, 540, 110], ["stMarks", 400, BASE, 280, 380]],
    vatican: [["stPeters", 600, BASE, 500, 360]],
    milan: [["duomoMilan", 600, BASE, 440, 480]],
    edinburgh: [["edinburghCastle", 600, BASE, 420, 540]],
    amsterdam: [["westerkerk", 980, BASE, 420, 100], ["canalHouse", 560, BASE, 360, 540]],
    barcelona: [["sagradaFamilia", 600, BASE, 700, 460]],
    brussels: [["atomium", 600, BASE, 420, 420]],
    copenhagen: [["roundTower", 980, BASE, 360, 100], ["canalHouse", 560, BASE, 360, 500]],
    dublin: [["trinityCollege", 240, BASE, 280, 330], ["hapennyBridge", 640, BASE, 260, 560]],
    frankfurt: [["frankfurtSkyline", 600, BASE, 560, 600]],
    geneva: [["stPierre", 240, BASE, 300, 300], ["jetDEau", 680, BASE, 520, 240]],
    istanbul: [["galataTower", 1000, BASE, 420, 100], ["hagiaSophia", 560, BASE, 460, 620]],
    lisbon: [["belemTower", 600, BASE, 400, 300]],
    madrid: [["puertaAlcala", 600, BASE, 300, 460]],
    munich: [["frauenkirche", 600, BASE, 480, 420]],
    prague: [["pragueCastle", 600, BASE, 300, 600], ["charlesBridge", 600, BASE, 300, 660]],
    rome: [["colosseum", 600, BASE, 380, 560]],
    vienna: [["stStephens", 600, BASE, 600, 340]],
    warsaw: [["palaceOfCulture", 600, BASE, 640, 380]],
    zurich: [["grossmunster", 600, BASE, 400, 380]],
    "new-york": [["chrysler", 840, BASE, 560, 120], ["empireState", 540, BASE, 760, 190]],
    "san-francisco": [["goldenGate", 600, BASE, 520, 760]],
    chicago: [["willisTower", 600, BASE, 800, 180]],
    "los-angeles": [["hollywoodSign", 600, BASE, 300, 640]],
    "mexico-city": [["bellasArtes", 600, BASE, 420, 460]],
    miami: [["artDecoHotels", 600, BASE, 300, 620]],
    toronto: [["cnTower", 600, BASE, 820, 140]],
    seattle: [["spaceNeedle", 600, BASE, 700, 180]],
    "sao-paulo": [["masp", 600, BASE, 280, 620]],
    melbourne: [["eurekaTower", 940, BASE, 620, 110], ["flindersStreet", 540, BASE, 340, 560]],
    sydney: [["harbourBridge", 760, BASE, 400, 680], ["sydneyOpera", 400, BASE, 340, 540]],
    nairobi: [["kicc", 600, BASE, 500, 220]],
    "cape-town": [["tableMountain", 600, BASE, 520, 700]]
  };

  const ROW = {
    ningbo: "asian", hangzhou: "canal", shanghai: "asian", beijing: "asian", guangzhou: "asian",
    shenzhen: "modern", jinan: "asian", suzhou: "canal", qingdao: "asian", nanjing: "asian",
    harbin: "euro", shaoxing: "canal", nanchang: "asian", chongqing: "asian", chengdu: "asian", dali: "asian",
    "hong-kong": "modern", macau: "asian", tokyo: "japanese", seoul: "asian", singapore: "modern",
    dubai: "modern", "kuala-lumpur": "asian", mumbai: "asian", osaka: "japanese", bangkok: "asian",
    london: "euro", paris: "euro", berlin: "euro", moscow: "euro", "saint-petersburg": "euro",
    venice: "canal", vatican: "euro", milan: "euro", edinburgh: "brown", amsterdam: "canal",
    barcelona: "euro", brussels: "euro", copenhagen: "canal", dublin: "brown", frankfurt: "modern",
    geneva: "euro", istanbul: "euro", lisbon: "euro", madrid: "euro", munich: "euro", prague: "euro",
    rome: "euro", vienna: "euro", warsaw: "euro", zurich: "euro",
    "new-york": "brown", "san-francisco": "modern", chicago: "modern", "los-angeles": "deco",
    "mexico-city": "euro", miami: "deco", toronto: "modern", seattle: "modern",
    "sao-paulo": "modern", melbourne: "modern", sydney: "modern", nairobi: "modern", "cape-town": "modern"
  };

  function palette(city) {
    return city.palette.landmark || {
      body: city.palette.fills[0], roof: city.palette.roof, accent: city.palette.accent,
      light: "#ece3d2", base: "#b7ad9d", dark: "#4b463d"
    };
  }

  function hillRange(g, color, baseY, amp, seed) {
    const pts = [[-40, baseY]];
    for (let i = 0; i <= 8; i++) {
      const x = -40 + i * 160;
      const y = baseY - amp * (0.45 + 0.55 * Math.abs(Math.sin(i * 0.9 + seed)));
      pts.push([x, y]);
    }
    pts.push([1240, baseY], [1240, 1500], [-40, 1500]);
    g.path(pts, { fill: color, lw: 1.8, fillAlpha: 0.55 });
  }

  function water(g, city) {
    const w = city.scene.water;
    if (!w || w === "none") return;
    const y = 930;
    g.rect(-30, y, 1260, 190, { fill: w === "sea" ? "#a9bfc1" : "#b6c6bd", lw: 0, stroke: false, fillAlpha: 0.55 });
    for (let i = 0; i < 10; i++) g.line(20 + i * 120, y + 28 + (i % 4) * 28, 90 + i * 120, y + 28 + (i % 4) * 28, { lw: 1, alpha: 0.35 });
  }

  function distantSkyline(g, city) {
    const tint = city.palette.fills[1] || "#c9c3b3";
    let x = -30, i = 0;
    while (x < 1230) {
      const w = 46 + ((i * 37) % 40);
      const h = 70 + ((i * 53) % 100);
      g.rect(x, 1000 - h, w, h, { fill: tint, lw: 1, stroke: false, fillAlpha: 0.22 });
      x += w + 4;
      i++;
    }
  }

  function clouds(g, city) {
    for (let i = 0; i < 3; i++) {
      const x = 160 + i * 430;
      const y = 480 + (i % 2) * 60;
      g.path([[x, y], [x + 30, y - 16], [x + 68, y - 10], [x + 92, y + 4], [x + 60, y + 8], [x + 24, y + 6]], { stroke: true, lw: 1.8, alpha: 0.4 });
    }
    for (let i = 0; i < 4; i++) {
      const x = 760 + i * 36, y = 500 + (i % 2) * 18;
      g.path([[x - 10, y], [x - 4, y - 6], [x, y]], { stroke: true, lw: 1.8 });
      g.path([[x, y], [x + 4, y - 6], [x + 10, y]], { stroke: true, lw: 1.8 });
    }
  }

  function sideRows(g, city) {
    const style = city.rowStyle || "euro";
    L2.row(g, { x: -30, y: BASE, w: 310, h: 330, count: 2, style, c: palette(city) });
    L2.row(g, { x: 920, y: BASE, w: 310, h: 330, count: 2, style, c: palette(city) });
  }

  function drawLandmarks(g, city) {
    const items = city.arch || [[city.landmark.type, 600, BASE, city.landmark.h || 500, city.landmark.w || 220]];
    for (const [type, x, y, h, w] of items) {
      const fn = (window.Landmarks2 && window.Landmarks2[type]) || (window.Landmarks && window.Landmarks[type]);
      if (!fn) {
        window.Landmarks && window.Landmarks.skyline && window.Landmarks.skyline(g, { x, y, h, w, c: palette(city) });
        continue;
      }
      fn(g, { x, y, h, w, c: palette(city), tiers: city.landmark.tiers, domes: city.landmark.domes });
    }
  }

  function drawBack(g, city) {
    const hills = city.scene.hills;
    if (hills && hills !== "none") {
      hillRange(g, "#b9c1b2", 1010, 190, city.index || 1);
      if (hills === "mountain" || hills === "mountains") hillRange(g, "#a8b2a2", 1060, 260, (city.index || 1) + 2);
    }
    water(g, city);
    distantSkyline(g, city);
    clouds(g, city);
  }

  function drawMid(g, city) {
    sideRows(g, city);
    drawLandmarks(g, city);
  }

  window.Architecture = { drawBack, drawMid, ARCH };
})();
