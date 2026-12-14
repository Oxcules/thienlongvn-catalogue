/**
 * Excel "Product Code" (1 dòng = 1 mã, cột "Các màu" liệt kê màu) → data/<nước>.json công khai.
 * Quy tắc:
 *   - Bỏ dòng NOTE = Stop / Release stock.
 *   - 1 Product Code = 1 sản phẩm. "FO-058 (CUP50)" gộp vào "FO-058". Màu gộp lại, bỏ trùng, bỏ "(không màu)".
 *   - Xếp hạng theo cột "Doanh số …" (giảm dần). Nhóm mã tạo 80% doanh số đầu tiên → badge "bestseller";
 *     mã NOTE = New có bán (ngoài nhóm đó) → badge "new".
 *   - Chỉ xuất % (làm tròn 0,01%) và thứ hạng. KHÔNG xuất mã SAP, số lượng, doanh số tuyệt đối.
 */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const BEST_CUTOFF = 0.8;

  /** Tìm cột theo tiêu đề dòng 1 (không phân biệt hoa thường, bỏ dấu tiếng Việt). */
  const fold = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase().trim();
  const COLUMNS = {
    code: (h) => h === "product code",
    group: (h) => h === "nhom",
    note: (h) => h === "note",
    colors: (h) => h === "cac mau",
    revenue: (h) => h.startsWith("doanh so"),
  };

  function findColumns(header) {
    const cols = {};
    for (const [key, test] of Object.entries(COLUMNS)) {
      const index = header.findIndex((h) => test(fold(h)));
      if (index < 0) throw new Error(`Không thấy cột "${key}" ở dòng tiêu đề.`);
      cols[key] = index;
    }
    return cols;
  }

  function build(rows, country, updated) {
    const cols = findColumns(rows[0]);
    const map = new Map();
    let skipped = 0;

    for (const row of rows.slice(1)) {
      const raw = String(row[cols.code] || "").trim();
      if (!raw) continue;
      const note = String(row[cols.note] || "").trim();
      if (/stop|release/i.test(note)) {
        skipped++;
        continue;
      }
      const code = raw.replace(/\s*\(.*\)\s*$/, "").trim();
      const key = code.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (!map.has(key)) map.set(key, { productCode: code, group: "", colors: [], isNew: false, revenue: 0 });
      const p = map.get(key);
      p.group = p.group || String(row[cols.group] || "").trim();
      p.isNew = p.isNew || /^new/i.test(note);
      for (const c of String(row[cols.colors] || "").split(",")) {
        const color = c.trim();
        if (color && !color.startsWith("(") && !p.colors.includes(color)) p.colors.push(color);
      }
      p.revenue += Number(row[cols.revenue]) || 0;
    }

    const all = [...map.values()];
    const total = all.reduce((s, p) => s + p.revenue, 0) || 1;
    const sold = all.filter((p) => p.revenue > 0).sort((a, b) => b.revenue - a.revenue);
    const unsold = all.filter((p) => p.revenue <= 0);

    let cumulative = 0;
    const products = sold.map((p, i) => {
      const share = p.revenue / total;
      const badge = cumulative < BEST_CUTOFF ? "bestseller" : p.isNew ? "new" : null;
      cumulative += share;
      return { productCode: p.productCode, group: p.group, colors: p.colors, isNew: p.isNew, rank: i + 1, share: +share.toFixed(4), badge };
    });
    for (const p of unsold) {
      products.push({ productCode: p.productCode, group: p.group, colors: p.colors, isNew: p.isNew, rank: null, share: 0, badge: null });
    }

    const json = { country, updated, rankBy: "revenue", products, highlights: [] };
    const best = products.filter((p) => p.badge === "bestseller").length;
    const summary =
      `${products.length} mã (đã bỏ ${skipped} dòng Stop/Release) · ${sold.length} mã có bán · ${best} mã Best Seller\n` +
      `Top 10: ${products.slice(0, 10).map((p) => `${p.rank}. ${p.productCode} ${(p.share * 100).toFixed(1)}%`).join(" | ")}`;
    return { json, summary };
  }

  let result = null;
  $("updated").value = new Date().toISOString().slice(0, 7);

  $("file").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      const wb = XLSX.read(await file.arrayBuffer(), { type: "array" });
      const sheet = wb.Sheets["Product Code"] || wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
      result = build(rows, $("country").value.trim(), $("updated").value);
      $("log").textContent = `${result.summary}\n\n${JSON.stringify(result.json, null, 2)}`;
      $("download").disabled = false;
    } catch (error) {
      result = null;
      $("download").disabled = true;
      $("log").textContent = `Lỗi: ${error.message}`;
    }
  });

  $("download").addEventListener("click", () => {
    if (!result) return;
    result.json.country = $("country").value.trim();
    result.json.updated = $("updated").value;
    const blob = new Blob([JSON.stringify(result.json, null, 2)], { type: "application/json" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `${result.json.country}.json` });
    a.click();
    URL.revokeObjectURL(a.href);
  });
})();
