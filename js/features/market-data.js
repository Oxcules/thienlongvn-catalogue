/**
 * Dữ liệu trang chi tiết thị trường: đọc data/<country>.json, ghép với catalogue.
 * 1 phần tử = 1 Product Code. Màu chỉ là thuộc tính (mảng colors), KHÔNG tách thành mã riêng.
 * Dùng: const products = await TL.MarketData.load("cambodia");
 */
(function (TL) {
  "use strict";

  const { normalizeCode, url } = TL.utils;
  const { classify, buOf, productTitle } = TL.productCategories;

  const TOP_N = 10; // số mã được đánh số 1st…10 và vẽ trên biểu đồ Top
  const catalogueIndex = new Map(TL.CATALOGUE.map((item) => [normalizeCode(item.code), item]));

  /** Bổ sung ảnh, ngành hàng, tên hiển thị, trang catalogue cho 1 mã. */
  function enrich(raw) {
    const item = catalogueIndex.get(normalizeCode(raw.productCode));
    const category = classify(raw.productCode, raw.group, item);
    const fallbackImg = `products/${raw.productCode.replace(/[^A-Za-z0-9-]/g, "-")}.webp`;
    return {
      code: raw.productCode,
      colors: raw.colors || [],
      isNew: Boolean(raw.isNew),
      rank: raw.rank || null,
      share: raw.share || 0,
      isBest: raw.badge === "bestseller",
      category,
      bu: buOf(raw.productCode, category, item),
      title: productTitle(item, category),
      page: item ? item.page : null,
      img: url(`image/${item ? item.img : fallbackImg}`),
      isPageImage: Boolean(item && item.kind === "page"),
    };
  }

  /** Mã có thứ hạng lên trước (1st, 2nd…), rồi mã mới, rồi theo mã. */
  function byRank(a, b) {
    if (a.rank && b.rank) return a.rank - b.rank;
    if (a.rank || b.rank) return a.rank ? -1 : 1;
    if (a.isNew !== b.isNew) return a.isNew ? -1 : 1;
    return a.code.localeCompare(b.code);
  }

  async function load(countryId) {
    const res = await fetch(url(`data/${countryId}.json`), { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return {
      updated: data.updated || "",
      highlights: data.highlights || [],
      products: (data.products || []).map(enrich).sort(byRank),
    };
  }

  const top = (products) => products.filter((p) => p.rank && p.rank <= TOP_N);
  const sumShare = (list) => list.reduce((sum, p) => sum + p.share, 0);
  const pct = (share) => `${Math.round(share * 100)}%`;

  /** Tỷ lệ lựa chọn + số mã theo từng ngành hàng (giữ thứ tự TL.PRODUCT_CATEGORIES). */
  function byCategory(products) {
    return TL.PRODUCT_CATEGORIES.map((c) => {
      const list = products.filter((p) => p.category === c.key);
      return { ...c, count: list.length, share: sumShare(list) };
    }).filter((c) => c.count > 0);
  }

  TL.MarketData = { TOP_N, load, top, sumShare, pct, byCategory };
})(window.TL);
