// Takvim. — Google Takvim köprüsü.
// Tarayıcı Google'ın iCal adresini doğrudan okuyamaz (CORS), bu yüzden takvim burada alınıp
// olduğu gibi geri verilir. Açık bir vekil olmaması için:
//   • yalnızca Takvim. hesabı olan biri çağırabilir (x-takvim-key, tabloda kayıtlı olmalı),
//   • yalnızca https://calendar.google.com/calendar/ical/…​.ics adresleri getirilir,
//   • yönlendirme izlenmez, yanıt boyutu sınırlıdır.
//   POST /api/takvim-ics  body { url }  → text/calendar | { ok:false, error }

import { kimlik, tablo } from './takvim.js';

const J = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const err = (e, s) => new Response(JSON.stringify({ ok: false, error: e }), { status: s, headers: J });
const MAX = 6 * 1024 * 1024;

function izinli(u) {
  let x;
  try { x = new URL(u); } catch (e) { return null; }
  if (x.protocol !== 'https:' || x.hostname !== 'calendar.google.com' || x.port || x.username || x.password) return null;
  if (!/^\/calendar\/ical\/[^/]+\/[^/]+\/[^/]+\.ics$/.test(x.pathname)) return null;
  x.hash = '';
  return x.toString();
}

export async function onRequestPost({ request, env }) {
  const id = await kimlik(request);
  if (!id) return err('Anahtar geçersiz', 400);
  const db = await tablo(env);
  if (!db) return err('Veritabanı bağlı değil', 503);
  const hesap = await db.prepare('SELECT 1 FROM takvim WHERE id = ?1').bind(id).first();
  if (!hesap) return err('Hesap bulunamadı', 404);

  let b;
  try { b = await request.json(); } catch (e) { return err('Geçersiz istek', 400); }
  const url = izinli(b && b.url);
  if (!url) return err('Yalnızca Google Takvim “iCal biçiminde gizli adres”i kabul edilir.', 400);

  let r;
  try {
    r = await fetch(url, { redirect: 'manual', headers: { accept: 'text/calendar' }, cf: { cacheTtl: 120, cacheEverything: true } });
  } catch (e) { return err('Google Takvim’e ulaşılamadı', 502); }
  if (r.status === 404 || r.status === 403) return err('Google bu adresi tanımadı. Gizli adresi yeniden kopyala.', 400);
  if (r.status !== 200) return err('Google Takvim yanıt vermedi (' + r.status + ')', 502);
  const len = +(r.headers.get('content-length') || 0);
  if (len > MAX) return err('Takvim çok büyük', 413);
  const txt = await r.text();
  if (txt.length > MAX) return err('Takvim çok büyük', 413);
  if (!/BEGIN:VCALENDAR/.test(txt.slice(0, 2000))) return err('Bu adres bir takvim döndürmedi', 400);
  return new Response(txt, { headers: { 'content-type': 'text/calendar; charset=utf-8', 'cache-control': 'no-store' } });
}
