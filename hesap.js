/* Cevabı yazılan hesap soruları.
   Her üretici: q soru, a gösterilecek cevap, v sayı (veya metin), birim, tol bağıl hata payı,
   s çözüm adımları, h sık yapılan hatalar [yanlış değer, açıklama] */
const HESAP = (() => {
  const tr = (x, n = 2) => x.toLocaleString('tr-TR', { maximumFractionDigits: n });
  const say = (key, q, v, birim, s, h = [], n = 2) => ({
    yaz: 1,
    key,
    q,
    v,
    birim,
    tol: n === 0 ? 0 : 0.015, /* tam sayı isteyen soruda pay yok */
    a: tr(v, n) + (birim ? ' ' + birim : ''),
    s,
    h,
  });
  const metin = (key, q, v, s, h = [], strip) => ({ yaz: 1, key, q, v, a: v, s, h, strip });
  const agi = () => {
    const p = pick([19, 20, 21, 22, 23, 25, 26, 27, 28, 29]);
    return [rndIP(), p];
  };
  return {
    iletim() {
      const b = pick([500, 1000, 1250, 1500]),
        r = pick([10, 20, 50, 100]),
        v = (b * 8) / (r * 1000);
      return say(
        `il${b}-${r}`,
        `${num(b)} baytlık paket ${r} Mbps hatta kaç milisaniyede iletilir?`,
        v,
        'ms',
        [
          `Bite çevir: ${num(b)} × 8 = ${num(b * 8)} bit.`,
          `Hıza böl: ${num(b * 8)} / ${num(r * 1e6)} = ${tr(v / 1000, 6)} saniye.`,
          `Milisaniye: ${tr(v, 3)} ms.`,
        ],
        [
          [v / 8, 'Baytı bite çevirmeyi unutmuşsun. 8 ile çarp.'],
          [v / 1000, 'Bu değer saniye. Milisaniye için 1000 ile çarp.'],
          [v * 1000, 'Bu değer mikrosaniye. 1000’e böl.'],
        ],
        3,
      );
    },
    yayilma() {
      const d = pick([100, 300, 600, 900, 1500, 2400, 4000, 6000]),
        iki = R(2),
        v = (d / 200000) * 1000 * (iki ? 2 : 1);
      return say(
        `ya${d}-${iki}`,
        `Fiberde ışık saniyede 200.000 km gidiyor. ${num(d)} km uzaklıkta ${iki ? 'gidiş dönüş' : 'tek yön'} yayılma süresi kaç milisaniyedir?`,
        v,
        'ms',
        [
          `Tek yön: ${num(d)} / 200.000 = ${tr(d / 200000, 5)} saniye = ${tr(d / 200)} ms.`,
          iki ? `Gidiş dönüş için 2 ile çarp: ${tr(v)} ms.` : `Sonuç ${tr(v)} ms.`,
        ],
        [
          [
            iki ? v / 2 : v * 2,
            iki ? 'Tek yönü bulmuşsun, soru gidiş dönüşü istiyor.' : 'Gidiş dönüşü bulmuşsun, soru tek yönü istiyor.',
          ],
          [v / 1000, 'Bu değer saniye. 1000 ile çarp.'],
        ],
      );
    },
    indirme() {
      const g = pick([1, 2, 3, 5, 8, 10]),
        r = pick([25, 40, 50, 80, 100, 200]),
        v = (g * 8000) / r;
      return say(
        `in${g}-${r}`,
        `${g} GB’lık dosya ${r} Mbps hatta en az kaç saniyede iner?`,
        v,
        'saniye',
        [`${g} GB = ${num(g * 1000)} MB = ${num(g * 8000)} megabit.`, `${num(g * 8000)} / ${r} = ${tr(v)} saniye.`],
        [
          [v / 8, 'Baytı bite çevirmeyi unutmuşsun. Dosya bayt, hat bit ile ölçülür.'],
          [v / 60, 'Dakika bulmuşsun, soru saniye istiyor.'],
        ],
      );
    },
    bdp() {
      const r = pick([10, 50, 100, 200, 500, 1000]),
        t = pick([20, 40, 80, 100, 200]),
        v = (r * t) / 8000;
      return say(
        `bd${r}-${t}`,
        `${num(r)} Mbps hat ve ${t} ms RTT için bant genişliği gecikme çarpımı kaç megabayttır?`,
        v,
        'MB',
        [`${num(r)} Mbps × ${tr(t / 1000, 3)} saniye = ${tr((r * t) / 1000)} megabit.`, `8’e böl: ${tr(v, 4)} MB.`],
        [
          [v * 8, 'Megabit bulmuşsun. Megabayt için 8’e böl.'],
          [v * 1000, 'RTT’yi saniyeye çevirmemişsin.'],
        ],
        4,
      );
    },
    link() {
      const tx = pick([-6, -5, -3, 0, 2]),
        km = pick([5, 10, 15, 20, 30]),
        ek = int(2, 6),
        kon = 2,
        k = km * 0.35 + ek * 0.1 + kon * 0.5,
        v = +(tx - k).toFixed(2);
      return say(
        `li${tx}-${km}-${ek}`,
        `Verici ${tr(tx).replace('-', '−')} dBm. Hat ${km} km (0,35 dB/km), ${ek} füzyon ek (0,1 dB) ve ${kon} konnektör (0,5 dB) var. Alıcıya ulaşan güç kaç dBm’dir?`,
        v,
        'dBm',
        [
          `Fiber: ${km} × 0,35 = ${tr(km * 0.35)} dB.`,
          `Ekler: ${ek} × 0,1 = ${tr(ek * 0.1)} dB. Konnektörler: 1 dB.`,
          `Toplam kayıp ${tr(k)} dB.`,
          `${tr(tx)} − ${tr(k)} = ${tr(v)} dBm.`,
        ],
        [
          [-v, 'Sayı doğru, işaret ters. Kayıp verici gücünden çıkarılır.'],
          [k, 'Toplam kaybı bulmuşsun. Bunu verici gücünden çıkar.'],
          [tx + k, 'Kaybı eklemişsin, çıkarman gerekir.'],
        ],
      );
    },
    ack() {
      const s = int(1, 90) * 100 + 1,
        n = pick([200, 500, 536, 1000, 1460]);
      return say(
        `ac${s}-${n}`,
        `İstemci sıra numarası ${s} ile ${num(n)} bayt gönderdi. Sunucu hepsini aldı. Onay numarası kaç olur?`,
        s + n,
        '',
        ['Onay numarası, beklenen sıradaki baytı söyler.', `${s} + ${num(n)} = ${s + n}.`],
        [
          [s + n - 1, 'Bu, alınan son bayt. Onay numarası bir sonrakini söyler.'],
          [n, 'Yalnızca bayt sayısını yazmışsın. Sıra numarasına ekle.'],
          [s + 1, 'Veri baytlarını saymamışsın.'],
        ],
        0,
      );
    },
    cihaz() {
      const p = int(19, 29),
        v = hosts(p);
      return {
        ...say(
          'ci' + p,
          `/${p} bir ağda cihazlara en fazla kaç adres verilebilir?`,
          v,
          '',
          [
            `Cihaz biti: 32 − ${p} = ${32 - p}.`,
            `2 üzeri ${32 - p} = ${num(v + 2)}.`,
            `Ağ ve yayın adresini çıkar: ${num(v)}.`,
          ],
          [
            [v + 2, 'Ağ ve yayın adresini çıkarmayı unutmuşsun.'],
            [v + 1, '1 değil, 2 adres çıkarılır: ağ ve yayın.'],
            [2 ** p, 'Ağ bitlerini kullanmışsın. Üs, 32 − maske olmalı.'],
          ],
          0,
        ),
        tol: 0,
        strip: p,
      };
    },
    ag() {
      const [n, p] = agi(),
        v = ip(netOf(n, p));
      return metin(
        'ag' + n + p,
        `${ip(n)}/${p} adresinin ağ adresi nedir?`,
        v,
        [...solve(n, p), `Ağ adresi ${v}.`],
        [
          [ip(bcOf(n, p)), 'Yayın adresini yazmışsın. Ağ adresi bloğun ilk adresidir.'],
          [ip(netOf(n, p) + 1), 'Bu ilk cihaz adresi. Ağ adresi bir öncesidir.'],
          [ip(netOf(n, 24)), 'Son okteti 0 yapmak yalnızca /24 için doğrudur.'],
        ],
      );
    },
    yayin() {
      const [n, p] = agi(),
        v = ip(bcOf(n, p));
      return metin(
        'yy' + n + p,
        `${ip(n)}/${p} adresinin bulunduğu ağın yayın adresi nedir?`,
        v,
        [...solve(n, p), `Yayın adresi bloğun son adresidir: ${v}.`],
        [
          [ip(netOf(n, p)), 'Ağ adresini yazmışsın. Yayın adresi bloğun son adresidir.'],
          [ip(bcOf(n, p) - 1), 'Bu son cihaz adresi. Yayın adresi bir sonrasıdır.'],
          [ip(bcOf(n, p) + 1), 'Bu, sonraki ağın adresi. Yayın adresi bir öncesidir.'],
        ],
      );
    },
    maske() {
      const p = pick([9, 10, 11, 12, 13, 14, 17, 18, 19, 20, 21, 22, 23, 25, 26, 27, 28, 29, 30]),
        v = ip(mask(p));
      return metin(
        'mk' + p,
        `/${p} maskesinin noktalı yazılışı nedir?`,
        v,
        [`Soldan ${p} bit 1 olur.`, maskSay(p)],
        [
          [ip(~mask(p) >>> 0), 'Wildcard yazmışsın. Maskede ağ bitleri 1’dir.'],
          [ip(mask(p - 1)), 'Bir bit eksik saymışsın.'],
          [ip(mask(p + 1)), 'Bir bit fazla saymışsın.'],
        ],
        p,
      );
    },
    sayac() {
      const m = pick([80, 120, 160, 250, 400, 640]),
        sn = pick([30, 60, 120, 300]),
        bayt = (m * 1e6 * sn) / 8;
      return say(
        `sy${m}-${sn}`,
        `Portun giriş sayacı ${sn} saniyede ${num(bayt)} bayt arttı. Ortalama hız kaç Mbps’tir?`,
        m,
        'Mbps',
        [
          `Bite çevir: ${num(bayt)} × 8 = ${num(bayt * 8)}.`,
          `Süreye böl: ${num(bayt * 8)} / ${sn} = ${num(m * 1e6)} bps.`,
          `${m} Mbps.`,
        ],
        [
          [m / 8, 'Baytı bite çevirmeyi unutmuşsun.'],
          [m * sn, 'Süreye bölmeyi unutmuşsun.'],
          [m * 1e6, 'bps bulmuşsun. Mbps için 1.000.000’a böl.'],
        ],
      );
    },
    yedek() {
      const n = pick([3, 4, 5, 6, 8, 10, 12, 20]),
        v = (n * (n - 1)) / 2;
      return say(
        'fm' + n,
        `${n} router full mesh bağlanacak. Kaç bağlantı gerekir?`,
        v,
        '',
        ['Formül: n × (n − 1) / 2.', `${n} × ${n - 1} / 2 = ${v}.`],
        [
          [v * 2, 'Her bağlantıyı iki kez saymışsın. 2’ye böl.'],
          [n, 'Bu halka topolojinin bağlantı sayısı.'],
        ],
        0,
      );
    },
  };
})();
/* yazılan cevabı değerlendirir: {ok, not} */
function hesapBak(q, yazi) {
  const t = yazi.trim();
  if (typeof q.v === 'string') {
    const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(?:\/\d+)?$/.exec(t);
    if (!m) return { bos: 'Dört sayıyı noktayla ayırarak yaz, örneğin 192.168.1.64.' };
    const x = m.slice(1, 5).map(Number).join('.');
    return { ok: x === q.v, not: (q.h.find((y) => y[0] === x) || [])[1] };
  }
  let s = t.replace(/[−–]/g, '-').replace(/[^\d.,-]/g, '');
  /* Türkçe yazım: nokta binlik, virgül ondalık. "0.12" gibi noktalı ondalık da kabul edilir */
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  const x = parseFloat(s);
  if (!isFinite(x)) return { bos: 'Bir sayı yaz. Ondalık için virgül kullanabilirsin.' };
  const yakin = (v, tol) => Math.abs(x - v) <= Math.max(Math.abs(v) * tol, 1e-9);
  if (yakin(q.v, q.tol)) return { ok: true };
  return { ok: false, not: (q.h.find((y) => y[0] !== q.v && yakin(y[0], 0.005)) || [])[1] };
}
