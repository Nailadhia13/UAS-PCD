F.forEach((f, i) => {
  let grup = $("op").querySelector(`[label="${f[0]}"]`);
  if (!grup) {
    grup = document.createElement("optgroup");
    grup.label = f[0];
    $("op").append(grup);
  }
  grup.append(new Option(f[1], i));
});

function drawHist(cv, img) {
  const x = cv.getContext("2d"),
    t = $("ht").value,
    hs = (t === "r" ? [0, 1, 2] : [-1]).map((c) => hist(img, c)),
    m = Math.max(...hs.flat()),
    angka = (v) => (t === "n" ? (v / (W * H)).toFixed(4) : Math.round(v));
  x.clearRect(0, 0, 310, 160);
  x.fillStyle = "#3b2f28";
  x.font = "10px Arial";
  x.textAlign = "right";
  [0, 0.5, 1].forEach((s) => x.fillText(angka(m * s), 40, 142 - s * 132));
  x.textAlign = "center";
  [0, 128, 255].forEach((v) => x.fillText(v, 44 + v, 155));
  x.fillRect(43, 8, 1, 135);
  x.fillRect(43, 142, 257, 1);
  hs.forEach((h, k) => {
    x.fillStyle = t === "r" ? ["#e5484d99", "#30a46c99", "#3e63dd99"][k] : "#7d8f97";
    h.forEach((v, i) => x.fillRect(44 + i, 142, 1, (-v / m) * 134));
  });
  return t === "n"
    ? "Sumbu y: probabilitas p(r) = n(r) / total piksel, jumlah seluruh p = 1"
    : "Sumbu y: jumlah piksel. Sumbu x: intensitas 0–255";
}
async function apply() {
  const id = ++run,
    f = F[$("op").value],
    p = +$("p").value,
    q = +$("q").value;
  ["p", "q"].forEach((k, n) => {
    const s = f[4 + n];
    $(k).hidden = !s;
    $("l" + k).textContent = s ? `${s[0]}: ${$(k).value}` : "";
  });
  const banding = f[3] === bandingkan,
    cocok = f[1] === "Matching";
  $("k2").hidden = $("g2").hidden = !banding;
  $("gb").hidden = !cocok;
  const need = /^(Penjumlahan|Pengurangan|Perkalian|Pembagian|AND|OR|XOR|Matching)$/.test(
    f[1],
  );
  if (!A || (need && !B)) {
    ph("co");
    ph("c2");
    [1, 2, 3, 4].forEach((n) => {
      $("h" + n).getContext("2d").clearRect(0, 0, 310, 160);
      $("m" + n).textContent = "";
    });
    $("info").textContent = A
      ? "Fitur ini perlu gambar B. Klik kotak Citra B."
      : "Pilih gambar A dulu dari galeri.";
    return;
  }
  const o = await f[3](p, q);
  if (id !== run) return;
  $("co").width = W;
  $("co").height = H;
  $("co").getContext("2d").putImageData(o, 0, 0);
  $("info").textContent = `${f[1]}. ${f[2]}${o.note ? "\n" + o.note : ""}`;
  $("m1").textContent = drawHist($("h1"), A);
  $("m2").textContent = drawHist($("h2"), o);
  if (cocok) $("m3").textContent = drawHist($("h3"), B);
  const judul = o.judul || ["Hasil"];
  $("t1").textContent = judul[0];
  $("t3").textContent = "Histogram " + (o.judul ? judul[0] : "hasil");
  if (o.kedua) {
    $("c2").width = W;
    $("c2").height = H;
    $("c2").getContext("2d").putImageData(o.kedua, 0, 0);
    $("t2").textContent = judul[1];
    $("t4").textContent = "Histogram " + judul[1];
    $("m4").textContent = drawHist($("h4"), o.kedua);
  }
}
function pick() {
  F[$("op").value].slice(4).forEach((s, n) => {
    const e = $(n ? "q" : "p");
    e.min = s[1];
    e.max = s[2];
    e.value = s[3];
  });
  apply();
}
let srcA, srcB;
function ph(id) {
  const c = $(id);
  c.width = 480;
  c.height = 320;
  const x = c.getContext("2d");
  x.fillStyle = "#fff";
  x.fillRect(0, 0, 480, 320);
  x.strokeStyle = "#c4ad99";
  x.lineWidth = 3;
  x.strokeRect(190, 95, 100, 80);
  x.beginPath();
  x.arc(265, 118, 9, 0, 7);
  x.moveTo(192, 170);
  x.lineTo(225, 130);
  x.lineTo(250, 160);
  x.lineTo(265, 145);
  x.lineTo(288, 170);
  x.stroke();
  x.fillStyle = "#8b6a55";
  x.font = "18px Arial";
  x.textAlign = "center";
  x.fillText(
    id === "co" || id === "c2" ? "Hasil muncul di sini" : "Klik untuk pilih dari galeri",
    240,
    215,
  );
}
function show(id, src, w, h) {
  const c = $(id);
  c.width = w;
  c.height = h;
  const x = c.getContext("2d");
  x.drawImage(src, 0, 0, w, h);
  return x.getImageData(0, 0, w, h);
}
function load() {
  const src = srcA || srcB;
  if (src) {
    const s = Math.min(1, 480 / Math.max(src.width, src.height));
    W = Math.round(src.width * s);
    H = Math.round(src.height * s);
  }
  A = srcA ? show("ca", srcA, W, H) : null;
  B = srcB ? show("cb", srcB, W, H) : null;
  if (!A) ph("ca");
  if (!B) ph("cb");
  apply();
}
["f1", "f2"].forEach(
  (id, n) =>
    ($(id).onchange = async (e) => {
      if (!e.target.files[0]) return;
      try {
        const im = await createImageBitmap(e.target.files[0]);
        n ? (srcB = im) : (srcA = im);
        load();
      } catch {
        $("info").textContent = "Berkas tidak bisa dibaca. Pilih gambar JPG atau PNG.";
      }
    }),
);
$("op").onchange = pick;
$("p").oninput = $("q").oninput = $("ht").onchange = apply;
$("ca").onclick = () => $("f1").click();
$("cb").onclick = () => $("f2").click();
pick();
load();