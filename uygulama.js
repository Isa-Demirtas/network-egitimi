/* Ekranlar ve gezinme */
{
  const BOLUM = DERSLER.trim()
    .split(/^# /m)
    .slice(1)
    .map((b) => {
      const [h, ...r] = b.split(/^## /m),
        [id, t] = h
          .trim()
          .split('|')
          .map((x) => x.trim());
      return {
        id,
        t,
        ders: r.map((l) => {
          const i = l.indexOf('\n');
          return { t: tip(l.slice(0, i).trim()), g: l.slice(i + 1).trim() };
        }),
      };
    });
  const ALT = {
    temel: 'Cihazlar, hız, yapı',
    kablo: 'Bakır, fiber, PoE',
    osi: 'Katmanlar, TCP',
    ip: 'İkilik sayı, NAT, IPv6',
    subnet: 'Maske, blok, VLSM',
    switch: 'MAC, ARP, trunk, STP',
    yol: 'Rota, OSPF, VPN',
    hizmet: 'DHCP, DNS, Wi-Fi, arıza',
  };
  const KISA = { kablo: 'Kablo', osi: 'OSI ve portlar', subnet: 'Alt ağlar', hizmet: 'Hizmet ve arıza' };
  const FOTO = {
    temel: ['veri', 'Veri merkezi salonu, kablo tavaları ve kabinler'],
    kablo: ['sari', 'Mavi zeminde sarı ağ kablosu'],
    osi: ['panel', 'Numaralı patch panele takılı kablolar'],
    ip: ['priz', 'Duvardaki ağ prizine takılan mavi kablo'],
    subnet: ['kabin', 'Gruplara ayrılmış turkuaz ve sarı kablolar'],
    switch: ['switch', 'Fiber bağlantıların takıldığı switch portları'],
    yol: ['dunya', 'Uzaydan gece görünen şehir ışıkları'],
    hizmet: ['router', 'Arkasında ağ kablosu takılı kablosuz router'],
  };
  /* fotoğraf dosyası: [ad, Unsplash kimliği]. Hepsi 1080 × 720. */
  const F = {
    kapak: ['Switch ve mavi kablolar', 'PSpf_XgOM5w'],
    veri: ['Veri merkezi', 'aWslrFhs1w4'],
    sari: ['Sarı ağ kablosu', 'uBcgQA7fwEA'],
    panel: ['Patch panel', '40XgDxBfYXM'],
    priz: ['Ağ prizi', 'HAWbM1VDBQI'],
    kabin: ['Kabin', 'c-lSQecD9oI'],
    switch: ['Switch portları', 'T-IN5o3kxyA'],
    dunya: ['Gece dünya', 'Q1p7bh3SHj8'],
    mavi: ['Mavi kablolar', '_MauPmUJJ08'],
    gri: ['Gri ağ kablosu', 'w0aMCZIW6Qc'],
    fiber: ['Fiber bağlantılar', 'eVWWr6nmDf8'],
    router: ['Kablosuz router', 'hXVVNB6Qctg'],
  };
  const img = (k, alt, c = '') => `<img src="foto/${k}.jpg" width="1080" height="720" alt="${esc(alt)}" ${c}>`;
  /* bölümdeki ileri düzey dersler (0'dan sayarak) */
  const ILERI = {
    temel: [5],
    kablo: [5],
    osi: [5, 6],
    ip: [5, 6],
    subnet: [5, 6],
    switch: [5, 6],
    yol: [5, 6],
    hizmet: [5, 6],
  };
  const ileri = (i, j) => !!ILERI[BOLUM[i].id]?.includes(j);
  /* İki ayrı program. Birim: menüde görünen konu, L içindeki dersler [bölüm, ders] olarak durur. */
  const TEMEL = BOLUM.slice(0, 8).map((b, i) => ({
    id: b.id,
    t: b.t,
    kisa: KISA[b.id] || b.t,
    alt: ALT[b.id],
    foto: FOTO[b.id],
    renk: 'k' + (i + 1),
    L: b.ders.map((_, j) => [i, j]),
  }));
  const MODUL = [
    ['vaka', 'Arıza vakaları', 'Adım adım çözüm', ['gri', 'Beyaz zeminde gri ağ kablosu'], 'vaka 1 2 3 4 5 6'],
    [
      'plan',
      'Adres tasarımı',
      'VLSM, kampüs, IPv6',
      ['kabin', 'Gruplara ayrılmış turkuaz ve sarı kablolar'],
      'subnet 5 6 7 ip 7',
    ],
    [
      'protokol',
      'Protokollerin içi',
      'TCP, başlıklar, sinyal',
      ['veri', 'Veri merkezi salonu, kablo tavaları ve kabinler'],
      'temel 6 osi 7 6 ip 6 kablo 6',
    ],
    [
      'kampus',
      'Kampüs ve veri merkezi',
      'STP, LACP, VXLAN',
      ['switch', 'Fiber bağlantıların takıldığı switch portları'],
      'switch 5 6 7 kablo 7',
    ],
    [
      'rota',
      'İleri yönlendirme',
      'OSPF, BGP, yedeklilik',
      ['dunya', 'Uzaydan gece görünen şehir ışıkları'],
      'yol 4 5 6 7',
    ],
    [
      'isletme',
      'Güvenlik ve işletme',
      'ACL, TLS, izleme',
      ['panel', 'Numaralı patch panele takılı kablolar'],
      'hizmet 4 6 7 5',
    ],
    ['proje', 'Ofis ağı projesi', 'Sıfırdan teslime', ['mavi', 'Mavi ağ kabloları'], 'proje 1 2 3 4 5'],
  ].map(([id, t, alt, foto, d], n) => {
    const L = [];
    let i = 0;
    for (const x of d.split(' ')) {
      if (/\d/.test(x)) L.push([i, x - 1]);
      else i = BOLUM.findIndex((b) => b.id === x);
    }
    return {
      id,
      t,
      kisa: { kampus: 'Kampüs ağı', rota: 'Yönlendirme', isletme: 'Güvenlik', protokol: 'Protokoller' }[id] || t,
      alt,
      foto,
      renk: 'f' + (n + 1),
      L,
    };
  });
  const usta = () => profil?.seviye === 'orta',
    prog = () => (usta() ? MODUL : TEMEL),
    birimBul = (id) => prog().find((b) => b.id === id) || TEMEL.concat(MODUL).find((b) => b.id === id),
    icinde = (b, i, j) => b.L.findIndex((x) => x[0] === i && x[1] === j),
    birimi = (i, j) => [...prog(), ...TEMEL, ...MODUL].find((b) => icinde(b, i, j) >= 0),
    TOPLAM = () => prog().reduce((a, b) => a + b.L.length, 0);
  const URET = {
    temel: bank('temel'),
    kablo: bank('kablo'),
    osi: () => (R(3) ? bank('osi')() : GEN.port()),
    ip: () => (R(3) ? bank('ip')() : GEN.bit()),
    subnet: () => pick([GEN.maske, GEN.blok, GEN.blok, GEN.ayni, ihtiyacSor, tersSor, ozetSor, kacinciSor])(),
    switch: bank('switch'),
    yol: bank('yol'),
    hizmet: bank('hizmet'),
    vaka: bank('vaka'),
    plan: () => (R(5) < 2 ? bank('plan')() : pick([ozetSor, kacinciSor, ihtiyacSor])()),
    protokol: bank('protokol'),
    kampus: bank('kampus'),
    rota: bank('rota'),
    isletme: bank('isletme'),
    proje: bank('proje'),
  };
  URET.hesap = () => pick(Object.values(HESAP))();
  URET.karisik = () => URET[pick(prog()).id]();
  function ihtiyacSor() {
    const n = int(5, 400),
      p = needP(n),
      A = '/' + p;
    return {
      key: 'i' + n,
      q: `Ağ geçidi dahil ${n} adres gerekiyor. Yeten en küçük ağ hangisidir?`,
      a: A,
      o: four(
        A,
        mix([p - 1, p + 1, p - 2, p + 2].filter((x) => x < 31)).map((x) => '/' + x),
      ),
      s: [
        `Ağ ve yayın adresi için 2 ekle: ${n} + 2 = ${n + 2}.`,
        `Karşılayan ilk 2 üssü ${num(2 ** (32 - p))}, yani 2 üzeri ${32 - p}.`,
        `32 − ${32 - p} = /${p}. ${num(hosts(p))} adres verir.`,
      ],
      strip: p,
    };
  }
  function tersSor() {
    const p = int(17, 30),
      w = (x) => ip(~mask(x) >>> 0);
    return {
      key: 'w' + p,
      q: `${ip(mask(p))} maskesinin wildcard karşılığı nedir?`,
      a: w(p),
      o: four(
        w(p),
        mix([p - 1, p + 1, p - 2, p + 2, p - 3])
          .filter((x) => x > 8 && x < 32)
          .map(w),
      ),
      s: ['Her okteti 255’ten çıkar.', `Sonuç ${w(p)}.`],
    };
  }
  function ozetSor() {
    const k = int(1, 4),
      n = 2 ** k,
      b = int(0, Math.floor(255 / n)) * n,
      x = int(16, 31),
      o = b + n - 1,
      A = `172.${x}.${b}.0/${24 - k}`,
      Y = [
        `172.${x}.${b}.0/${25 - k}`,
        `172.${x}.${b}.0/${23 - k}`,
        `172.${x}.${o}.0/${24 - k}`,
        `172.${x}.${b}.0/${22 - k}`,
      ];
    return {
      key: 'z' + x + b + k,
      q: `172.${x}.${b}.0/24 ile 172.${x}.${o}.0/24 arasındaki ${n} ağı tam kapsayan özet hangisidir?`,
      a: A,
      o: four(A, Y),
      s: [
        `${n} tane /24 var, ${n} = 2 üzeri ${k}.`,
        `Maske ${k} bit kısalır: 24 − ${k} = /${24 - k}.`,
        `${b}, ${n} sayısının katı olduğu için ağ sınırında başlar.`,
      ],
    };
  }
  function kacinciSor() {
    const p = int(18, 23),
      z = 2 ** (24 - p),
      k = int(2, Math.min(60, 256 / z - 1)),
      x = int(16, 31),
      f = (i) => `172.${x}.${i * z}.0`,
      A = f(k),
      Y = [f(k - 1), f(k + 1 < 256 / z ? k + 1 : k - 2), `172.${x}.${k}.0`, f(0), `172.${x}.0.${k}`].filter(
        (v, i, a) => v !== A && a.indexOf(v) === i,
      );
    return {
      key: 'c' + x + p + k,
      q: `172.${x}.0.0/16, /${p} ağlara bölünüyor. İlk ağa 0 dersen ${k} numaralı ağ hangi adresten başlar?`,
      a: A,
      o: four(A, Y),
      s: [`/${p} için blok boyu üçüncü oktette ${z}.`, `${k} × ${z} = ${k * z}.`, `Ağ ${A}/${p}.`],
    };
  }

  /* metin biçimi */
  function tip(s) {
    return s.replace(/(\S)'(?=\S)/g, '$1’').replace(/"([^"]+)"/g, '“$1”');
  }
  function ic(s) {
    return esc(tip(s))
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/\[\[(.+?)\]\]/g, '<code>$1</code>')
      .replace(/Wi-Fi/g, '<span class="nw">Wi-Fi</span>')
      .replace(/([0-9a-f]{1,4}:){5,}[0-9a-f]{1,4}/gi, (x) => x.replace(/:/g, ':<wbr>'));
  }
  function yaz(g) {
    let h = '',
      bas = 0,
      L = g.split('\n'),
      i = 0;
    const al = (p) => {
      const o = [];
      while (i < L.length && p.test(L[i])) o.push(L[i++].replace(p, ''));
      return o;
    };
    while (i < L.length) {
      const l = L[i];
      if (/^{{/.test(l)) {
        h += `<figure data-f="${l.slice(2, -2)}">${DERSCIZIM[l.slice(2, -2)]()}</figure>`;
        i++;
      } else if (l.startsWith('### ')) {
        h += `<h2 id="b${++bas}">${ic(l.slice(4))}</h2>`;
        i++;
      } else if (l.startsWith('[foto:')) {
        const [k, t] = l.slice(6, -1).split('|');
        h += `<figure class="foto">${img(k, t, 'loading="lazy" decoding="async"')}<figcaption>${ic(t)}</figcaption></figure>`;
        i++;
      } else if (l.startsWith('= '))
        h += `<div class="formul">${al(/^= /)
          .map((x) => `<span>${ic(x)}</span>`)
          .join('')}</div>`;
      else if (l.startsWith('! ')) {
        h += `<aside><b>Sahadan</b><p>${ic(l.slice(2))}</p></aside>`;
        i++;
      } else if (l.startsWith('? '))
        h += `<section class="yokla"><h2>Kendini yokla</h2>${al(/^\? /)
          .map((x) => x.split(' | ').map(ic))
          .map(([s, c]) => `<details><summary>${s}</summary><p>${c}</p></details>`)
          .join('')}</section>`;
      else if (l.startsWith('> ')) {
        const [s, c] = l.slice(2).split(' | ').map(ic);
        h += `<details class="karar"><summary>${s}</summary><p>${c}</p></details>`;
        i++;
      } else if (l.startsWith('$ ')) h += `<pre tabindex="0">${al(/^\$ /).map(esc).join('\n')}</pre>`;
      else if (l.startsWith('- '))
        h += `<ul>${al(/^- /)
          .map((x) => `<li>${ic(x)}</li>`)
          .join('')}</ul>`;
      else if (/^\d+\. /.test(l))
        h += `<ol>${al(/^\d+\. /)
          .map((x) => `<li>${ic(x)}</li>`)
          .join('')}</ol>`;
      else if (l.startsWith('| ')) {
        const r = al(/^\| /).map((x) => (x.startsWith('| ') ? ' ' + x : x).split(' | ').map((y) => ic(y.trim())));
        h += `<div class="tw"><table class="c${r[0].length}"><thead><tr>${r[0].map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r
          .slice(1)
          .map((x) => `<tr>${x.map((y) => `<td>${y}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`;
      } else {
        if (l.trim()) h += `<p>${ic(l)}</p>`;
        i++;
      }
    }
    return h;
  }

  /* kayıtlar */
  let stat = load('agpratik-durum', {}),
    oku = load('agpratik-okunan', {}),
    run = null,
    W0 = 0;
  for (const [a, b] of [
    ['bit', 'ip'],
    ['maske', 'subnet'],
    ['port', 'osi'],
    ['vlan', 'switch'],
  ])
    if (stat[a]) {
      stat[b] ??= stat[a];
      delete stat[a];
    }
  const okundu = (id) => oku[id] || [],
    okur = (i, j) => okundu(BOLUM[i].id).includes(j),
    bOku = (b) => b.L.filter((x) => okur(...x)).length,
    nOku = () => prog().reduce((a, b) => a + bOku(b), 0);
  const pct = (id) => {
    const s = stat[id];
    return s && s.last.length ? Math.round((100 * s.last.reduce((a, b) => a + b, 0)) / s.last.length) : null;
  };
  /* profil: ad ve seviye. "sifir" temel konuları, "orta" ileri modülleri açar */
  let profil = load('agpratik-profil', null),
    girdi = false;
  try {
    girdi = !!sessionStorage.getItem('agpratik-girdi');
  } catch {}
  const siradaki = () => {
    const a = prog().flatMap((b) => b.L.filter((x) => !okur(...x)));
    return (!usta() && a.find((x) => !ileri(...x))) || a[0] || null;
  };
  /* birimde sıradaki dersin adresi, yoksa null */
  const sonraki = (i, j) => {
    const b = birimi(i, j);
    return b.L.slice(icinde(b, i, j) + 1).find((x) => usta() || ileri(i, j) || !ileri(...x)) || null;
  };
  const selam = () => {
    const h = new Date().getHours();
    return (
      (h >= 5 && h < 11 ? 'Günaydın' : h >= 11 && h < 18 ? 'İyi günler' : 'İyi akşamlar') +
      (profil?.ad ? ', ' + esc(profil.ad) : '')
    );
  };
  /* yanlışlar: doğru yapılınca 1, sonra 3 gün sonra yeniden sorulur, üçüncü doğruda listeden çıkar */
  const GUN = 864e5;
  let yanlis = load('agpratik-yanlis', {});
  const zamani = () => Object.values(yanlis).filter((x) => x.t <= Date.now());
  const yarim = () => load('agpratik-sinav', null),
    sakla = () => save('agpratik-sinav', run && run.i < run.list.length && (run.i || run.pick != null) ? run : null);
  /* arama: Türkçe harfler sadeleştirilir, uzunluk değişmez */
  const sade = (s) => s.toLocaleLowerCase('tr').replace(/[çğışöüâîû]/g, (c) => 'cgisouaiu'['çğışöüâîû'.indexOf(c)]);
  const DIZIN = BOLUM.flatMap((b, i) =>
    b.ders.map((d, j) => {
      const m = tip(
        d.g
          .replace(/^(\[foto:.*|{{.*)$/gm, '')
          .replace(/\*\*|\[\[|\]\]/g, '')
          .replace(/^(#+|[-$!=|?>]|\d+\.) /gm, '')
          .replace(/\s+/g, ' '),
      );
      return { i, j, t: d.t, m, s: sade(m), b: sade(d.t) };
    }),
  );
  let aranan = '';
  const terim = (x) => {
    const m = /^(\w+)-(\d)$/.exec(x[2]),
      b = BOLUM.find((b) => b.id === m[1]);
    return `<li><b>${esc(x[0])}</b><p>${esc(x[1])}</p><a href="#${x[2]}">${b.ders[m[2] - 1].t}</a></li>`;
  };
  function bul() {
    const q = sade(aranan.trim());
    if (q.length < 2) return `<h2>Sözlük</h2><ul class="soz">${SOZLUK.map(terim).join('')}</ul>`;
    const T = SOZLUK.filter((x) => sade(x[0] + ' ' + x[1]).includes(q))
        .sort((a, b) => sade(b[0]).startsWith(q) - sade(a[0]).startsWith(q))
        .slice(0, 6),
      D = DIZIN.filter((d) => d.b.includes(q) || d.s.includes(q)).sort((a, b) => b.b.includes(q) - a.b.includes(q));
    const kes = (d) => {
      const k = d.s.indexOf(q);
      if (k < 0) return esc(d.m.slice(0, 90)) + '…';
      const a = Math.max(0, d.m.lastIndexOf(' ', Math.max(0, k - 35)) + 1);
      return (
        (a ? '… ' : '') +
        esc(d.m.slice(a, k)) +
        '<mark>' +
        esc(d.m.slice(k, k + q.length)) +
        '</mark>' +
        esc(d.m.slice(k + q.length, k + q.length + 60)) +
        ' …'
      );
    };
    return (
      (T.length ? `<h2>Sözlük</h2><ul class="soz">${T.map(terim).join('')}</ul>` : '') +
        (D.length
          ? `<h2>Dersler</h2><ul class="bulunan">${D.slice(0, 20)
              .map((d) => `<li><a href="${link(d.i, d.j)}"><b>${d.t}</b><span>${kes(d)}</span></a></li>`)
              .join('')}</ul>`
          : '') || `<p>“${esc(aranan.trim())}” bulunamadı. Daha kısa yazmayı veya İngilizcesini dene.</p>`
    );
  }

  const link = (i, j) => `#${BOLUM[i].id}-${j + 1}`;

  /* giriş: temel programda sekiz bakır damar, ileri programda ince fiberler */
  function kablo() {
    const B = prog(),
      ince = usta();
    const W = document.documentElement.clientWidth,
      m = Math.max(20, (W - 980) / 2),
      g = ince ? 6 : 13,
      ar = W < 500 ? 14.5 : 19,
      pw = Math.min(130, Math.max(58, W * 0.15)),
      H = 80,
      px = W - m - pw,
      n = B.length,
      h = 30 + n * H,
      y = (i) => 66 + i * H,
      x = (i) => m + 8 + (n - 1 - i) * ar,
      CC = ince ? ['b', 'o', 'g', 'n', 'mid', 'bad', 'gold'] : ['o', 'o', 'g', 'b', 'b', 'g', 'n', 'n'];
    let d = '';
    for (let i = n - 1; i >= 0; i--) {
      const c = `var(--${CC[i]})`,
        p = `M${x(i)} 0V${y(i) - 16}Q${x(i)} ${y(i)} ${x(i) + 16} ${y(i)}H${px + pw * 0.5}`,
        s = !ince && i % 2 === 0;
      d += `<path d="${p}" stroke="color-mix(in srgb,${c} 65%,#000)" stroke-width="${g + 2}"/><path d="${p}" stroke="${s ? 'var(--sheath)' : c}" stroke-width="${g}"/>${s ? `<path d="${p}" stroke="${c}" stroke-width="${g}" stroke-dasharray="9 17"/>` : ''}`;
    }
    const pins = B.map((b, i) => {
      const on = bOku(b) === b.L.length;
      return `<rect x="${px + pw * 0.5}" y="${y(i) - 9}" width="${pw * 0.5 - 3}" height="18" fill="${on ? 'var(--gold)' : 'light-dark(#b9c2ca,#7d8892)'}" stroke="${on ? '#9d7722' : 'light-dark(#8e99a3,#a3adb6)'}"/>`;
    }).join('');
    return `<div class="kab" style="height:${h}px"><svg width="${W}" height="${h}" aria-hidden="true"><g><path d="M${px} 34H${W - m - 5}q5 0 5 5V${h - 9}q0 5-5 5H${px}z" fill="light-dark(#dfe5ea,#48525c)" stroke="light-dark(#9aa5af,#77838e)" stroke-width="2"/><path d="M${px} 34h${pw * 0.2}V${h - 4}H${px}z" fill="light-dark(#c5ced6,#5a656f)"/></g><g fill="none">${d}</g>${pins}</svg>${B.map(
      (b, i) => {
        const k = bOku(b);
        return `<a href="#${b.id}" style="top:${y(i) - 60}px;left:${m + 8 * ar + 16}px;right:${m + pw + 8}px"><b>${b.kisa}</b><span>${k ? `${b.L.length} dersin ${k}’${['', 'i', 'si', 'ü', 'ü', 'i', 'sı', 'si'][k]} okundu` : b.alt}</span></a>`;
      },
    ).join('')}</div>`;
  }

  /* dakikada 150 sözcük, teknik metin için ölçülü bir okuma hızı */
  const sure = (d) => Math.max(2, Math.round(d.g.split(/\s+/).length / 150));
  const icindekiler = (d) => {
    const B = d.g.split('\n').filter((l) => l.startsWith('### '));
    return `<details class="ic-d"><summary>Bu derste ${B.length} başlık, okuması ${sure(d)} dakika</summary><ol>${B.map((l, k) => `<li><button data-a="git" data-v="${k + 1}">${ic(l.slice(4))}</button></li>`).join('')}</ol></details>`;
  };
  const yazmali = (q, r) => {
    const d = r.pick != null,
      ok = d && r.res[r.i],
      n = d && !ok && hesapBak(q, r.pick).not;
    return d
      ? `<div class="yazdi ${ok ? 'y' : 'x'}"><span>Senin cevabın</span><b>${esc(r.pick)}</b><span>${ok ? 'Doğru' : 'Doğrusu'}</span>${ok ? '' : `<b>${q.a}</b>`}</div>${n ? `<p class="ipucu">${n}</p>` : ''}`
      : `<form class="cevap" id="cevap"><label for="cv">Cevabın${q.birim ? ', ' + q.birim : ''}</label><div><input id="cv" autocomplete="off" spellcheck="false" ${typeof q.v === 'string' ? 'inputmode="decimal" placeholder="0.0.0.0"' : q.v < 0 ? '' : 'inputmode="decimal"'}><button class="do">Kontrol et</button></div><p class="err" id="cverr" role="alert"></p></form>`;
  };
  const LGN = LAB.GOREV.length;
  const labBitti = () => load('agpratik-labbitti', []);
  const labIlk = () => {
    const b = labBitti();
    const k = LAB.GOREV.findIndex((_, i) => !b.includes(i));
    return k < 0 ? 0 : k;
  };
  const sevAc = (s) =>
    s === 'orta'
      ? 'Arıza vakaları, adres tasarımı, ileri konular ve baştan sona bir ofis ağı projesi açılır.'
      : 'Ağın ne olduğundan başlar, sekiz konuyu sırayla öğrenirsin.';
  const V = {
    hos() {
      const d = profil && location.hash !== '#hosgeldin',
        s = siradaki(),
        K = (src, alt) =>
          `<picture><source media="(min-width:760px)" srcset="foto/sari.jpg"><img src="foto/karsilama.jpg" width="822" height="1462" alt="" fetchpriority="high"></picture>`;
      return d
        ? `<section class="hos">${K()}<div class="yazi"><h1>${profil.ad ? 'Hoş geldin,<br>' + esc(profil.ad) : 'Tekrar<br>hoş geldin'}</h1></div><div class="alan">${s ? `<p>${nOku() ? 'Şurada kalmıştın' : 'İlk dersin'}<b>${BOLUM[s[0]].ders[s[1]].t}</b></p><button class="do" data-a="gir" data-v="1">Derse ${nOku() ? 'devam et' : 'başla'}</button>` : '<p>Bütün dersleri bitirdin.<b>Tebrikler</b></p>'}<button class="ikinci" data-a="gir" data-v="0">Bütün dersleri göster</button></div></section>`
        : `<section class="hos ilk">${K()}<div class="yazi"><h1>Eğitime<br>hoş geldin</h1><p>Kablodan yönlendirmeye, ağı birlikte öğreneceğiz.</p></div><form class="alan" id="tanis"><label for="ad">Sana nasıl seslenelim?</label><input id="ad" maxlength="18" autocomplete="given-name" autocapitalize="words" enterkeyhint="done" placeholder="Adın" value="${esc(profil?.ad || '')}"><fieldset><legend>Ağ bilgin nasıl?</legend><label><input type="radio" name="sev" value="sifir" ${profil?.seviye !== 'orta' ? 'checked' : ''}><span>Yeni başlıyorum</span></label><label><input type="radio" name="sev" value="orta" ${profil?.seviye === 'orta' ? 'checked' : ''}><span>Temelim var</span></label></fieldset><p id="sevac">${sevAc(profil?.seviye)}</p><button class="do">${profil ? 'Kaydet' : 'Eğitime başla'}</button></form></section>`;
    },
    giris() {
      const s = siradaki(),
        k = nOku(),
        b = s && BOLUM[s[0]];
      return `<section class="kilif">${usta() ? img('fiber', 'Fiber kabloların takılı olduğu bir panel', 'class="kapak" fetchpriority="high"') : img('kapak', 'Renkli ağ kablolarının takılı olduğu bir switch', 'class="kapak" fetchpriority="high"')}<div class="ic"><h1>${s ? selam() : 'Bütün dersleri bitirdin'}</h1><div class="sir">${s ? `<p><span>${k ? 'Kaldığın yer' : 'İlk ders'}</span><b>${b.ders[s[1]].t}</b></p><a class="do" href="${link(...s)}">${k ? 'Devam et' : 'Başla'}</a>` : `<p><span>Sırada</span><b>Karışık sınav</b></p><a class="do" href="#karisik-soru">Sınava gir</a>`}</div></div><div class="cetvel" style="grid-template-columns:repeat(${prog().length},1fr)" role="img" aria-label="${TOPLAM()} dersin ${k} tanesi okundu">${prog()
        .map(
          (b) =>
            `<span style="grid-template-columns:repeat(${b.L.length},1fr)">${b.L.map((x) => `<i class="${okur(...x) ? 'v' : ''}"></i>`).join('')}</span>`,
        )
        .join(
          '',
        )}</div></section>${kablo()}<div class="sar"><a class="txt" href="#diger">${usta() ? 'Temel konulara dön' : 'İleri modüllere bak'}</a>${KUR()}</div>`;
    },
    sinav() {
      const sat = (id, t, n, k) => {
        const p = pct(id);
        return `<a href="#${id}-soru"><b>${t}</b><span>${p == null ? n + ' soru' : '%' + p}</span>${k ? `<div class="fill ${k}"><i style="width:${p || 0}%"></i></div>` : ''}</a>`;
      };
      const y = yarim(),
        z = zamani().length,
        Yn = Object.values(yanlis),
        gun = Yn.length && Math.max(1, Math.ceil((Math.min(...Yn.map((x) => x.t)) - Date.now()) / GUN));
      const hp = pct('hesap');
      return `<h1>Alıştırma</h1>${y ? `<a class="do genis" href="#${y.id}-soru">Yarım kalan sınava dön, ${y.i + 1} / ${y.list.length}</a>` : ''}<a class="${y ? 'txt' : 'do genis'}" href="#karisik-soru">Karışık sınav, 20 soru</a>${Yn.length ? `<div class="tekrar"><b>Yanlışların</b>${z ? `<p>${z} soru tekrar edilmeyi bekliyor.</p><a class="do" href="#yanlis-soru">Tekrar et</a>` : `<p>${Yn.length} soru var. Sıradaki tekrar ${gun === 1 ? 'yarın' : gun + ' gün sonra'}.</p>`}</div>` : ''}<div class="iki-k"><a href="#hesap-soru"><b>Hesap soruları</b><span>Şık yok, cevabı sen yazarsın. Yanlışsa nerede saptığını söyler.${hp == null ? '' : ` Son başarın %${hp}.`}</span></a><a href="#lab"><b>Sanal switch</b><span>Komut yaz, VLAN ve trunk kur, arızayı bul. ${labBitti().length} / ${LGN} görev tamam.</span></a></div><h2 class="bos">Konu testleri</h2><div class="rows">${prog()
        .map((b) => sat(b.id, b.t, 10, b.renk))
        .join('')}</div>`;
    },
    birim(b) {
      const p = pct(b.id),
        ust = prog().includes(b)
          ? ['#giris', usta() ? 'Modüller' : 'Dersler']
          : ['#diger', TEMEL.includes(b) ? 'Temel konular' : 'İleri modüller'];
      return `<a class="geri" href="${ust[0]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>${ust[1]}</a><div class="bas"><h1>${b.t}</h1><div class="ust">${img(...b.foto)}</div></div><div class="band ${b.renk}"></div><ol class="dl">${b.L.map((x) => `<li><a href="${link(...x)}"><span>${BOLUM[x[0]].ders[x[1]].t}</span>${okur(...x) ? '<small>Okundu</small>' : TEMEL.includes(b) && ileri(...x) ? '<small class="il">İleri</small>' : ''}</a></li>`).join('')}</ol><div class="acts"><a class="do" href="#${b.id}-soru">10 soru çöz</a>${p == null ? '' : `<span class="note">Son cevaplarında başarın %${p}</span>`}</div>`;
    },
    diger() {
      const D = usta() ? TEMEL : MODUL;
      return `<a class="geri" href="#giris"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>${usta() ? 'Modüller' : 'Dersler'}</a><h1>${usta() ? 'Temel konular' : 'İleri modüller'}</h1><p class="note" style="margin-top:12px">${usta() ? 'Bir konuda takılırsan temeline buradan dönebilirsin.' : 'Alt ağ, VLAN ve yönlendirmeyi bilen için hazırlandı. Merak ettiğini şimdi de açabilirsin.'}</p><div class="rows">${D.map((b) => `<a href="#${b.id}"><b>${b.t}</b><span>${bOku(b)}/${b.L.length} ders</span><div class="fill ${b.renk}"><i style="width:${(100 * bOku(b)) / b.L.length}%"></i></div></a>`).join('')}</div><p><a class="txt" href="#hosgeldin">Seviyeni değiştir</a></p>`;
    },
    ders(i, j) {
      const b = birimi(i, j),
        k = icinde(b, i, j),
        d = BOLUM[i].ders[j],
        n = sonraki(i, j);
      return `<a class="geri" href="#${b.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>${b.kisa}</a><h1>${d.t}</h1><div class="band ${b.renk}"></div>${icindekiler(d)}<article>${yaz(d.g)}</article><div class="acts alt"><button class="do" data-a="bitti" data-v="${i * 100 + j}">${n ? 'Okudum, sıradaki: ' + BOLUM[n[0]].ders[n[1]].t : 'Okudum, sorulara geç'}</button>${k ? `<a class="txt" href="${link(...b.L[k - 1])}">Önceki ders</a>` : ''}</div>`;
    },
    soru() {
      const r = run,
        q = r.list[r.i],
        d = r.pick != null;
      return `<div class="top"><a class="geri" href="#sinav"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>${birimBul(r.id)?.kisa || r.ad}</a><span>${r.i + 1} / ${r.list.length}</span></div><div class="ten" style="grid-template-columns:repeat(${r.list.length},1fr)">${r.list.map((_, i) => `<i class="${i < r.res.length ? (r.res[i] ? 'y' : 'x') : i === r.i ? 'now' : ''}"></i>`).join('')}</div><p class="q" id="q" tabindex="-1">${tip(q.q)}</p>${q.yaz ? yazmali(q, r) : `<div class="opts">${q.o.map((o, i) => `<button data-a="ans" data-v="${i}" ${d ? 'disabled' : ''} class="${d ? (o === q.a ? 'y' : i === r.pick ? 'x' : '') : ''}"><span>${o}</span>${d && o === q.a ? '<span>Doğru</span>' : d && i === r.pick ? '<span>Yanlış</span>' : ''}</button>`).join('')}</div>`}${d ? `<div class="why" id="why" tabindex="-1"><h2>Çözüm</h2>${q.strip ? strip(q.strip) : ''}${q.rule ? rule(...q.rule) : ''}${q.s.length > 1 ? `<ol>${q.s.map((x) => `<li>${x}</li>`).join('')}</ol>` : `<p>${q.s[0]}</p>`}</div><div class="acts"><button class="do" data-a="next">${r.i + 1 < r.list.length ? 'Sıradaki soru' : 'Sonucu gör'}</button><button class="txt" data-a="rep">Bu soruda hata var, metni kopyala</button></div>` : ''}`;
    },
    sonuc() {
      const r = run,
        ok = r.res.filter(Boolean).length,
        w = r.list.filter((_, i) => !r.res[i]);
      return `<h1>${r.ad}</h1><p class="score">${ok}/${r.list.length}</p>${w.length ? `<h2>Yanlış yaptıkların</h2><div class="rows">${w.map((q) => `<div class="bir"><span>${q.q}</span><b>${q.a}</b></div>`).join('')}</div>` : '<p>Hepsi doğru.</p>'}<div class="acts alt">${w.length ? '<button class="do" data-a="again">Yanlışları tekrar çöz</button>' : ''}<button class="${w.length ? 'txt' : 'do'}" data-a="new">Yeni sorular</button><a href="#sinav" class="txt">Alıştırmalara dön</a></div>`;
    },
    lab() {
      if (!lab || !LAB.GOREV[lab.g]) labAc(labIlk());
      const b = labBitti(),
        G = LAB.GOREV[lab.g];
      const D = labDurum();
      return `<a class="geri" href="#sinav"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>Alıştırma</a><h1>Sanal switch</h1><div class="tabs gorev">${LAB.GOREV.map((g, i) => `<button data-a="labg" data-v="${i}" aria-pressed="${i === lab.g}" aria-label="Görev ${i + 1}, ${g.ad}${b.includes(i) ? ', tamam' : ''}" class="${b.includes(i) ? 'bitik' : ''}">${i + 1}</button>`).join('')}</div><h2>${G.ad}</h2><p class="anlat">${G.anlat}</p><div class="labi"><div id="ust">${D.ust}</div><div class="term"><pre id="ekran" tabindex="0" aria-live="polite">${esc(lab.ek + LAB.istem(lab.S))}</pre><form id="komut"><input id="kmt" aria-label="Komut" placeholder="Komut yaz" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="do">Gir</button></form><div class="tus"><button data-a="labt" data-k="tab">Tamamla</button><button data-a="labt" data-k="?" aria-label="Seçenekleri göster">?</button><button data-a="labt" data-k="yukari">Önceki</button><button data-a="labt" data-k="show vlan brief">show vlan</button><button data-a="labt" data-k="show interfaces trunk">show trunk</button><button data-a="labt" data-k="show interfaces status">show status</button></div></div><div id="alt">${D.alt}</div></div><button class="txt" data-a="labg" data-v="${lab.g}">Bu görevi baştan başlat</button>`;
    },
    ara() {
      return `<h1>Ara</h1><div class="ask"><label for="ara">Terim veya konu</label><input id="ara" type="search" enterkeyhint="search" autocomplete="off" spellcheck="false" placeholder="Örneğin MTU" value="${esc(aranan)}"></div><div id="bul" aria-live="polite">${bul()}</div>`;
    },
    hesapla() {
      const v = load('agpratik-hesap', '192.168.10.77/27');
      return `<h1>Subnet hesapla</h1><div class="ask"><label for="calc">IP adresi ve maske</label><input id="calc" autocomplete="off" spellcheck="false" value="${esc(v)}"></div><div id="out" aria-live="polite">${calc(v)}</div>`;
    },
    durum() {
      const k = nOku(),
        any = k || prog().some((b) => stat[b.id]) || stat.karisik;
      return `<h1>Durumum</h1>${
        any
          ? `<p class="note" style="margin-top:12px">${TOPLAM()} dersin ${k} tanesini okudun.</p><div class="rows">${prog()
              .map((b) => {
                const p = pct(b.id),
                  n = bOku(b);
                return `<a href="#${b.id}"><b>${b.t}</b><span>${n}/${b.L.length} ders${p == null ? '' : `, soruda %${p}`}</span><div class="fill ${b.renk}"><i style="width:${(100 * n) / b.L.length}%"></i></div></a>`;
              })
              .join(
                '',
              )}</div>${pct('karisik') == null ? '' : `<p>Karışık sınavda son cevaplarının %${pct('karisik')} kadarı doğru.</p>`}<p class="note">Çubuk okuduğun dersleri gösterir. Soru yüzdesi son 30 cevabına göredir. Hepsi yalnızca bu cihazda saklanır.</p><button class="txt" data-a="del">Durumumu sıfırla</button>`
          : '<p style="margin:16px 0">Ders okudukça ve soru çözdükçe burada bölüm bölüm nerede olduğunu görürsün.</p><a class="do" href="${link(...prog()[0].L[0])}">İlk derse başla</a>'
      }${KUR()}<p><a class="txt" href="#hosgeldin">Adını veya seviyeni değiştir</a></p>`;
    },
  };

  function start(id, list) {
    const kac = id === 'karisik' ? 20 : 10,
      b = birimBul(id);
    if (!list && id === 'yanlis')
      list = mix(zamani())
        .slice(0, 20)
        .map((x) => (x.q.yaz ? x.q : { ...x.q, o: mix(x.q.o) }));
    if (!list) {
      list = [];
      const seen = new Set();
      for (let g = 0; list.length < kac && g < 900; g++) {
        const q = URET[id]();
        if (seen.has(q.key)) continue;
        seen.add(q.key);
        list.push(q);
      }
    }
    run = {
      id,
      ad: b ? b.t : id === 'yanlis' ? 'Yanlışların' : id === 'hesap' ? 'Hesap soruları' : 'Karışık sınav',
      list,
      i: 0,
      res: [],
      pick: null,
    };
  }
  function draw(f) {
    const h = location.hash.slice(1) || 'giris',
      m = /^([a-z]+)-(soru|\d)$/.exec(h),
      bi = BOLUM.findIndex((b) => b.id === (m ? m[1] : h)),
      br = birimBul(m ? m[1] : h);
    let v,
      g = false,
      hs = false,
      ak = h;
    if (
      m &&
      m[2] === 'soru' &&
      (br ||
        m[1] === 'karisik' ||
        m[1] === 'hesap' ||
        (m[1] === 'yanlis' && (run?.id === 'yanlis' || yarim()?.id === 'yanlis' || zamani().length)))
    ) {
      if (!run || run.id !== m[1]) {
        const y = yarim();
        if (y?.id === m[1]) run = y;
        else start(m[1]);
      }
      ak = 'sinav';
      sakla();
      v = run.i >= run.list.length ? V.sonuc() : V.soru();
    } else {
      run = null;
      if (br || h === 'diger') ak = 'giris';
      if (m && bi >= 0 && BOLUM[bi].ders[m[2] - 1]) v = V.ders(bi, m[2] - 1);
      else if (br) v = V.birim(br);
      else if (['hesapla', 'durum', 'sinav', 'ara', 'lab', 'diger'].includes(h)) {
        v = V[h]();
        if (h === 'lab') ak = 'sinav';
      } else if (h === 'yanlis-soru') {
        v = V.sinav();
        ak = 'sinav';
      } else if (h === 'hosgeldin' || !girdi) {
        v = V.hos();
        hs = true;
      } else {
        v = V.giris();
        g = true;
        ak = 'giris';
      }
    }
    document.body.classList.toggle('g', g);
    document.body.classList.toggle('i', usta());
    document.body.classList.toggle('h', hs);
    document.body.classList.toggle('s', !!run && run.i < run.list.length);
    W0 = innerWidth;
    app.innerHTML = v;
    document
      .querySelectorAll('nav a[data-n]')
      .forEach((a) =>
        a.dataset.n === ak ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'),
      );
    if (f) $(f)?.focus({ preventScroll: true });
    if ($('#ekran')) $('#ekran').scrollTop = 1e6;
  }
  const fig = (el, sel) => {
    const f = el.closest('figure');
    f.innerHTML = DERSCIZIM[f.dataset.f]();
    if (sel) f.querySelector(sel)?.focus({ preventScroll: true });
  };
  const gir = (y) => {
    girdi = true;
    try {
      sessionStorage.setItem('agpratik-girdi', '1');
    } catch {}
    if (location.hash === y) draw();
    else location.hash = y;
    scrollTo(0, 0);
  };
  /* cevabı kaydeder: v seçilen şıkkın sırası veya yazılan metin */
  function isle(v, ok) {
    run.pick = v;
    const q = run.list[run.i];
    run.res.push(ok);
    if (run.id !== 'yanlis') {
      const s = (stat[run.id] ??= { n: 0, last: [] });
      s.n++;
      s.last = [...s.last, ok ? 1 : 0].slice(-30);
      save('agpratik-durum', stat);
    }
    const y = yanlis[q.q];
    if (!ok) yanlis[q.q] = { q, k: 0, t: Date.now() };
    else if (y && y.t <= Date.now()) {
      if (++y.k >= 3) delete yanlis[q.q];
      else y.t = Date.now() + [1, 3][y.k - 1] * GUN;
    }
    save('agpratik-yanlis', yanlis);
    draw('#why');
    if ($('#why').getBoundingClientRect().bottom > innerHeight)
      $('.opts,.yazdi').scrollIntoView({
        block: 'start',
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
      });
  }

  /* sanal switch oturumu */
  let lab = load('agpratik-lab', null),
    labG = [],
    labK = 0;
  const labSakla = () => save('agpratik-lab', lab);
  function labAc(g) {
    lab = { g, S: LAB.GOREV[g].bas(), ek: 'Başlamak için enable yaz.\nTakılırsan ? yaz.\n' };
    labG = [];
    labSakla();
  }
  function labGecmis(y) {
    if (!labG.length) return;
    labK = Math.max(0, Math.min(labG.length, labK + y));
    $('#kmt').value = labG[labK] || '';
  }
  function labYaz(t, koru) {
    const once = LAB.istem(lab.S),
      c = LAB.calistir(lab.S, t);
    lab.ek = (lab.ek + once + t + '\n' + (c ? c + '\n' : '')).slice(-9000);
    if (t.trim() && !koru) {
      labG.push(t);
      labK = labG.length;
    }
    const G = LAB.GOREV[lab.g];
    if (G.hedef.every((h) => h[1](lab.S))) {
      const b = labBitti();
      if (!b.includes(lab.g)) save('agpratik-labbitti', [...b, lab.g]);
    }
    labSakla();
    $('#ekran').textContent = lab.ek + LAB.istem(lab.S);
    $('#ekran').scrollTop = 1e6;
    const D = labDurum();
    $('#ust').innerHTML = D.ust;
    $('#alt').innerHTML = D.alt;
    if (!koru) $('#kmt').value = '';
    $('#kmt').focus({ preventScroll: true });
  }
  function labDurum() {
    const G = LAB.GOREV[lab.g],
      S = lab.S,
      H = G.hedef.map((h) => !!h[1](S)),
      hepsi = H.every(Boolean);
    const p = LAB.PORT.map((i) => {
      const x = S.p[i],
        kim = i < 5 ? 'PC' + i : i === 8 ? 'SW2' : 'boş';
      return `<li class="${x.shut ? 'kap' : x.mode === 'trunk' ? 'tr' : 'v' + ([1, 10, 20].includes(x.acc) ? x.acc : 'x')}"><small>g0/${i}</small><b>${x.shut ? 'kapalı' : x.mode === 'trunk' ? 'trunk' : x.acc}</b><small>${kim}</small></li>`;
    }).join('');
    return {
      ust: `<ol class="lp" aria-label="Portlar ve VLAN numaraları">${p}</ol>${hepsi ? `<div class="oldu"><b>Görev tamam.</b>${lab.g + 1 < LGN ? `<button class="do" data-a="labg" data-v="${lab.g + 1}">Sıradaki: ${LAB.GOREV[lab.g + 1].ad}</button>` : '<p>Bütün görevleri bitirdin. İstediğine dönüp farklı komutlarla yeniden deneyebilirsin.</p>'}</div>` : ''}`,
      alt: `<ul class="hd">${G.hedef.map((h, k) => `<li class="${H[k] ? 'ok' : ''}"><span>${h[0]}</span>${H[k] ? '<b>Tamam</b>' : `<button class="txt" data-a="labi">İpucu</button><p hidden>${h[2]}</p>`}</li>`).join('')}</ul>`,
    };
  }

  const act = {
    gir(v) {
      const s = siradaki();
      gir(v && s ? link(...s) : '#giris');
    },
    set(v, b) {
      const k = b.dataset.k;
      S[k] = k === 'dev' ? b.dataset.v : v;
      if (k === 'bas') S.alan = 0;
      fig(b, `[data-k="${k}"][data-v="${b.dataset.v}"]`);
    },
    bit(v, b) {
      S.oct ^= v;
      fig(b, `[data-a=bit][data-v="${v}"]`);
    },
    vlc(v, b) {
      S.vl[S.src] = S.vl[S.src] === 10 ? 20 : 10;
      fig(b, '[data-a=vlc]');
    },
    seq(v, b) {
      S.seq[b.dataset.k] = v;
      fig(b, '.do');
    },
    arz(v, b) {
      if (v === 9) S.ariza = S.no = 0;
      else if (v) S.ariza++;
      else S.no = 1;
      fig(b, '.do');
    },
    bitti(v) {
      const i = Math.floor(v / 100),
        j = v % 100,
        b = BOLUM[i];
      oku[b.id] = [...new Set([...okundu(b.id), j])];
      save('agpratik-okunan', oku);
      const n = sonraki(i, j);
      location.hash = n ? link(...n) : `#${birimi(i, j).id}-soru`;
    },
    git(v) {
      $('#b' + v)?.scrollIntoView({ block: 'start' });
    },
    ans(v) {
      if (run.pick != null) return;
      isle(v, run.list[run.i].o[v] === run.list[run.i].a);
    },
    labg(v) {
      labAc(v);
      draw();
      scrollTo(0, 0);
    },
    labt(v, b) {
      const g = $('#kmt');
      if (b.dataset.k === 'tab') g.value = LAB.tamamla(lab.S, g.value);
      else if (b.dataset.k === '?') return labYaz(g.value + '?', true);
      else if (b.dataset.k === 'yukari') labGecmis(-1);
      else g.value = b.dataset.k;
      g.focus();
    },
    labi(v, b) {
      const p = b.nextElementSibling;
      p.hidden = !p.hidden;
      b.textContent = p.hidden ? 'İpucu' : 'Gizle';
    },
    next() {
      run.i++;
      run.pick = null;
      draw('#q');
      scrollTo(0, 0);
    },
    again() {
      start(
        run.id,
        mix(run.list.filter((_, i) => !run.res[i])).map((q) => (q.yaz ? q : { ...q, o: mix(q.o) })),
      );
      draw('#q');
      scrollTo(0, 0);
    },
    new() {
      start(run.id);
      draw('#q');
      scrollTo(0, 0);
    },
    async rep(v, b) {
      const q = run.list[run.i];
      try {
        await navigator.clipboard.writeText(
          `Network Eğitimi, hatalı soru\nSoru: ${q.q}\nUygulamanın cevabı: ${q.a}\nÇözüm: ${q.s.join(' ')}\nHata: `,
        );
        b.textContent = 'Kopyalandı, mesaja yapıştırabilirsin';
      } catch {
        b.textContent = 'Kopyalanamadı, ekran görüntüsü alabilirsin';
      }
    },
    del(v, b) {
      if (b.dataset.s) {
        stat = {};
        oku = {};
        yanlis = {};
        save('agpratik-yanlis', yanlis);
        save('agpratik-sinav', null);
        save('agpratik-labbitti', []);
        save('agpratik-lab', (lab = null));
        save('agpratik-okuma', {});
        save('agpratik-durum', stat);
        save('agpratik-okunan', oku);
        draw();
      } else {
        b.dataset.s = 1;
        b.textContent = 'Emin misin? Silmek için tekrar dokun';
      }
    },
  };
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]');
    if (b) act[b.dataset.a](Number(b.dataset.v), b);
  });
  app.addEventListener('keydown', (e) => {
    if (e.target.id === 'kmt') {
      if (e.key === 'Tab' && e.target.value.trim()) {
        e.preventDefault();
        e.target.value = LAB.tamamla(lab.S, e.target.value);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        labGecmis(e.key === 'ArrowUp' ? -1 : 1);
      }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('g[data-a]')) {
      e.preventDefault();
      act[e.target.dataset.a](Number(e.target.dataset.v), e.target);
    }
  });
  app.addEventListener('input', (e) => {
    const t = e.target;
    if (t.name === 'sev') {
      $('#sevac').textContent = sevAc(t.value);
      return;
    }
    if (t.id === 'ara') {
      aranan = t.value;
      $('#bul').innerHTML = bul();
      return;
    }
    if (t.id === 'calc') {
      save('agpratik-hesap', t.value);
      $('#out').innerHTML = calc(t.value);
      return;
    }
    const k = { rp: 'p', rh: 'bh', rb: 'bp', rs: 'rs', rf: 'rf', rn: 'need', rc: 'ch', gm: 'gm', sn: 'sn' }[t.id];
    if (!k) return;
    S[k] = +t.value;
    const f = t.closest('figure'),
      y = document.createElement('div');
    y.innerHTML = DERSCIZIM[f.dataset.f]();
    /* sürüklenen kaydırıcı yerinde kalır, çevresi yenilenir */
    const A = [...f.children];
    [...y.children].forEach((n, i) => {
      if (A[i].tagName !== 'INPUT') A[i].replaceWith(n);
    });
  });
  app.addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.id === 'komut') return labYaz($('#kmt').value);
    if (e.target.id === 'cevap') {
      const t = $('#cv').value,
        c = hesapBak(run.list[run.i], t);
      if (c.bos) {
        $('#cverr').textContent = c.bos;
        $('#cv').focus();
        return;
      }
      return isle(t.trim(), c.ok);
    }
    profil = { ad: $('#ad').value.trim(), seviye: $('[name=sev]:checked').value };
    save('agpratik-profil', profil);
    gir('#giris');
  });
  /* uzun derste kalınan yer: ders adı → sayfa başından oran */
  const dersMi = () => /^#(?!lab)[a-z]+-\d$/.test(location.hash);
  let yerT = 0;
  addEventListener(
    'scroll',
    () => {
      clearTimeout(yerT);
      if (!dersMi()) return;
      const h = location.hash;
      yerT = setTimeout(() => {
        if (location.hash !== h) return;
        const o = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight),
          y = load('agpratik-okuma', {});
        if (o > 0.04 && o < 0.96) y[h] = +o.toFixed(3);
        else delete y[h];
        save('agpratik-okuma', y);
      }, 250);
    },
    { passive: true },
  );
  const yereGit = () => {
    const o = dersMi() && load('agpratik-okuma', {})[location.hash];
    scrollTo(0, o ? o * (document.documentElement.scrollHeight - innerHeight) : 0);
  };
  addEventListener('hashchange', () => {
    draw();
    yereGit();
  });
  addEventListener('resize', () => {
    if (innerWidth !== W0 && !document.activeElement?.matches('input')) draw();
  });
  draw();
  if (dersMi()) addEventListener('load', yereGit);
  globalThis.__t = { BOLUM, TEMEL, MODUL, URET, DERSCIZIM, S };
}
