/* Derslerdeki çizimler. Her biri HTML döndürür, durum S nesnesinde tutulur. */
const S = {
  oct: 172,
  p: 26,
  bp: 27,
  bh: 77,
  osi: 0,
  vl: [10, 10, 20, 10, 20, 20, 10, 20],
  src: 0,
  seq: {},
  dev: 'switch',
  topo: 0,
  rs: 75,
  rf: 4,
  pin: 1,
  need: 50,
  mac: 0,
  cut: 0,
  rota: 0,
  osp: 0,
  ch: 3,
  acl: 0,
  ariza: 0,
  no: 0,
  nat: 0,
  v6: 0,
  gm: 2000,
  gh: 1,
  sn: 25,
  sb: 0,
  cw: 0,
  bas: 0,
  alan: 0,
  dj: 0,
};
const FW = () => Math.max(270, Math.min(640, document.documentElement.clientWidth - 40));
const svg = (h, b, l) =>
  `<svg class="rule" viewBox="0 0 ${FW()} ${h}" style="max-width:640px" role="img" aria-label="${l}">${b}</svg>`;
const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" ${o}>${t}</text>`;
const tabs = (k, names, v) =>
  `<div class="tabs">${names.map((n, i) => `<button data-a="set" data-k="${k}" data-v="${i}" aria-pressed="${i === v}">${n}</button>`).join('')}</div>`;
const rng = (id, l, min, max, v, step = 1) =>
  `<label for="${id}">${l}</label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}">`;
const fit = (x, t, w = 8) => {
  const h = (t.length * w) / 2 + 2;
  return Math.min(FW() - h, Math.max(h, x));
};

/* Mesaj akışı: kim, kime, ne, açıklama */
const SEQ = {
  web: {
    a: ['Sen', 'Ağ geçidi', 'DNS', 'Site'],
    m: [
      [0, 1, 'Sen kimsin? (ARP)', 'Bilgisayar dışarı çıkacağı kapının MAC adresini yerel ağa sorar.'],
      [1, 0, 'MAC adresim bu', 'Ağ geçidi yanıtlar. Artık çerçeve gönderilebilir.'],
      [0, 2, 'ornek.com nerede?', 'Site adı IP adresine çevrilmelidir. Soru DNS sunucusuna gider, genellikle UDP 53.'],
      [2, 0, '203.0.113.10', 'DNS yanıtı döner ve bir süre önbellekte tutulur.'],
      [0, 3, 'Bağlanalım (TCP 443)', 'Üçlü el sıkışma yapılır: SYN, SYN-ACK, ACK.'],
      [3, 0, 'Sertifikam ve anahtar (TLS)', 'Tarayıcı sertifikayı doğrular, şifreli kanal kurulur.'],
      [0, 3, 'GET /', 'Tarayıcı ana sayfayı ister.'],
      [3, 0, '200 OK ve sayfa', 'Sunucu sayfayı gönderir. Resimler ve kodlar için yeni istekler çıkar.'],
    ],
  },
  hand: {
    a: ['İstemci', 'Sunucu'],
    m: [
      [0, 1, 'SYN, seq=100', 'İstemci bağlanmak istediğini ve başlangıç numarasını söyler.'],
      [1, 0, 'SYN-ACK, seq=300, ack=101', 'Sunucu kabul eder. 101, "100’ü aldım, sıradakini bekliyorum" demektir.'],
      [0, 1, 'ACK, ack=301', 'İstemci onaylar. Bağlantı kuruldu, veri akabilir.'],
      [0, 1, 'Veri, seq=101, 50 bayt', 'İlk veri parçası gider.'],
      [1, 0, 'ACK, ack=151', 'Sunucu 50 baytı aldı, 151’i bekliyor. Bu onay gelmeseydi parça yeniden gönderilirdi.'],
    ],
  },
  arp: {
    a: ['A (.10)', 'Switch', 'B (.20)'],
    m: [
      [0, 1, '192.168.1.20 kimde?', 'A yayın yapar. Hedef MAC FF:FF:FF:FF:FF:FF olduğu için herkes duyar.'],
      [1, 2, 'Yayını iletir', 'Switch yayını geldiği port dışındaki bütün portlara verir.'],
      [
        2,
        1,
        'Bende, MAC adresim BB',
        'Yalnızca adresin sahibi B yanıt verir. Yanıt yayın değildir, doğrudan A’ya gider.',
      ],
      [
        1,
        0,
        'Yalnızca A’ya',
        'Switch, A’nın portunu yayından öğrenmişti. Yanıtı tek porta gönderir. A eşleşmeyi önbelleğe yazar.',
      ],
    ],
  },
  dhcp: {
    a: ['Bilgisayar', 'DHCP sunucusu'],
    m: [
      [
        0,
        1,
        'Discover: adres veren var mı?',
        'Bilgisayarın henüz adresi yoktur. Kaynak 0.0.0.0, hedef 255.255.255.255 ile yayın yapar.',
      ],
      [
        1,
        0,
        'Offer: 192.168.10.25 olur mu?',
        'Sunucu havuzdan boş bir adres önerir. Birden çok sunucu varsa birden çok öneri gelebilir.',
      ],
      [
        0,
        1,
        'Request: evet, onu istiyorum',
        'İstek yine yayındır. Böylece öbür sunucular önerilerinin kabul edilmediğini anlar.',
      ],
      [
        1,
        0,
        'Acknowledge: senindir, 8 saat',
        'Sunucu adresi, maskeyi, ağ geçidini, DNS’i ve kira süresini kesinleştirir.',
      ],
    ],
  },
  dns: {
    a: ['Sen', 'DNS sunucun', 'Kök ve .com', 'ornek.com'],
    m: [
      [0, 1, 'www.ornek.com nerede?', 'Önce kendi önbelleğine bakarsın. Yoksa ayarındaki DNS sunucusuna sorarsın.'],
      [1, 2, 'www.ornek.com nerede?', 'Sunucun da bilmiyorsa kök sunucudan başlar. Kök onu .com sunucularına yollar.'],
      [2, 1, 'Şuna sor: ns1.ornek.com', '.com sunucusu cevabı değil, alan adından sorumlu sunucuyu söyler.'],
      [1, 3, 'www.ornek.com nerede?', 'Son soru yetkili sunucuya sorulur.'],
      [3, 1, '203.0.113.10, TTL 3600', 'Yetkili sunucu kesin cevabı verir.'],
      [1, 0, '203.0.113.10', 'Sunucun cevabı sana iletir ve bir saat boyunca saklar. Sonraki soruyu hemen yanıtlar.'],
    ],
  },
  yolculuk: {
    a: ['PC .10', 'Router 1', 'Router 2', 'Sunucu'],
    m: [
      [0, 1, 'MAC: PC → R1', 'Hedef başka ağda. Çerçeve ağ geçidine gider. IP: 192.168.1.10 → 203.0.113.10, TTL 64.'],
      [
        1,
        2,
        'MAC: R1 → R2',
        'Router 1 çerçeveyi söker, tabloya bakar, yeni çerçeve yazar. IP adresleri aynı, TTL 63. (Araya NAT girseydi kaynak IP de değişirdi.)',
      ],
      [2, 3, 'MAC: R2 → Sunucu', 'Sunucu Router 2’ye doğrudan bağlı. Son çerçevede hedef MAC sunucunundur. TTL 62.'],
      [
        3,
        2,
        'Yanıt aynı işi tersten yapar',
        'Sunucu da kendi ağ geçidine verir. Dönüş rotası yoksa yanıt burada kaybolur.',
      ],
    ],
  },
};
function seq(k) {
  const d = SEQ[k],
    n = S.seq[k] ?? 1,
    W = FW(),
    A = d.a.length,
    x = (i) => (W / A) * (i + 0.5),
    H = 48 + d.m.length * 46;
  let b = d.a
    .map(
      (a, i) =>
        `<path d="M${x(i)} 28V${H - 4}" stroke="var(--line)" stroke-width="2"/>` + T(x(i), 16, a, 'font-weight="700"'),
    )
    .join('');
  d.m.forEach(([f, t, l], i) => {
    const y = 70 + i * 46,
      a = x(f),
      z = x(t),
      s = Math.sign(z - a);
    if (i >= n) {
      b += `<path d="M${a} ${y}H${z}" stroke="var(--line)" stroke-width="2" stroke-dasharray="2 6"/>`;
      return;
    }
    const c = i === n - 1 ? 'var(--b)' : 'var(--mid)';
    b +=
      `<path d="M${a} ${y}H${z - s * 7}" stroke="${c}" stroke-width="${i === n - 1 ? 3 : 2}"/><path d="M${z} ${y}l${-s * 11}-6v12z" fill="${c}"/>` +
      T(
        fit((a + z) / 2, l),
        y - 9,
        l,
        `style="fill:${i === n - 1 ? 'var(--ink)' : 'var(--mid)'}" stroke="var(--bg)" stroke-width="5" paint-order="stroke"`,
      );
  });
  return (
    svg(H, b, d.a.join(', ') + ' arasında mesajlar') +
    `<p class="say2">${n}. ${d.m[n - 1][3]}</p><div class="acts">${n < d.m.length ? `<button class="do" data-a="seq" data-k="${k}" data-v="${n + 1}">Sonraki adım</button>` : `<button class="do" data-a="seq" data-k="${k}" data-v="1">Baştan izle</button>`}${n > 1 && n < d.m.length ? `<button class="txt" data-a="seq" data-k="${k}" data-v="${n - 1}">Geri</button>` : ''}</div>`
  );
}

const DEV = {
  net: ['İnternet', 'Senin yönetmediğin bütün ağlar. Operatörün üzerinden ulaşırsın.'],
  ont: ['ONT', 'Fiberdeki ışığı elektrik sinyaline çevirir. Bakır hatta aynı işi DSL modem yapar. 1. ve 2. katman.'],
  router: [
    'Router',
    'Hedef IP adresine bakar, ağları birbirine bağlar. NAT ve güvenlik duvarı çoğunlukla buradadır. 3. katman.',
  ],
  switch: [
    'Switch',
    'Hedef MAC adresine bakar, aynı ağdaki cihazları birbirine bağlar. 2. katman. Yönlendirme yapan modellerine 3. katman switch denir.',
  ],
  ap: ['Erişim noktası', 'Kablolu ağı havaya taşır. Wi-Fi cihazları switch’e onun üzerinden bağlanır. 2. katman.'],
  pc: ['Bilgisayar', 'Uç cihaz. Verinin çıktığı ve ulaştığı yer. Yedi katmanın hepsi onda çalışır.'],
  tel: ['Telefon', 'Kablosuz uç cihaz. Bağlandığı erişim noktasındaki herkesle havayı paylaşır.'],
};
const DERSCIZIM = {
  cihaz() {
    const W = FW(),
      c = W / 2,
      P = {
        net: [W * 0.14, 34],
        ont: [c, 34],
        router: [W * 0.86, 34],
        switch: [c, 128],
        pc: [W * 0.14, 222],
        ap: [c, 222],
        tel: [W * 0.86, 222],
      },
      w = Math.min(92, W * 0.27),
      ln = (a, b, d = '') => `<path d="M${P[a]}L${P[b]}" stroke="var(--ink)" stroke-width="3" ${d}/>`;
    return (
      svg(
        256,
        ln('net', 'ont') +
          ln('ont', 'router') +
          ln('router', 'switch') +
          ln('switch', 'pc') +
          ln('switch', 'ap') +
          ln('ap', 'tel', 'stroke-dasharray="3 7" stroke-linecap="round"') +
          Object.entries(P)
            .map(([k, [x, y]]) => {
              const s = S.dev === k;
              return `<g data-a="set" data-k="dev" data-v="${k}" role="button" tabindex="0" aria-pressed="${s}"><rect x="${x - w / 2}" y="${y - 24}" width="${w}" height="48" fill="${s ? 'var(--ink)' : 'var(--bg)'}" stroke="var(--ink)" stroke-width="2"/>${T(x, y + 6, k === 'ap' ? 'Wi-Fi AP' : k === 'pc' ? 'Bilgisayar' : DEV[k][0], `font-weight="700" style="fill:${s ? 'var(--bg)' : 'var(--ink)'};font-size:${W < 420 ? 14 : 16}px"`)}</g>`;
            })
            .join(''),
        'Ev ve ofis ağı çizimi',
      ) +
      `<div class="say2"><b>${DEV[S.dev][0]}.</b> ${DEV[S.dev][1]}</div><figcaption>Cihazlara dokun. Kesik çizgi kablosuz bağlantıdır.</figcaption>`
    );
  },
  topo() {
    const N = ['Yıldız', 'Halka', 'Bus', 'Full mesh'],
      D = [
        'Herkes merkezdeki switch’e bağlıdır. Bir kablo koparsa yalnızca o cihaz düşer, switch bozulursa hepsi düşer. Bugünkü yerel ağların neredeyse tamamı böyledir.',
        'Her cihaz iki komşusuna bağlıdır. Bir yer koparsa trafik öbür yönden dolaşır. Operatörlerin şehir içi fiberinde sık kullanılır.',
        'Herkes tek kabloyu paylaşır. Kablo tek yerden koparsa ağ çöker. Eski koaksiyel ağlarda vardı, bugün kurulmaz.',
        'Herkes herkese bağlıdır. En dayanıklısı ve en pahalısıdır: n cihaz için n × (n − 1) / 2 bağlantı gerekir. 5 cihazda 10 bağlantı eder.',
      ];
    const W = FW(),
      c = W / 2,
      k = S.topo,
      p = [0, 1, 2, 3, 4].map((i) =>
        k === 2
          ? [W * (0.1 + 0.2 * i), i % 2 ? 150 : 50]
          : [c + 88 * Math.sin(i * 1.2566), 104 - 84 * Math.cos(i * 1.2566)],
      ),
      L = (a, b) => `<path d="M${a}L${b}" stroke="var(--b)" stroke-width="4"/>`;
    let b = '';
    if (k === 0)
      b =
        p.map((q) => L([c, 104], q)).join('') +
        `<rect x="${c - 30}" y="90" width="60" height="28" fill="var(--ink)"/>` +
        T(c, 110, 'Switch', 'style="fill:var(--bg);font-size:14px"');
    if (k === 1) b = p.map((q, i) => L(q, p[(i + 1) % 5])).join('');
    if (k === 2) b = L([W * 0.03, 100], [W * 0.97, 100]) + p.map((q) => L(q, [q[0], 100])).join('');
    if (k === 3) for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) b += L(p[i], p[j]);
    return (
      tabs('topo', N, k) +
      svg(
        206,
        b +
          p
            .map(
              (q) => `<circle cx="${q[0]}" cy="${q[1]}" r="13" fill="var(--bg)" stroke="var(--ink)" stroke-width="4"/>`,
            )
            .join(''),
        N[k] + ' topoloji',
      ) +
      `<p class="say2">${D[k]}</p>`
    );
  },
  web: () => seq('web'),
  hand: () => seq('hand'),
  arp: () => seq('arp'),
  dhcp: () => seq('dhcp'),
  dns: () => seq('dns'),
  yolculuk: () => seq('yolculuk'),
  hiz() {
    const t = (S.rf * 8000) / S.rs,
      m = Math.floor(t / 60),
      s = Math.round(t % 60);
    return `<div class="addr">${m ? m + ' dk ' : ''}${s} sn</div>${rng('rs', 'Hat hızı: ' + num(S.rs) + ' Mbps', 5, 1000, S.rs, 5)}${rng('rf', 'Dosya boyutu: ' + S.rf + ' GB', 1, 50, S.rf)}<figcaption>${S.rf} GB = ${num(S.rf * 8000)} megabit. ${num(S.rf * 8000)} / ${num(S.rs)} = ${num(Math.round(t))} saniye. Gerçekte başlıklar ve hat koşulları yüzünden biraz daha uzun sürer.</figcaption>`;
  },
  pin() {
    const A = [
        ['by', 'Beyaz-yeşil'],
        ['y', 'Yeşil'],
        ['bt', 'Beyaz-turuncu'],
        ['m', 'Mavi'],
        ['bm', 'Beyaz-mavi'],
        ['t', 'Turuncu'],
        ['bk', 'Beyaz-kahve'],
        ['k', 'Kahve'],
      ],
      B = [A[2], A[5], A[0], A[3], A[4], A[1], A[6], A[7]],
      X = S.pin ? B : A,
      K = { bt: 1, t: 2, by: 3, m: 4, bm: 5, y: 6, bk: 7, k: 8 };
    return (
      tabs('pin', ['T568A', 'T568B'], S.pin) +
      `<div class="rj">${X.map((x, i) => `<span class="k${K[x[0]]}"><b>${i + 1}</b><u></u></span>`).join('')}</div><ol class="pinl">${X.map((x) => `<li>${x[1]}</li>`).join('')}</ol><figcaption>Konnektörün tırnağı arkada, bakır uçlar sana dönükken 1 numara soldadır.</figcaption>`
    );
  },
  fiber() {
    const W = FW(),
      z = (y, h) => {
        let d = `M0 ${y}`,
          u = 1;
        for (let x = W / 7; x < W + W / 7; x += W / 7) {
          d += `L${x - W / 14} ${y + u * h}`;
          u = -u;
        }
        return d + `L${W} ${y}`;
      };
    return (
      svg(
        212,
        T(W / 2, 16, 'Tek modlu, çekirdek 9 mikron', 'font-weight="700"') +
          `<rect y="28" width="${W}" height="56" fill="var(--soft)"/><rect y="52" width="${W}" height="8" fill="var(--gold)" opacity=".5"/><path d="M0 56H${W}" stroke="var(--bad)" stroke-width="3"/>` +
          T(W / 2, 118, 'Çok modlu, çekirdek 50 mikron', 'font-weight="700"') +
          `<rect y="130" width="${W}" height="56" fill="var(--soft)"/><rect y="138" width="${W}" height="40" fill="var(--gold)" opacity=".5"/><path d="M0 158H${W}" stroke="var(--bad)" stroke-width="3"/><path d="${z(158, 18)}" fill="none" stroke="var(--bad)" stroke-width="2"/>` +
          T(W / 2, 206, 'Kılıf (cladding) ikisinde de 125 mikron', 'style="fill:var(--mid)"'),
        'Tek ve çok modlu fiberde ışığın yolu',
      ) +
      '<figcaption>Dar çekirdekte ışık tek yoldan gider. Geniş çekirdekte birçok yoldan gider, uçta farklı zamanlarda varır ve sinyal yayılır. Mesafeyi sınırlayan budur.</figcaption>'
    );
  },
  osi() {
    const L = OSI[S.osi],
      c = ['var(--b)', 'var(--g)', 'var(--n)'],
      lv = L[0],
      h = [lv <= 4 && ['TCP', c[0]], lv <= 3 && ['IP', c[1]], lv <= 2 && ['Ethernet', c[2]]].filter(Boolean).reverse();
    return `<div class="pack" role="img" aria-label="${L[4]}">${h.map(([t, k]) => `<span style="background:${k};color:light-dark(#fff,#111)">${t}</span>`).join('')}<span class="d">Veri</span></div><div class="osi"><ol>${OSI.map((l, i) => `<li><button data-a="set" data-k="osi" data-v="${i}" aria-pressed="${i === S.osi}"><b>${l[0]}</b>${l[1]}</button></li>`).join('')}</ol><div class="say"><h3>${L[0]}. ${L[1]}</h3><p>${L[2]}</p><p class="note">Örnek: ${L[3]}<br>Veri birimi: ${L[4]}</p></div></div><figcaption>Katmanlara yukarıdan aşağıya dokun, paketin nasıl büyüdüğünü izle.</figcaption>`;
  },
  tcpip: () =>
    `<div class="tcpip"><b>OSI</b><b>TCP/IP</b>${['7 Uygulama', '6 Sunum', '5 Oturum', '4 Taşıma', '3 Ağ', '2 Veri bağı', '1 Fiziksel'].map((t, i) => `<span style="grid-area:${i + 2}/1">${t}</span>`).join('')}<em class="t1" style="grid-area:2/2/5/3">Uygulama<small>HTTP, DNS, SSH</small></em><em class="t2" style="grid-area:5/2">Taşıma<small>TCP, UDP</small></em><em class="t3" style="grid-area:6/2">İnternet<small>IP, ICMP</small></em><em class="t4" style="grid-area:7/2/9/3">Ağ erişimi<small>Ethernet, Wi-Fi</small></em></div>`,
  port: () =>
    `<ul class="ports">${PORTS.map((x) => `<li><b>${x[0]}</b><span>${x[1]}</span><i>${x[2]}</i><small>${x[3]}</small></li>`).join('')}</ul>`,
  bit: () =>
    `<div class="addr">${S.oct}</div><div class="bits">${[128, 64, 32, 16, 8, 4, 2, 1].map((b) => `<button data-a="bit" data-v="${b}" aria-pressed="${!!(S.oct & b)}" aria-label="${b} değerindeki bit"><span>${b}</span><u></u><strong>${S.oct & b ? 1 : 0}</strong></button>`).join('')}</div><figcaption>Damarlara dokun. ${S.oct ? `${sum(S.oct)} = ${S.oct}` : 'Hepsi kapalı, toplam 0.'}</figcaption>`,
  nat() {
    const D = [
        ['Bilgisayar', '192.168.1.20:51544', '40001'],
        ['Telefon', '192.168.1.21:51544', '40002'],
        ['Televizyon', '192.168.1.22:60200', '40003'],
      ],
      d = D[S.nat];
    return (
      tabs(
        'nat',
        D.map((x) => x[0]),
        S.nat,
      ) +
      `<div class="flow"><div><span>İçeride</span><b class="net">${d[1]}</b></div><div><span>Router çevirir</span><b class="host">203.0.113.7:${d[2]}</b></div><div><span>Sunucu bunu görür</span><b>203.0.113.7</b></div></div><div class="tw"><table><thead><tr><th>İç adres ve port</th><th>Dış port</th></tr></thead><tbody>${D.map((x, i) => `<tr class="${i === S.nat ? 'on' : ''}"><td>${x[1]}</td><td>${x[2]}</td></tr>`).join('')}</tbody></table></div><figcaption>İlk iki cihaz aynı kaynak portu seçmiş. Router farklı dış port verdiği için yanıtlar karışmaz. Yanıt 40002’ye gelirse telefona gider.</figcaption>`
    );
  },
  v6() {
    const V = [
      ['2001:0db8:0000:0000:0000:00a1:0000:0001', 'Tam yazılış: sekiz grup, her grupta dört basamak.'],
      ['2001:db8:0:0:0:a1:0:1', 'Her grubun başındaki sıfırlar silindi. 0db8 → db8, 00a1 → a1.'],
      [
        '2001:db8::a1:0:1',
        'En uzun sıfır dizisi (üç grup) :: oldu. Sondaki tek 0 grubu yerinde kaldı, çünkü :: yalnızca bir kez kullanılır.',
      ],
    ];
    return (
      tabs('v6', ['Tam', 'Sıfırları sil', 'Kısalt'], S.v6) +
      `<div class="v6">${V[S.v6][0].split(':').join(':<wbr>')}</div><figcaption>${V[S.v6][1]}</figcaption>`
    );
  },
  maske: () =>
    `<div class="addr">/${S.p}</div>${strip(S.p)}${rng('rp', 'Maske uzunluğu', 8, 30, S.p)}${facts([
      ['Maske', ip(mask(S.p))],
      ['Ağ biti', S.p, 'net'],
      ['Cihaz biti', 32 - S.p, 'host'],
      ['Verilebilecek adres', num(hosts(S.p))],
    ])}<figcaption>Mavi kısım ağ, turuncu kısım cihaz bitleridir. Ağ kısmı bir bit uzayınca cihaz sayısı kabaca yarıya iner.</figcaption>`,
  blok() {
    const n = toN([192, 168, 1, S.bh]),
      p = S.bp,
      x = spot(n, p);
    return `<div class="addr">192.168.1.${S.bh}/${p}</div>${rule(n, p)}${rng('rh', 'Son oktet', 0, 255, S.bh)}${rng('rb', 'Maske uzunluğu', 25, 30, p)}${facts(
      [
        ['Ağ adresi', ip(netOf(n, p)), 'net'],
        ['İlk cihaz', ip(netOf(n, p) + 1)],
        ['Son cihaz', ip(bcOf(n, p) - 1)],
        ['Yayın adresi', ip(bcOf(n, p)), 'net'],
      ],
    )}<figcaption>Blok boyu 256 − ${x.m} = ${x.size}. ${S.bh}, ${x.lo} ile ${x.hi} arasındaki blokta.</figcaption>`;
  },
  ayni() {
    const p = S.bp,
      a = toN([192, 168, 1, 20]),
      b = toN([192, 168, 1, S.bh]),
      same = netOf(a, p) === netOf(b, p),
      edge = b === netOf(b, p) || b === bcOf(b, p);
    return `<h3>192.168.1.20 ile <span class="host">192.168.1.${S.bh}</span>, ikisi de /${p}</h3>${rule(a, p, b)}${rng('rh', 'Hedefin son okteti', 0, 255, S.bh)}${rng('rb', 'Maske uzunluğu', 25, 30, p)}${facts(
      [
        ['20’nin ağı', ip(netOf(a, p)), 'net'],
        ['Hedefin ağı', ip(netOf(b, p)), same ? 'net' : 'host'],
      ],
    )}<figcaption>${edge ? `Bu adres bir cihaza verilemez: kendi bloğunun ${b === netOf(b, p) ? 'ağ' : 'yayın'} adresi.` : same ? 'Aynı blokta. Doğrudan haberleşirler.' : 'Farklı blokta. Aynı switch’e takılı olsalar bile araya yönlendirici girmeli.'}</figcaption>`;
  },
  ihtiyac() {
    const n = S.need,
      p = needP(n),
      h = hosts(p);
    return `<div class="addr">/${p}</div><div class="use"><i style="width:${(100 * n) / h}%"></i></div>${rng('rn', 'Gereken adres (ağ geçidi dahil): ' + n, 2, 500, n)}${facts(
      [
        ['Maske', ip(mask(p))],
        ['Verilebilecek', num(h)],
        ['Boş kalan', num(h - n), 'host'],
      ],
    )}<figcaption>${n} + 2 = ${n + 2}. Karşılayan ilk sayı ${num(2 ** (32 - p))}, yani 2 üzeri ${32 - p}. Maske 32 − ${32 - p} = /${p}.</figcaption>`;
  },
  vlsm() {
    const W = FW(),
      k = W / 256,
      P = [
        [0, 64, '/26', 'Personel, 50 cihaz', 'var(--b)'],
        [64, 32, '/27', 'Misafir, 25 cihaz', 'var(--g)'],
        [96, 16, '/28', 'Kamera, 10 cihaz', 'var(--o)'],
        [112, 4, '/30', 'Router bağlantısı, 2 cihaz', 'var(--n)'],
      ];
    return (
      svg(
        66,
        P.map(
          (x) => `<rect x="${x[0] * k}" y="4" width="${Math.max(2, x[1] * k - 1)}" height="40" fill="${x[4]}"/>`,
        ).join('') +
          `<rect x="${116 * k}" y="4" width="${140 * k}" height="40" fill="var(--line)"/>` +
          T(186 * k, 30, 'Boş, ileride kullanılır') +
          '<text x="0" y="62">0</text>' +
          `<text x="${W}" y="62" text-anchor="end">255</text>`,
        '192.168.10.0/24 ağının bölünmesi',
      ) +
      `<div class="tw"><table><thead><tr><th>Kim için</th><th>Ağ</th><th>Yayın</th></tr></thead><tbody>${P.map((x) => `<tr><td><span class="sq" style="background:${x[4]}"></span>${x[3]}</td><td>192.168.10.${x[0]}${x[2]}</td><td>.${x[0] + x[1] - 1}</td></tr>`).join('')}</tbody></table></div><figcaption>192.168.10.0/24 ağı dört farklı ihtiyaca bölündü.</figcaption>`
    );
  },
  mac() {
    const st = [
        [
          'A, B’ye gönderdi',
          'Tablo boştu. Switch A’nın 1. portta olduğunu yazdı. B’yi bilmediği için 2, 3 ve 4’e gönderdi.',
          [1],
          [2, 3, 4],
          1,
        ],
        [
          'B, A’ya yanıt verdi',
          'Switch B’yi 2. porta yazdı. A’nın yerini bildiği için yalnızca 1. porta gönderdi.',
          [1, 2],
          [1],
          2,
        ],
        ['A yine B’ye gönderdi', 'İkisi de tabloda. Çerçeve yalnızca 2. porta gitti, C ve D görmedi.', [1, 2], [2], 1],
        [
          'C yayın yaptı',
          'C de 3. porta yazıldı. Yayın olduğu için geri kalan bütün portlara gitti.',
          [1, 2, 3],
          [1, 2, 4],
          3,
        ],
      ],
      s = st[S.mac],
      W = FW(),
      x = (i) => W * (0.125 + 0.25 * (i - 1));
    return (
      tabs('mac', ['1', '2', '3', '4'], S.mac) +
      svg(
        150,
        `<rect x="4" y="10" width="${W - 8}" height="42" fill="var(--ink)"/>` +
          [1, 2, 3, 4]
            .map((i) => {
              const src = s[4] === i,
                hit = s[3].includes(i),
                c = src ? 'var(--b)' : hit ? 'var(--o)' : 'var(--line)';
              return (
                `<path d="M${x(i)} 52V104" stroke="${c}" stroke-width="${src || hit ? 8 : 4}"/>` +
                T(x(i), 38, 'Port ' + i, 'style="fill:var(--bg)"') +
                `<rect x="${x(i) - 24}" y="104" width="48" height="34" fill="var(--bg)" stroke="${src || hit ? c : 'var(--ink)'}" stroke-width="3"/>` +
                T(x(i), 127, 'ABCD'[i - 1], 'font-weight="700"')
              );
            })
            .join(''),
        s[0],
      ) +
      `<p class="say2"><b>${s[0]}.</b> ${s[1]}</p><div class="tw"><table><thead><tr><th>MAC adresi</th><th>Port</th></tr></thead><tbody>${s[2].map((i) => `<tr><td>${'ABCD'[i - 1]}</td><td>${i}</td></tr>`).join('')}</tbody></table></div><figcaption>Mavi gönderen, turuncu çerçevenin ulaştığı portlar.</figcaption>`
    );
  },
  vlan() {
    const v = S.vl[S.src],
      hit = S.vl.map((x, i) => (i !== S.src && x === v ? i + 1 : 0)).filter(Boolean);
    return `<div class="sw">${S.vl.map((x, i) => `<button class="v${x} ${i === S.src ? 'src' : x === v ? 'hit' : ''}" data-a="set" data-k="src" data-v="${i}" aria-label="Port ${i + 1}, VLAN ${x}"><b>${i + 1}</b>${x}</button>`).join('')}</div><p class="say2">${S.src + 1}. porttaki cihaz (VLAN ${v}) yayın yapıyor. ${hit.length ? `Duyan portlar: ${hit.join(', ')}.` : 'Aynı VLAN’da başka port yok, kimse duymuyor.'}</p><button class="do" data-a="vlc">${S.src + 1}. portu VLAN ${v === 10 ? 20 : 10} yap</button><figcaption>Başka bir porta dokununca yayını o yapar.</figcaption>`;
  },
  trunk() {
    const W = FW(),
      b = (x, t) =>
        `<rect x="${x}" y="30" width="${W * 0.26}" height="96" fill="var(--ink)"/>` +
        T(x + W * 0.13, 84, t, 'font-weight="700" style="fill:var(--bg)"'),
      L = [
        ['VLAN 10', 'var(--o)', 48],
        ['VLAN 20', 'var(--b)', 78],
        ['VLAN 99', 'var(--g)', 108],
      ];
    return (
      svg(
        140,
        L.map(
          (l) =>
            `<path d="M${W * 0.26} ${l[2]}H${W * 0.74}" stroke="${l[1]}" stroke-width="12"/>` +
            T(W / 2, l[2] + 5, l[0], 'font-weight="700" stroke="var(--bg)" stroke-width="7" paint-order="stroke"'),
        ).join('') +
          b(0, 'Switch 1') +
          b(W * 0.74, 'Switch 2') +
          T(W / 2, 20, 'Tek kablo: trunk'),
        'İki switch arasında trunk',
      ) +
      '<figcaption>Kablo tektir. Çerçeveler etiketleriyle ayrılır, karşı switch her birini doğru VLAN’a bırakır.</figcaption>'
    );
  },
  stp() {
    const W = FW(),
      c = W / 2,
      P = { a: [c, 34], b: [W * 0.17, 150], d: [W * 0.83, 150] },
      cut = S.cut,
      ln = (x, y, s) =>
        `<path d="M${x}L${y}" stroke="${s === 'x' ? 'var(--bad)' : s === 'w' ? 'var(--mid)' : 'var(--g)'}" stroke-width="${s === 'on' ? 8 : 4}" ${s === 'on' ? '' : 'stroke-dasharray="4 8"'}/>`,
      bx = (p, t) =>
        `<rect x="${p[0] - 46}" y="${p[1] - 22}" width="92" height="44" fill="var(--ink)"/>` +
        T(p[0], p[1] + 6, t, 'font-weight="700" style="fill:var(--bg)"');
    return (
      svg(
        196,
        ln(P.a, P.b, cut ? 'x' : 'on') +
          ln(P.a, P.d, 'on') +
          ln(P.b, P.d, cut ? 'on' : 'w') +
          bx(P.a, 'SW1 (kök)') +
          bx(P.b, 'SW2') +
          bx(P.d, 'SW3') +
          T(c, 140, cut ? 'Devreye girdi' : 'Bekletiliyor') +
          (cut ? T(W * 0.2, 84, 'Koptu', 'style="fill:var(--bad)"') : ''),
        'Üç switch ve yedek bağlantı',
      ) +
      `<button class="do" data-a="set" data-k="cut" data-v="${cut ? 0 : 1}">${cut ? 'Kabloyu geri tak' : 'SW1–SW2 kablosunu kopar'}</button><figcaption>${cut ? 'SW2 artık SW3 üzerinden köke ulaşıyor. Kimse elle müdahale etmedi.' : 'Üç kablo da takılı ama SW2–SW3 arası bekletiliyor. Böylece döngü oluşmuyor.'}</figcaption>`
    );
  },
  rota() {
    const R0 = [
        ['O', '192.168.0.0/16', '10.0.0.2'],
        ['S', '192.168.10.0/24', '10.0.0.6'],
        ['O', '192.168.10.64/26', '10.0.0.10'],
        ['C', '10.0.0.0/30', 'g0/1'],
        ['S', '0.0.0.0/0', '203.0.113.1'],
      ],
      Q = ['192.168.10.70', '192.168.10.200', '192.168.55.4', '8.8.8.8'],
      n = parse(Q[S.rota] + '/32').n,
      m = R0.map((r) => {
        const x = parse(r[1]);
        return netOf(n, x.p) === x.n ? x.p : -1;
      }),
      w = m.indexOf(Math.max(...m)),
      u = m.filter((x) => x >= 0).length;
    return (
      tabs('rota', Q, S.rota) +
      `<div class="tw"><table><thead><tr><th></th><th>Hedef ağ</th><th>Sonraki adım</th></tr></thead><tbody>${R0.map((r, i) => `<tr class="${i === w ? 'on' : m[i] < 0 ? 'dim' : ''}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div><figcaption>${Q[S.rota]} için ${u} satır uyuyor${u > 1 ? ', en uzun maske' : ''}: ${R0[w][1]}. Paket ${R0[w][2]} adresine gider. Uymayan satırlar soluk.</figcaption>`
    );
  },
  ospf() {
    const W = FW(),
      P = [
        [W * 0.12, 100],
        [W * 0.5, 30],
        [W * 0.5, 170],
        [W * 0.88, 100],
      ],
      E = [
        [0, 1, 10],
        [1, 3, 10],
        [0, 2, 1],
        [2, 3, 1],
        [0, 3, 100],
      ],
      off = S.osp > 0 ? [2] : [];
    if (S.osp > 1) off.push(0);
    const paths = [[2, 3], [0, 1], [4]].filter((p) => !p.some((e) => off.includes(e))),
      co = (p) => p.reduce((a, e) => a + E[e][2], 0),
      best = paths.sort((a, b) => co(a) - co(b))[0];
    return (
      svg(
        204,
        E.map(([a, b, c], i) => {
          const o = off.includes(i),
            h = best.includes(i),
            mx = i === 4 ? W / 2 : (P[a][0] + P[b][0]) / 2,
            my = (P[a][1] + P[b][1]) / 2;
          return (
            `<path d="M${P[a]}L${P[b]}" stroke="${o ? 'var(--bad)' : h ? 'var(--g)' : 'var(--line)'}" stroke-width="${h ? 9 : 5}" ${o ? 'stroke-dasharray="4 8"' : ''}/>` +
            T(mx, my + 5, o ? 'koptu' : c, 'font-weight="700" stroke="var(--bg)" stroke-width="8" paint-order="stroke"')
          );
        }).join('') +
          P.map(
            (p, i) =>
              `<circle cx="${p[0]}" cy="${p[1]}" r="24" fill="var(--ink)"/>` +
              T(p[0], p[1] + 6, 'R' + (i + 1), 'font-weight="700" style="fill:var(--bg)"'),
          ).join(''),
        'Dört router ve maliyetler',
      ) +
      `<div class="acts"><button class="do" data-a="set" data-k="osp" data-v="${(S.osp + 1) % 3}">${['R1–R3 hattını kopar', 'R1–R2 hattını da kopar', 'Hatları onar'][S.osp]}</button></div><figcaption>R1’den R4’e en düşük toplam maliyet ${co(best)}. ${['Doğrudan hat var ama yavaş (100). OSPF iki adımlı hızlı yolu seçti.', 'Yol kendiliğinden R2’ye kaydı.', 'Geriye yalnızca yavaş doğrudan hat kaldı, artık o kullanılıyor.'][S.osp]}</figcaption>`
    );
  },
  wifi() {
    const W = FW(),
      x = (c) => W * (0.1 + (0.8 * (c - 1)) / 12),
      r = ((W * 0.8) / 12) * 2,
      arc = (c, f) =>
        `<path d="M${x(c) - r} 110C${x(c) - r} 10 ${x(c) + r} 10 ${x(c) + r} 110z" fill="${f}" opacity=".55"/>`,
      d = Math.abs(S.ch - 6);
    return (
      svg(
        138,
        arc(6, 'var(--b)') +
          arc(S.ch, 'var(--o)') +
          `<path d="M0 110H${W}" stroke="var(--ink)" stroke-width="2"/>` +
          Array.from({ length: 13 }, (_, i) =>
            T(x(i + 1), 130, i + 1, [1, 6, 11].includes(i + 1) ? 'font-weight="700"' : ''),
          ).join(''),
        '2,4 GHz kanalları',
      ) +
      rng('rc', 'Senin kanalın: ' + S.ch, 1, 13, S.ch) +
      `<figcaption>${d === 0 ? 'Komşuyla aynı kanaldasın. İki ağ birbirini duyar ve sırayla konuşur, hız paylaşılır.' : d < 5 ? 'Kanallar üst üste biniyor. En kötü durum budur: ağlar birbirini anlamaz, gürültü sanır.' : 'Üst üste binmiyor. Komşu mavi, sen turuncusun.'} 2,4 GHz’de 1, 6 ve 11 birbirine karışmaz.</figcaption>`
    );
  },
  acl() {
    const Q = [
        ['DNS sorgusu', 'udp', '192.168.99.5', 53],
        ['Dosya sunucusu', 'tcp', '192.168.10.5', 445],
        ['Web sitesi', 'tcp', '203.0.113.10', 443],
        ['Yönetim SSH', 'tcp', '192.168.99.5', 22],
      ],
      R1 = ['permit udp any host 192.168.99.5 eq 53', 'deny ip any 192.168.0.0 0.0.255.255', 'permit ip any any'],
      q = Q[S.acl],
      w = q[1] === 'udp' && q[3] === 53 ? 0 : q[2].startsWith('192.168.') ? 1 : 2;
    return (
      tabs(
        'acl',
        Q.map((x) => x[0]),
        S.acl,
      ) +
      `<p class="say2">Misafir ağından ${q[2]} adresine ${q[1].toUpperCase()} ${q[3]}</p><ol class="acl">${R1.map((r, i) => `<li class="${i === w ? (i === 1 ? 'x' : 'y') : i > w ? 'dim' : ''}">${r}</li>`).join('')}</ol><figcaption>${w + 1}. satır uydu, paket ${w === 1 ? 'engellendi' : 'geçti'}. ${w < 2 ? 'Altındaki satırlara bakılmadı.' : 'Üstteki satırlar uymadığı için sıra buraya geldi.'}</figcaption>`
    );
  },
  ariza() {
    const Q = [
        [
          'Port ışığı yanıyor mu?',
          'Kabloyu değiştir, başka porta tak. Portun kapalı (shutdown) olup olmadığına bak. 1. katman.',
        ],
        [
          'Cihazın geçerli bir IP adresi var mı? (169.254 ile başlamıyor)',
          'DHCP’ye ulaşamıyor. Portun VLAN’ına, DHCP sunucusuna ve havuzun dolup dolmadığına bak.',
        ],
        [
          'Ağ geçidine ping gidiyor mu?',
          'Maskeyi, ağ geçidi adresini ve VLAN’ı kontrol et. arp -a çıktısında ağ geçidinin MAC adresi görünüyor mu? 2. ve 3. katman.',
        ],
        [
          '8.8.8.8’e ping gidiyor mu?',
          'Yerel ağ sağlam, çıkış sorunlu. Router’da varsayılan rotaya, NAT’a ve operatör hattına bak. traceroute nerede duruyor?',
        ],
        [
          'nslookup ornek.com yanıt veriyor mu?',
          'DNS sorunu. Ayarlı DNS sunucusunu kontrol et, nslookup ornek.com 1.1.1.1 ile karşılaştır.',
        ],
        [
          'İlgili port açık mı? (örneğin 443)',
          'Aradaki güvenlik duvarına ve sunucuda hizmetin çalışıp çalışmadığına bak. 4. katman.',
        ],
      ],
      i = S.ariza,
      end = i >= Q.length;
    return `<h3>${S.no ? 'Buraya bak' : end ? 'Ağ sağlam görünüyor' : Q[i][0]}</h3><p class="say2">${S.no ? Q[i][1] : end ? 'Sorun büyük ihtimalle uygulamada, tarayıcıda veya karşı sunucuda. Başka bir cihazdan dene, uygulamanın kayıtlarını oku.' : `${i + 1}. soru, aşağıdan yukarıya gidiyoruz.`}</p><div class="acts">${S.no || end ? '<button class="do" data-a="arz" data-v="9">Baştan başla</button>' : '<button class="do" data-a="arz" data-v="1">Evet</button><button class="do" data-a="arz" data-v="0">Hayır</button>'}</div>`;
  },
};
const needP = (n) => {
  let b = 2;
  while (2 ** b - 2 < n) b++;
  return 32 - b;
};

/* Üniversite düzeyi çizimler */
const ond = (x, n = 2) => x.toLocaleString('tr-TR', { maximumFractionDigits: n });
const BASLIK = [
  [
    'IPv4',
    [
      ['Sürüm', 4, 'Her zaman 4.'],
      ['IHL', 4, 'Başlık boyu, 4 baytlık birimle. 5 ise 20 bayt.'],
      ['DSCP', 6, 'QoS sınıfı. Ses için 46.'],
      ['ECN', 2, 'Paketi düşürmeden tıkanıklık bildirme.'],
      ['Toplam boy', 16, 'Başlık ve veri, bayt olarak. En fazla 65.535.'],
      ['Kimlik', 16, 'Aynı paketin parçalarında aynıdır.'],
      ['Flag', 3, 'Bayraklar. DF parçalama, MF arkası var demektir.'],
      ['Parça ofseti', 13, 'Parçanın yeri, 8 baytlık birimle.'],
      ['TTL', 8, 'Her router’da 1 azalır. 0 olunca paket atılır.'],
      ['Protokol', 8, '1 ICMP, 6 TCP, 17 UDP, 89 OSPF.'],
      ['Başlık checksum', 16, 'Yalnızca başlığı korur. TTL değiştiği için her router yeniden hesaplar.'],
      ['Kaynak IP adresi', 32, 'Gönderen. NAT yoksa yol boyunca değişmez.'],
      ['Hedef IP adresi', 32, 'Router’ların baktığı alan.'],
    ],
  ],
  [
    'TCP',
    [
      ['Kaynak port', 16, 'Genellikle 49152 ve üstünden rastgele seçilir.'],
      ['Hedef port', 16, 'Hizmeti gösterir. HTTPS için 443.'],
      ['Sıra numarası (seq)', 32, 'Bu segmentteki ilk baytın sıra numarası.'],
      ['Onay numarası (ack)', 32, 'Beklenen sıradaki bayt. Öncekilerin hepsi alındı demektir.'],
      ['Boy', 4, 'Başlık boyu, 4 baytlık birimle. 5 ile 15 arası.'],
      ['Ayrılmış', 4, 'Kullanılmaz, 0’dır.'],
      ['Bayraklar', 8, 'CWR, ECE, URG, ACK, PSH, RST, SYN, FIN.'],
      ['Pencere', 16, 'Alıcının boş tamponu. Ölçekleme seçeneğiyle çarpılır.'],
      ['Checksum', 16, 'Başlığı, veriyi ve IP adreslerini kapsar.'],
      ['Acil göstergesi', 16, 'URG kuruluysa anlamlıdır, bugün pek kullanılmaz.'],
    ],
  ],
  [
    'UDP',
    [
      ['Kaynak port', 16, 'Yanıt beklenmiyorsa 0 olabilir.'],
      ['Hedef port', 16, 'DNS için 53, NTP için 123.'],
      ['Boy', 16, 'Başlık ve veri. En az 8.'],
      ['Checksum', 16, 'IPv4’te isteğe bağlı, IPv6’da zorunlu.'],
    ],
  ],
  [
    'IPv6',
    [
      ['Sürüm', 4, 'Her zaman 6.'],
      ['Trafik sınıfı', 8, 'DSCP ve ECN’nin karşılığı.'],
      ['Akış etiketi', 20, 'Aynı akışın paketlerini işaretler, yük dağıtımında işe yarar.'],
      ['Yük boyu', 16, 'Sabit 40 baytlık başlıktan sonrası.'],
      ['Sonraki başlık', 8, 'IPv4’teki protokol alanı gibi. Uzantı başlığını da gösterebilir.'],
      ['Atlama sınırı', 8, 'TTL’in yeni adı.'],
      ['Kaynak adres', 128, '128 bit, dört satır kaplar.'],
      ['Hedef adres', 128, '128 bit, dört satır kaplar.'],
    ],
  ],
  [
    'Ethernet',
    [
      ['Hedef MAC', 48, 'Çerçevenin en başında durur, switch hemen okuyabilsin diye.'],
      ['Kaynak MAC', 48, 'Switch tablosunu bu alandan öğrenir.'],
      ['EtherType', 16, '0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP.'],
      ['Veri', 16, '46–1500 bayt. Çizimde kısaltıldı.'],
      ['FCS (CRC-32)', 32, 'Çerçevenin sonundadır. Tutmazsa çerçeve sessizce atılır.'],
    ],
  ],
];
const DU = ['A', 'B', 'C', 'D', 'E', 'F'],
  DE = [
    [0, 1, 4],
    [0, 2, 2],
    [1, 2, 1],
    [1, 3, 5],
    [2, 3, 8],
    [2, 4, 10],
    [3, 4, 2],
    [3, 5, 6],
    [4, 5, 3],
  ];
/* her adım: kesinleşenler, uzaklıklar, önceki düğüm, o adımda seçilen */
const DJ = (() => {
  let d = [0, ...Array(5).fill(Infinity)],
    o = Array(6).fill(-1),
    K = [];
  const A = [{ K: [], d: [...d], o: [...o], u: -1, g: [] }];
  while (K.length < 6) {
    let u = -1;
    d.forEach((x, i) => {
      if (!K.includes(i) && (u < 0 || x < d[u])) u = i;
    });
    K = [...K, u];
    const g = [];
    for (const [a, b, w] of DE) {
      const v = a === u ? b : b === u ? a : -1;
      if (v >= 0 && !K.includes(v) && d[u] + w < d[v]) {
        d[v] = d[u] + w;
        o[v] = u;
        g.push(v);
      }
    }
    A.push({ K: [...K], d: [...d], o: [...o], u, g });
  }
  return A;
})();
Object.assign(DERSCIZIM, {
  gecikme() {
    const R = [10, 100, 1000, 10000][S.gh],
      il = (12000 / (R * 1e6)) * 1e3,
      ya = (S.gm / 200000) * 1e3,
      t = il + ya,
      y = Math.min(100, (100 * ya) / t);
    return (
      tabs('gh', ['10 Mbps', '100 Mbps', '1 Gbps', '10 Gbps'], S.gh) +
      `<div class="addr">${ond(t, t < 1 ? 3 : 2)} ms</div><div class="iki" role="img" aria-label="Yayılma %${Math.round(y)}, iletim %${Math.round(100 - y)}"><i style="width:${y}%"></i></div>${rng('gm', 'Mesafe: ' + num(S.gm) + ' km', 10, 10000, S.gm, 10)}${facts(
        [
          ['Yayılma', ond(ya, 2) + ' ms', 'net'],
          ['İletim (1500 bayt)', ond(il, 4) + ' ms', 'host'],
        ],
      )}<figcaption>Tek yön, tek hat. ${y > 90 ? 'Neredeyse bütün süre yolda geçiyor. Hattı hızlandırmak işe yaramaz.' : y < 50 ? 'Süreyi hattın hızı belirliyor. Hattı hızlandırmak işe yarar.' : 'İki etki de önemli.'}</figcaption>`
    );
  },
  shannon() {
    const B = [20, 40, 80, 160][S.sb],
      C = (d) => B * Math.log2(1 + 10 ** (d / 10)),
      W = FW(),
      H = 170,
      m = 160 * Math.log2(1 + 1e4),
      x = (d) => 34 + ((W - 44) * d) / 40,
      y = (c) => H - 26 - ((H - 42) * c) / m;
    const eg = (b) => {
      let p = '';
      for (let d = 0; d <= 40; d++) p += (d ? 'L' : 'M') + x(d).toFixed(1) + ' ' + y((C(d) * b) / B).toFixed(1);
      return p;
    };
    return (
      tabs('sb', ['20 MHz', '40 MHz', '80 MHz', '160 MHz'], S.sb) +
      `<div class="addr">${num(Math.round(C(S.sn)))} Mbps</div>${svg(
        H,
        `<path d="M34 10V${H - 26}H${W - 6}" fill="none" stroke="var(--mid)" stroke-width="2"/>${[20, 40, 80, 160]
          .filter((b) => b !== B)
          .map((b) => `<path d="${eg(b)}" fill="none" stroke="var(--line)" stroke-width="3"/>`)
          .join(
            '',
          )}<path d="${eg(B)}" fill="none" stroke="var(--b)" stroke-width="5"/><path d="M${x(S.sn)} ${H - 26}V${y(C(S.sn))}" stroke="var(--o)" stroke-width="2" stroke-dasharray="3 5"/><circle cx="${x(S.sn)}" cy="${y(C(S.sn))}" r="8" fill="var(--o)"/>` +
          [0, 10, 20, 30].map((d) => T(x(d), H - 8, d)).join('') +
          `<text x="${W - 4}" y="${H - 8}" text-anchor="end">40 dB</text>`,
        'Kapasitenin SNR ile artışı',
      )}${rng('sn', 'SNR: ' + S.sn + ' dB', 0, 40, S.sn)}<figcaption>Gri çizgiler diğer kanal genişlikleri. Tek uzaysal akışın kuramsal sınırı. Kanalı iki katına çıkarmak kapasiteyi ikiye katlar, SNR’ı 3 dB artırmak yalnızca Hz başına yaklaşık 1 bit ekler.</figcaption>`
    );
  },
  cwnd() {
    const W = FW(),
      H = 190,
      n = 20,
      to = S.cw === 1;
    let w = 1,
      s = 16,
      P = [1];
    for (let t = 1; t <= n; t++) {
      if (t === 9 && S.cw < 2) {
        s = Math.max(2, Math.floor(w / 2));
        w = to ? 1 : s;
      } else w = w < s ? Math.min(w * 2, s) : w + 1;
      P.push(w);
    }
    const x = (t) => 30 + ((W - 40) * t) / n,
      y = (v) => H - 28 - ((H - 46) * v) / 34;
    return (
      tabs('cw', ['3 tekrar ACK', 'Zaman aşımı', 'Kayıp yok'], S.cw) +
      svg(
        H,
        `<path d="M30 8V${H - 28}H${W - 6}" fill="none" stroke="var(--mid)" stroke-width="2"/><path d="M30 ${y(16)}H${x(S.cw < 2 ? 9 : n)}" stroke="var(--g)" stroke-width="2" stroke-dasharray="4 6"/>` +
          (S.cw < 2
            ? `<path d="M${x(9)} ${y(s)}H${x(n)}" stroke="var(--g)" stroke-width="2" stroke-dasharray="4 6"/>`
            : '') +
          `<path d="${P.map((v, t) => (t ? 'L' : 'M') + x(t).toFixed(1) + ' ' + y(v).toFixed(1)).join('')}" fill="none" stroke="var(--b)" stroke-width="4"/>` +
          P.map(
            (v, t) =>
              `<circle cx="${x(t)}" cy="${y(v)}" r="4" fill="${t === 9 && S.cw < 2 ? 'var(--bad)' : 'var(--b)'}"/>`,
          ).join('') +
          [0, 10, 20].map((v) => `<text x="24" y="${y(v) + 5}" text-anchor="end">${v}</text>`).join('') +
          [5, 10, 15].map((t) => T(x(t), H - 8, t)).join('') +
          `<text x="${W - 4}" y="${H - 8}" text-anchor="end">RTT</text>`,
        'Tıkanıklık penceresinin zamanla değişimi',
      ) +
      `<p class="say2">${['9. turda kayıp görüldü. Pencere 20’den 10’a indi ve 1’er 1’er büyümeye devam ediyor. Testere dişi görüntüsü böyle oluşur.', '9. turda zaman aşımı oldu. Pencere 1’e indi, 10’a kadar yeniden yavaş başlangıç yapıyor, sonra 1’er artıyor.', 'Kayıp olmadan pencere 1’er artmayı sürdürür, ta ki alıcının penceresine veya kuyruğun sınırına dayanana kadar.'][S.cw]}</p><figcaption>Dikey eksen cwnd, MSS olarak. Yeşil kesik çizgi eşik değeri (ssthresh).</figcaption>`
    );
  },
  baslik() {
    const [n, F] = BASLIK[S.bas],
      f = F[S.alan] || F[0];
    return (
      tabs(
        'bas',
        BASLIK.map((x) => x[0]),
        S.bas,
      ) +
      `<div class="hdr">${F.map((a, i) => `<button data-a="set" data-k="alan" data-v="${i}" aria-pressed="${a === f}" aria-label="${a[0]}, ${a[1]} bit" style="grid-column:span ${Math.min(32, a[1])};${a[1] > 32 ? `min-height:${a[1] === 128 ? 92 : 58}px` : ''}" class="${a[1] <= 4 ? 'dar' : ''}">${a[0]}</button>`).join('')}</div><div class="say2"><b>${f[0]}, ${f[1] === 16 && f[0] === 'Veri' ? 'değişken' : f[1] + ' bit'}.</b> ${f[2]}</div><div class="acts"><button class="txt" data-a="set" data-k="alan" data-v="${(S.alan + F.length - 1) % F.length}">Önceki alan</button><button class="txt" data-a="set" data-k="alan" data-v="${(S.alan + 1) % F.length}">Sonraki alan</button></div><figcaption>${n === 'Ethernet' ? 'Alanlar sırayla yazıldı, genişlikler ölçekli değildir.' : 'Her satır 32 bit, yani 4 bayttır.'}</figcaption>`
    );
  },
  dijkstra() {
    const q = DJ[S.dj],
      W = FW(),
      P = [
        [0.09, 104],
        [0.36, 36],
        [0.36, 172],
        [0.64, 36],
        [0.64, 172],
        [0.91, 104],
      ].map((p) => [W * p[0], p[1]]),
      L = [
        [0, 1],
        [0, 2],
        [1, 2],
        [1, 3],
        [2, 3],
        [2, 4],
        [3, 4],
        [3, 5],
        [4, 5],
      ];
    return (
      svg(
        208,
        DE.map(([a, b, w], i) => {
          const t = q.o[a] === b || q.o[b] === a,
            k = i === 4 ? 0.3 : 0.5,
            mx = P[a][0] + (P[b][0] - P[a][0]) * k,
            my = P[a][1] + (P[b][1] - P[a][1]) * k;
          return (
            `<path d="M${P[a]}L${P[b]}" stroke="${t ? 'var(--g)' : 'var(--line)'}" stroke-width="${t ? 8 : 5}"/>` +
            T(mx, my + 5, w, 'font-weight="700" stroke="var(--bg)" stroke-width="7" paint-order="stroke"')
          );
        }).join('') +
          P.map((p, i) => {
            const k = q.K.includes(i),
              u = q.u === i;
            return (
              `<circle cx="${p[0]}" cy="${p[1]}" r="21" fill="${u ? 'var(--b)' : k ? 'var(--ink)' : 'var(--bg)'}" stroke="var(--ink)" stroke-width="3"/>` +
              T(p[0], p[1] + 6, DU[i], `font-weight="700" style="fill:${u || k ? 'var(--bg)' : 'var(--ink)'}"`)
            );
          }).join(''),
        'Altı düğümlü ağ ve maliyetler',
      ) +
      `<div class="dj" role="img" aria-label="Uzaklıklar">${DU.map((h, i) => `<span class="${q.g.includes(i) ? 'yeni' : ''}"><small>${h}</small><b>${q.d[i] === Infinity ? '∞' : q.d[i]}</b></span>`).join('')}</div><p class="say2">${q.u < 0 ? 'Başlangıç: A’nın uzaklığı 0, diğerleri henüz bilinmiyor.' : `En yakın kesinleşmemiş düğüm ${DU[q.u]} (${q.d[q.u]}). ${q.g.length ? 'Onun üzerinden ' + q.g.map((v) => `${DU[v]} = ${q.d[v]}`).join(', ') + ' oldu.' : S.dj === 6 ? 'Bitti. Yeşil hatlar A’nın en kısa yol ağacıdır.' : 'Hiçbir komşuya daha ucuz yol çıkmadı.'}`}</p><div class="acts"><button class="do" data-a="set" data-k="dj" data-v="${S.dj < 6 ? S.dj + 1 : 0}">${S.dj < 6 ? 'Sonraki adım' : 'Baştan başla'}</button>${S.dj && S.dj < 6 ? `<button class="txt" data-a="set" data-k="dj" data-v="${S.dj - 1}">Geri</button>` : ''}</div><figcaption>Siyah düğümler kesinleşti, mavi olan bu adımda seçildi. Yeşil hatlar şu ana kadarki en iyi yollar.</figcaption>`
    );
  },
});
