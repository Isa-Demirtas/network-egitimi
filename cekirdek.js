/* Hesap, soru üretme ve ortak çizimler */
const $ = (s) => document.querySelector(s),
  app = $('#app');
const R = (n) => Math.floor(Math.random() * n),
  pick = (a) => a[R(a.length)],
  int = (a, b) => a + R(b - a + 1);
const mix = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = R(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const load = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch {
      return d;
    }
  },
  save = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  };
const ip = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.'),
  toN = (o) => ((o[0] << 24) | (o[1] << 16) | (o[2] << 8) | o[3]) >>> 0;
const mask = (p) => (p ? (0xffffffff << (32 - p)) >>> 0 : 0),
  netOf = (n, p) => (n & mask(p)) >>> 0,
  bcOf = (n, p) => (netOf(n, p) | ~mask(p)) >>> 0,
  hosts = (p) => 2 ** (32 - p) - 2;
const bin = (n) => n.toString(2).padStart(8, '0'),
  num = (n) => n.toLocaleString('tr-TR');
const parse = (s) => {
  const m = /^\s*(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*\/\s*(\d{1,2})\s*$/.exec(s);
  if (!m) return null;
  const o = m.slice(1, 5).map(Number),
    p = +m[5];
  return o.some((x) => x > 255) || p > 32 ? null : { n: toN(o), p };
};

const OSI = [
  [
    7,
    'Uygulama',
    'Programların ağa açıldığı yer. Tarayıcı, e-posta ve DNS burada konuşur.',
    'HTTP, DNS, SMTP, FTP, SSH',
    'Veri',
  ],
  [
    6,
    'Sunum',
    'Veriyi ortak bir biçime çevirir: karakter kodlaması, sıkıştırma, şifreleme.',
    'JPEG, ASCII, UTF-8',
    'Veri',
  ],
  [5, 'Oturum', 'İki uç arasındaki görüşmeyi açar, sürdürür ve kapatır.', 'NetBIOS, RPC', 'Veri'],
  [4, 'Taşıma', 'Veriyi parçalara böler. Port numarasıyla doğru programa ulaştırır.', 'TCP, UDP', 'Segment'],
  [
    3,
    'Ağ',
    'IP adresine bakıp paketin hangi yoldan gideceğine karar verir. Cihazı yönlendiricidir.',
    'IP, ICMP, OSPF',
    'Paket',
  ],
  [
    2,
    'Veri bağı',
    'Aynı ağdaki cihazları MAC adresiyle birbirine ulaştırır. Cihazı anahtardır (switch).',
    'Ethernet, 802.1Q',
    'Çerçeve',
  ],
  [
    1,
    'Fiziksel',
    'Bitleri kabloda, fiberde veya havada sinyale çevirir. Hub ve kablo bu katmandadır.',
    'UTP, fiber, RJ45',
    'Bit',
  ],
];
const PORTS = [
  ['20', 'FTP veri', 'TCP', 'Dosya aktarımında verinin kendisi'],
  ['21', 'FTP kontrol', 'TCP', 'Dosya aktarımında komutlar'],
  ['22', 'SSH', 'TCP', 'Şifreli uzak bağlantı'],
  ['23', 'Telnet', 'TCP', 'Şifresiz uzak bağlantı'],
  ['25', 'SMTP', 'TCP', 'Sunucular arası e-posta gönderimi'],
  ['53', 'DNS', 'UDP ve TCP', 'İsimleri IP adresine çevirir'],
  ['67', 'DHCP sunucu', 'UDP', 'IP adresi dağıtır'],
  ['68', 'DHCP istemci', 'UDP', 'IP adresi ister'],
  ['69', 'TFTP', 'UDP', 'Basit dosya aktarımı, cihaz yazılımı yükleme'],
  ['80', 'HTTP', 'TCP', 'Şifresiz web'],
  ['110', 'POP3', 'TCP', 'E-postayı indirir'],
  ['123', 'NTP', 'UDP', 'Saat eşitleme'],
  ['143', 'IMAP', 'TCP', 'E-postayı sunucuda okur'],
  ['161', 'SNMP', 'UDP', 'Cihaz izleme sorguları'],
  ['389', 'LDAP', 'TCP', 'Dizin sorguları'],
  ['443', 'HTTPS', 'TCP', 'Şifreli web'],
  ['445', 'SMB', 'TCP', 'Windows dosya paylaşımı'],
  ['514', 'Syslog', 'UDP', 'Cihaz kayıtlarını toplar'],
  ['3389', 'RDP', 'TCP', 'Windows uzak masaüstü'],
];
const four = (ans, bad) => {
  const s = new Set([ans]);
  for (const b of bad) {
    if (s.size > 3) break;
    if (b != null) s.add(b);
  }
  return mix([...s]);
};
const bank = (k) => () => {
  const x = pick(SORULAR[k]);
  return { key: x[0], q: x[0], a: x[1], o: mix([x[1], ...x[2]]), s: [x[3]] };
};
/* "ilginç oktet": maskenin bittiği yer */
const spot = (n, p) => {
  const i = Math.ceil(p / 8) - 1,
    size = 2 ** ((8 - (p % 8)) % 8),
    v = (n >>> (24 - 8 * i)) & 255;
  return { i, size, v, lo: v - (v % size), hi: v - (v % size) + size - 1, m: 256 - size };
};
const ORD = ['birinci', 'ikinci', 'üçüncü', 'dördüncü'];
const solve = (n, p) => {
  const x = spot(n, p);
  return p % 8
    ? [
        `/${p} maskesi ${ip(mask(p))}. Maske ${ORD[x.i]} oktette bitiyor, değeri ${x.m}.`,
        `Blok boyu 256 − ${x.m} = ${x.size}. ${ORD[x.i][0].toLocaleUpperCase('tr-TR') + ORD[x.i].slice(1)} oktette ağlar ${x.size}’${ek(x.size)} artar.`,
        `${x.v}, ${x.lo} ile ${x.hi} arasındaki bloğa düşer.`,
      ]
    : [`/${p} maskesi ${ip(mask(p))}. İlk ${p / 8} oktet ağ kısmıdır, kalanı cihaz kısmıdır.`];
};
const ek = (n) => ({ 2: 'şer', 4: 'er', 8: 'er', 16: 'şar', 32: 'şer', 64: 'er', 128: 'er' })[n] || 'er';
const rndIP = () => {
  const t = R(3);
  return t == 0
    ? toN([10, R(256), R(256), int(1, 254)])
    : t == 1
      ? toN([172, int(16, 31), R(256), int(1, 254)])
      : toN([192, 168, R(256), int(1, 254)]);
};

function sum(n) {
  return [128, 64, 32, 16, 8, 4, 2, 1].filter((b) => n & b).join(' + ');
}
function maskSay(p) {
  const f = Math.floor(p / 8),
    r = p % 8;
  return r
    ? `${f} oktet tamamen dolu (255). Sonrakinde ${r} bit var: ${sum(256 - 2 ** (8 - r))} = ${256 - 2 ** (8 - r)}. Sonuç /${p} = ${ip(mask(p))}.`
    : `${f} oktet tamamen dolu, kalanı 0. Sonuç /${p} = ${ip(mask(p))}.`;
}

const GEN = {
  bit() {
    const n = int(3, 252),
      up = R(2);
    if (up) {
      return {
        key: 'b' + n,
        q: `${n} sayısı ikilik düzende nasıl yazılır?`,
        a: bin(n),
        o: four(bin(n), mix([n ^ 1, n ^ 2, n ^ 16, n ^ 64, n ^ 128, n ^ 4]).map(bin)),
        s: [`Büyükten küçüğe çıkar: ${sum(n)} = ${n}.`, `Kullandığın basamaklara 1, diğerlerine 0 yaz: ${bin(n)}.`],
      };
    }
    return {
      key: 'B' + n,
      q: `${bin(n)} onluk düzende kaçtır?`,
      a: String(n),
      o: four(String(n), mix([n ^ 1, n ^ 2, n ^ 8, n ^ 32, n ^ 4, n ^ 16]).map(String)),
      s: ['Basamakların değeri soldan sağa 128, 64, 32, 16, 8, 4, 2, 1.', `1 olanları topla: ${sum(n)} = ${n}.`],
    };
  },
  maske() {
    const k = R(3),
      p = k == 2 ? int(20, 30) : int(9, 30);
    if (k == 0)
      return {
        key: 'm' + p,
        q: `/${p} hangi maskedir?`,
        a: ip(mask(p)),
        o: four(
          ip(mask(p)),
          mix([p - 1, p + 1, p - 2, p + 2, p - 3].filter((x) => x > 7 && x < 31)).map((x) => ip(mask(x))),
        ),
        s: [`/${p}, soldan ${p} bitin 1 olması demektir.`, maskSay(p)],
        strip: p,
      };
    if (k == 1)
      return {
        key: 'M' + p,
        q: `${ip(mask(p))} maskesi kaç bitliktir?`,
        a: '/' + p,
        o: four(
          '/' + p,
          mix([p - 1, p + 1, p - 2, p + 2, p - 3])
            .filter((x) => x > 7 && x < 31)
            .map((x) => '/' + x),
        ),
        s: ['Her 255, sekiz tane 1 demektir.', maskSay(p)],
        strip: p,
      };
    return {
      key: 'h' + p,
      q: `/${p} bir ağda en fazla kaç cihaza adres verilebilir?`,
      a: num(hosts(p)),
      o: four(num(hosts(p)), [2 ** (32 - p), hosts(p - 1), hosts(p + 1 > 30 ? 28 : p + 1), 2 ** (31 - p)].map(num)),
      s: [
        `Cihaz için 32 − ${p} = ${32 - p} bit kalır.`,
        `2 üzeri ${32 - p} = ${num(2 ** (32 - p))} adres eder.`,
        `Ağ adresi ve yayın adresi cihaza verilmez: ${num(2 ** (32 - p))} − 2 = ${num(hosts(p))}.`,
      ],
      strip: p,
    };
  },
  blok() {
    const p = R(3) ? int(25, 30) : int(17, 24),
      n = rndIP(),
      a = netOf(n, p),
      b = bcOf(n, p),
      k = R(4),
      s = 2 ** (32 - p),
      h = pick([a, b]),
      A = [a, b, a + 1, b - 1][k];
    const near = [a, b, a + 1, b - 1, a - s, b + s, a + s, b - s, a + 2, b - 2].filter(
      (x) => x !== A && x > 0 && x < 2 ** 32,
    );
    return {
      key: 'n' + k + n + '/' + p,
      q: `${ip(n)}/${p} adresinin bulunduğu ağda ${['ağ adresi', 'yayın adresi', 'ilk cihaz adresi', 'son cihaz adresi'][k]} hangisidir?`,
      a: ip(A),
      o: four(ip(A), mix(near.slice(0, 6)).map(ip)),
      s: [
        ...solve(n, p),
        [
          `Bloğun ilk adresi ağ adresidir: ${ip(a)}.`,
          `Bloğun son adresi yayın adresidir: ${ip(b)}.`,
          `Ağ adresi ${ip(a)}. Bir sonrası ilk cihazdır: ${ip(a + 1)}.`,
          `Yayın adresi ${ip(b)}. Bir öncesi son cihazdır: ${ip(b - 1)}.`,
        ][k],
      ],
      rule: [n, p],
    };
  },
  ayni() {
    const p = int(25, 29),
      n = rndIP(),
      s = 2 ** (32 - p),
      a = netOf(n, p),
      x = int(a + 1, a + s - 2) >>> 0,
      same = R(2);
    let y;
    do {
      y = same ? int(a + 1, a + s - 2) : netOf(n, 24) + int(1, 254);
    } while (y === x || (!same && (netOf(y, p) === a || y === netOf(y, p) || y === bcOf(y, p))));
    const ok = netOf(y, p) === a,
      A = ok ? 'Evet, doğrudan haberleşirler' : 'Hayır, yönlendirici gerekir';
    return {
      key: 's' + x + y + p,
      q: `${ip(x)} ile ${ip(y)} aynı switch’e bağlı. İkisinin maskesi de /${p}. Yönlendirici olmadan haberleşirler mi?`,
      a: A,
      o: ['Evet, doğrudan haberleşirler', 'Hayır, yönlendirici gerekir'],
      s: [
        ...solve(x, p).slice(0, 2),
        `${ip(x)} adresinin ağı ${ip(a)}.`,
        `${ip(y)} adresinin ağı ${ip(netOf(y, p))}. ${ok ? 'Ağlar aynı.' : 'Ağlar farklı.'}`,
      ],
      rule: [x, p, y],
    };
  },
  port() {
    const x = pick(PORTS),
      rest = mix(PORTS.filter((y) => y !== x));
    return R(2)
      ? {
          key: 'p' + x[0],
          q: `${x[1]} hangi portu kullanır?`,
          a: x[0],
          o: four(
            x[0],
            rest.map((y) => y[0]),
          ),
          s: [`${x[1]}: ${x[0]}, ${x[2]}. ${x[3]}.`],
        }
      : {
          key: 'P' + x[0],
          q: `${x[0]} numaralı port hangi hizmete aittir?`,
          a: x[1],
          o: four(
            x[1],
            rest.map((y) => y[1]),
          ),
          s: [`${x[0]}, ${x[2]}: ${x[1]}. ${x[3]}.`],
        };
  },
};
const strip = (p) =>
  `<div class="strip" role="img" aria-label="32 bitin ilk ${p} tanesi ağ, kalan ${32 - p} tanesi cihaz">${[0, 1, 2, 3].map((o) => `<span>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<i class="${o * 8 + i < p ? 'a' : ''}"></i>`).join('')}</span>`).join('')}</div>`;
function rule(n, p, y) {
  const x = spot(n, p);
  if (!(p % 8)) return '';
  const W = Math.max(270, Math.min(640, innerWidth - 40)),
    k = W / 256,
    L = (v, min, max) => Math.min(max, Math.max(min, v)),
    sh = 24 - 8 * x.i,
    mark = (v, c) => `<path d="M${(v + 0.5) * k} 34l-6-10h12z" fill="${c}"/>`;
  let bl = '';
  for (let v = 0; v < 256; v += x.size)
    bl += `<rect x="${v * k}" y="38" width="${Math.max(1, x.size * k - 1)}" height="34" fill="${v === x.lo ? 'var(--b)' : 'var(--line)'}"/>`;
  const yv = y != null ? (y >>> sh) & 255 : null,
    yn = y != null && yv !== x.v;
  const cx = L((x.lo + x.size / 2) * k, 34, W - 34),
    X = L((x.v + 0.5) * k, 16, W - 16);
  let Y = yn ? L((yv + 0.5) * k, 16, W - 16) : 0;
  if (yn && Math.abs(Y - X) < 38) Y = L(X + (Y < X ? -38 : 38), 16, W - 16);
  if (yn && Math.abs(Y - X) < 30) Y = X < 60 ? X + 38 : X - 38;
  return `<svg class="rule" viewBox="0 0 ${W} 96" style="max-width:640px" role="img" aria-label="${ORD[x.i]} oktet: ${x.v}, ${x.lo} ile ${x.hi} arasındaki blokta">${bl}${mark(x.v, 'var(--ink)')}${yn ? mark(yv, 'var(--o)') : ''}<text x="${X}" y="17" text-anchor="middle" font-weight="700">${x.v}</text>${yn ? `<text x="${Y}" y="17" text-anchor="middle" font-weight="700" style="fill:var(--o)">${yv}</text>` : ''}${cx > 62 ? '<text x="0" y="91">0</text>' : ''}<text x="${cx}" y="91" text-anchor="middle" font-weight="700" style="fill:var(--b)">${x.lo}–${x.hi}</text>${cx < W - 82 ? `<text x="${W}" y="91" text-anchor="end">255</text>` : ''}</svg>`;
}
const facts = (o) =>
  `<dl class="facts">${o.map(([a, b, c]) => `<div><dt>${a}</dt><dd class="${c || ''}">${b}</dd></div>`).join('')}</dl>`;
const split = (n, p) => {
  const o = ip(n).split('.');
  return o.map((v, i) => `<span class="${(i + 1) * 8 <= p ? 'net' : i * 8 >= p ? 'host' : ''}">${v}</span>`).join('.');
};

function calc(v) {
  const x = parse(v);
  if (!x) return '<p class="err">Şu biçimde yaz: 192.168.10.77/27</p>';
  const { n, p } = x,
    a = netOf(n, p),
    b = bcOf(n, p);
  return `<figure><div class="addr" style="font-size:clamp(24px,7vw,48px)">${split(n, p)}<span>/${p}</span></div>${strip(p)}${p > 8 && p < 31 ? rule(n, p) : ''}${facts(
    p < 31
      ? [
          ['Ağ adresi', ip(a)],
          ['Yayın adresi', ip(b)],
          ['İlk cihaz', ip(a + 1)],
          ['Son cihaz', ip(b - 1)],
          ['Maske', ip(mask(p))],
          ['Ters maske (wildcard)', ip(~mask(p) >>> 0)],
          ['Verilebilecek adres', num(hosts(p))],
        ]
      : [
          ['Adres aralığı', p === 31 ? `${ip(a)} ve ${ip(b)}` : ip(a)],
          ['Maske', ip(mask(p))],
          ['Kullanım', p === 31 ? 'Noktadan noktaya bağlantı' : 'Tek cihaz'],
        ],
  )}</figure>${
    p < 31 && p > 0
      ? `<ol>${solve(n, p)
          .map((s) => `<li>${s}</li>`)
          .join('')}</ol>`
      : ''
  }`;
}
