// COMEBACK. — yapay zekâ ortak işleri (koc.js ve foto.js içe aktarır; kendisi bir uç değildir)
//   aiOnayVar: kullanıcı, verisinin yapay zekâ sağlayıcısına (Anthropic) gitmesine uygulamada onay verdi mi (Apple 5.1.2)
//   kullanimYaz: her çağrının jeton (girdi/çıktı) sayısı günlük, tür, model ve kullanıcı başına toplanır → yönetim panelinde maliyet
// Tablo: ai_kullanim (gun, tur, model, kullanici_id, istek, girdi, cikti). Hesap silinince o kullanıcının satırları silinir.

export const AI_KULLANIM_SQL = 'CREATE TABLE IF NOT EXISTS ai_kullanim (gun TEXT NOT NULL, tur TEXT NOT NULL, model TEXT NOT NULL, kullanici_id TEXT NOT NULL, istek INTEGER NOT NULL DEFAULT 0, girdi INTEGER NOT NULL DEFAULT 0, cikti INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (gun, tur, model, kullanici_id))';

let hazir = false;
export async function aiTablo(db) {
  if (hazir || !db) return;
  try { await db.prepare(AI_KULLANIM_SQL).run(); } catch (e) { /* var */ }
  try { await db.prepare('ALTER TABLE kullanicilar ADD COLUMN ai_onay INTEGER').run(); } catch (e) { /* sütun zaten var */ }
  hazir = true;
}

export async function aiOnayVar(db, id) {
  await aiTablo(db);
  try { const r = await db.prepare('SELECT ai_onay FROM kullanicilar WHERE id = ?').bind(id).first(); return !!(r && r.ai_onay); } catch (e) { return false; }
}

export const ONAY_YOK = { hata: 'Yapay zekâ özelliklerini kullanmak için önce onay vermen gerekiyor.', aiOnay: false };

const bugunTR = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);

export async function kullanimYaz(env, iz, model, usage) {
  const db = env && env.COMEBACK_DB; if (!db || !iz || !iz.uid || !usage) return;
  try {
    await aiTablo(db);
    const girdi = (usage.input_tokens || 0) + (usage.cache_creation_input_tokens || 0) + (usage.cache_read_input_tokens || 0);
    await db.prepare('INSERT INTO ai_kullanim (gun, tur, model, kullanici_id, istek, girdi, cikti) VALUES (?1, ?2, ?3, ?4, 1, ?5, ?6) ON CONFLICT(gun, tur, model, kullanici_id) DO UPDATE SET istek = istek + 1, girdi = girdi + ?5, cikti = cikti + ?6')
      .bind(bugunTR(), String(iz.tur || 'diger').slice(0, 16), String(model || '?').slice(0, 60), iz.uid, girdi, usage.output_tokens || 0).run();
  } catch (e) { /* kayıt tutulamadıysa cevap yine gider */ }
}
