import { DEADLINE } from "./roles";

const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif';
const nice = (s) => (/^\d{4}-\d\d-\d\d$/.test(s) ? s.split("-").reverse().join("/") : s);

const loadImage = (src) =>
  new Promise((res) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = () => res(null);
    i.src = src;
  });

/** Draws the filled form on an A4 canvas (150 dpi). Canvas text renders any script correctly. */
export async function drawPage(d) {
  const W = 1240;
  const H = 1754;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d");
  x.fillStyle = "#fff";
  x.fillRect(0, 0, W, H);

  const font = (s, w = 400) => {
    x.font = `${w} ${s}px ${FONT}`;
  };
  const T = (t, X, Y, col = "#1b1f24") => {
    x.fillStyle = col;
    x.fillText(t, X, Y);
  };
  const wrap = (t, w, max) => {
    const out = [];
    let line = "";
    for (let word of String(t || "").split(" ")) {
      while (x.measureText(word).width > w) {
        let i = word.length;
        while (i > 1 && x.measureText(word.slice(0, i)).width > w) i--;
        if (line) {
          out.push(line);
          line = "";
        }
        out.push(word.slice(0, i));
        word = word.slice(i);
      }
      const n = line ? `${line} ${word}` : word;
      if (x.measureText(n).width > w) {
        out.push(line);
        line = word;
      } else {
        line = n;
      }
    }
    if (line) out.push(line);
    return out.slice(0, max);
  };
  const box = (X, Y, w, h, t) => {
    x.fillStyle = "#f2f5f9";
    x.fillRect(X, Y, w, h);
    x.fillStyle = "#c3cddb";
    x.fillRect(X, Y + h - 2, w, 2);
    if (!t) return;
    let s = 23;
    font(s, 500);
    let L = wrap(t, w - 24, 9);
    while (L.length * s * 1.2 > h - 6 && s > 13) {
      s--;
      font(s, 500);
      L = wrap(t, w - 24, 9);
    }
    const y0 = Y + h / 2 - (L.length - 1) * s * 0.6 + s * 0.35;
    L.forEach((l, i) => T(l, X + 12, y0 + i * s * 1.2));
  };
  const frame = (Y, h, title) => {
    x.strokeStyle = "#d3dae4";
    x.lineWidth = 2;
    x.beginPath();
    if (x.roundRect) x.roundRect(60, Y, W - 120, h, 18);
    else x.rect(60, Y, W - 120, h);
    x.stroke();
    font(34, 700);
    T(title, 86, Y + 52, "#163a6e");
  };

  const logo = await loadImage("/images/sdi-logo.png");
  if (logo) x.drawImage(logo, 60, 44, 150, 150);
  font(24, 500);
  T("Team SDI Ummeed 2027 · Responsibility form", 236, 100, "#217a4b");
  font(64, 700);
  T(d.roleLabel, 232, 168);

  let y = 226;
  frame(y, 284, "My details");
  d.details.forEach((f, i) => {
    const X = 86 + (i % 3) * 360;
    const Y = y + 92 + (i > 2 ? 98 : 0);
    font(19, 500);
    T(f.label, X, Y, "#5b6472");
    box(X, Y + 10, 344, 58, f.value);
  });

  y += 308;
  const rh = Math.min(52, Math.floor(364 / Math.max(d.responsibilities.length, 1)));
  const h2 = 84 + d.responsibilities.length * rh;
  frame(y, h2, "My responsibilities");
  font(22, 600);
  const dl = `Deadline: ${DEADLINE}`;
  T(dl, W - 90 - x.measureText(dl).width, y + 50, "#5b6472");
  d.responsibilities.forEach((r, i) => {
    const Y = y + 74 + i * rh;
    x.fillStyle = "#e3e8ef";
    x.fillRect(86, Y, W - 172, 1);
    font(22, 600);
    const vw = x.measureText(r.value).width;
    font(22);
    const t = wrap(r.task, W - 220 - vw, 1)[0] ?? "";
    T(t, 90, Y + rh / 2 + 8);
    font(22, 600);
    T(r.value, W - 92 - vw, Y + rh / 2 + 8, "#163a6e");
  });

  y += h2 + 24;
  const N = Math.max(4, d.commitments.length);
  const q = N > 4 ? 64 : 84;
  frame(y, 110 + N * q, "My own commitment");
  font(21);
  T("Apart from the above, I would also like to take up:", 86, y + 88);
  T("By when", 940, y + 88, "#5b6472");
  for (let j = 0; j < N; j++) {
    const cm = d.commitments[j];
    const Y = y + 104 + j * q;
    font(24, 600);
    T(String(j + 1), 92, Y + q / 2 + 4, "#217a4b");
    box(124, Y, 794, q - 10, cm?.text ?? "");
    box(934, Y, 220, q - 10, cm ? nice(cm.byWhen) : "");
  }

  y += 136 + N * q;
  font(19, 500);
  T("Signature", 60, y + 14, "#5b6472");
  T("Date", 660, y + 14, "#5b6472");
  box(60, y + 26, 570, 72, d.signature);
  box(660, y + 26, 520, 72, nice(d.date));

  font(18);
  T("SDI Ummeed · Education | Career | Healthcare", 60, 1720, "#5b6472");
  return c;
}

/** Wraps the canvas JPEG in a minimal single-page A4 PDF. */
export async function buildPdf(c) {
  const b = await new Promise((r, j) =>
    c.toBlob((bl) => (bl ? r(bl) : j(new Error("toBlob failed"))), "image/jpeg", 0.92)
  );
  const jpg = new Uint8Array(await b.arrayBuffer());
  const E = new TextEncoder();
  const parts = [];
  const off = [];
  let n = 0;
  const put = (s) => {
    const u = typeof s === "string" ? E.encode(s) : s;
    parts.push(u);
    n += u.length;
  };
  const obj = (s) => {
    off.push(n);
    put(`${off.length} 0 obj\n`);
    put(s);
  };
  const ct = "q 595.28 0 0 841.89 0 0 cm /I Do Q";
  put("%PDF-1.4\n");
  obj("<</Type/Catalog/Pages 2 0 R>>\nendobj\n");
  obj("<</Type/Pages/Kids[3 0 R]/Count 1>>\nendobj\n");
  obj(
    "<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>\nendobj\n"
  );
  obj(
    `<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>\nstream\n`
  );
  put(jpg);
  put("\nendstream\nendobj\n");
  obj(`<</Length ${ct.length}>>\nstream\n${ct}\nendstream\nendobj\n`);
  const xref = n;
  put(
    `xref\n0 6\n0000000000 65535 f \n${off
      .map((o) => `${String(o).padStart(10, "0")} 00000 n \n`)
      .join("")}trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`
  );
  return new Blob(parts, { type: "application/pdf" });
}
