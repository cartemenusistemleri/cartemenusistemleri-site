// COMEBACK. sunucusunda tanımsız bir uca gelen istek: JSON 404.
// api.comebackglobal.com her yolu /api/comeback altına yeniden yazıyor (Cloudflare dönüştürme kuralı).
// Bu dosya olmasa, eşleşmeyen yollar sitenin ana sayfasına düşer; böylece o adreste yalnız sunucu yanıt verir.
// Daha belirli uçlar (hesap/, topluluk/, koc.js vb.) her zaman önce eşleşir.
export function onRequest() {
  return new Response(JSON.stringify({ hata: 'Bulunamadı.' }), {
    status: 404,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex',
    },
  });
}
