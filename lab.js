/* Sanal switch: komut satırı ve görevler. Ekrandan bağımsızdır, durum nesnesi S ile çalışır. */
const LAB = (() => {
  const PORT = [1, 2, 3, 4, 5, 6, 7, 8];
  const PC = { PC1: 1, PC2: 2, PC3: 3, PC4: 4 };
  const UZAK = { PC5: 10, PC6: 20 };
  const kop = (x) => JSON.parse(JSON.stringify(x));
  const port = (o) => ({ mode: 'access', acc: 1, allow: null, nat: 1, shut: false, desc: '', pf: false, ...o });
  const yeni = () => ({
    host: 'SW1',
    mod: 'user',
    ifs: [],
    vl: 0,
    vlan: { 1: 'default' },
    p: Object.fromEntries(PORT.map((i) => [i, port()])),
  });

  /* "10,20,30-32" → [10,20,30,31,32], hatalıysa null */
  const liste = (t) => {
    const r = [];
    for (const x of t.split(',')) {
      const m = /^(\d{1,4})(?:-(\d{1,4}))?$/.exec(x);
      if (!m) return null;
      const a = +m[1],
        b = +(m[2] || m[1]);
      if (a < 1 || b > 4094 || b < a) return null;
      for (let i = a; i <= b; i++) r.push(i);
    }
    return [...new Set(r)].sort((a, b) => a - b);
  };
  /* [10,11,12,20] → "10-12,20" */
  const yaz = (l) => {
    const o = [];
    for (let i = 0; i < l.length; i++) {
      let j = i;
      while (l[j + 1] === l[j] + 1) j++;
      o.push(j > i ? `${l[i]}-${l[j]}` : `${l[i]}`);
      i = j;
    }
    return o.join(',') || 'none';
  };
  const arayuz = (t) => {
    const r = [];
    for (const x of t.split(',')) {
      const m = /^g0\/(\d+)(?:-(?:g0\/)?(\d+))?$/.exec(x);
      if (!m) return null;
      for (let i = +m[1]; i <= +(m[2] || m[1]); i++) {
        if (i < 1 || i > 8) return null;
        r.push(i);
      }
    }
    return r.length ? r : null;
  };
  const izin = (p, v) => p.allow === null || p.allow.includes(v);
  const acik = (S, i) => !S.p[i].shut && (S.p[i].mode === 'trunk' || !!S.vlan[S.p[i].acc]);

  /* iki bilgisayar aynı VLAN üzerinden birbirine ulaşıyor mu? */
  const nerede = (S, ad) =>
    ad in PC
      ? { v: S.p[PC[ad]].acc, ok: S.p[PC[ad]].mode === 'access' && acik(S, PC[ad]) }
      : { v: UZAK[ad], ok: true, uzak: true };
  const ulasir = (S, a, b) => {
    const x = nerede(S, a),
      y = nerede(S, b);
    if (!x.ok || !y.ok || x.v !== y.v) return false;
    if (!!x.uzak === !!y.uzak) return true;
    const u = S.p[8];
    return !u.shut && u.mode === 'trunk' && !!S.vlan[x.v] && izin(u, x.v) && u.nat === 1;
  };

  const sag = (t, n) => String(t).padEnd(n);
  const goster = {
    vlan(S) {
      const s = Object.keys(S.vlan).map((v) => {
        const l = PORT.filter((i) => S.p[i].mode === 'access' && S.p[i].acc === +v).map((i) => 'Gi0/' + i);
        const sat = [];
        while (l.length > 3) sat.push(l.splice(0, 3).join(', '));
        sat.push(l.join(', '));
        return sat
          .map((x, i) => (i ? ' '.repeat(23) : sag(v, 5) + sag(S.vlan[v].slice(0, 10), 11) + sag('active', 7)) + x)
          .join('\n');
      });
      return ['VLAN Name       Status Ports', '---- ---------- ------ -----------------', ...s].join('\n');
    },
    trunk(S) {
      const t = PORT.filter((i) => S.p[i].mode === 'trunk' && !S.p[i].shut);
      if (!t.length) return '';
      const b = (ad, f) => [sag('Port', 9) + ad, ...t.map((i) => sag('Gi0/' + i, 9) + f(S.p[i]))].join('\n');
      const var_ = (p) =>
        yaz(
          Object.keys(S.vlan)
            .map(Number)
            .filter((v) => izin(p, v)),
        );
      return [
        b('Mode  Status    Native', (p) => `on    trunking  ${p.nat}`),
        b('Vlans allowed on trunk', (p) => (p.allow === null ? '1-4094' : yaz(p.allow))),
        b('Vlans allowed and active', var_),
      ].join('\n\n');
    },
    status(S) {
      const bagli = [1, 2, 3, 4, 8];
      return [
        'Port   Status       Vlan',
        ...PORT.map((i) => {
          const p = S.p[i];
          const d = p.shut ? 'disabled' : !bagli.includes(i) ? 'notconnect' : acik(S, i) ? 'connected' : 'inactive';
          return sag('Gi0/' + i, 7) + sag(d, 13) + (p.mode === 'trunk' ? 'trunk' : p.acc);
        }),
      ].join('\n');
    },
    run(S, tek) {
      const pr = (i) => {
        const p = S.p[i];
        return [
          `interface GigabitEthernet0/${i}`,
          p.desc && ` description ${p.desc}`,
          p.mode === 'access' && p.acc !== 1 && ` switchport access vlan ${p.acc}`,
          p.mode === 'trunk' && p.nat !== 1 && ` switchport trunk native vlan ${p.nat}`,
          p.mode === 'trunk' && p.allow !== null && ` switchport trunk allowed vlan ${yaz(p.allow)}`,
          ` switchport mode ${p.mode}`,
          p.pf && ' spanning-tree portfast',
          p.shut && ' shutdown',
        ]
          .filter(Boolean)
          .join('\n');
      };
      if (tek) return pr(tek);
      const v = Object.keys(S.vlan).filter((x) => x !== '1');
      return [`hostname ${S.host}`, ...v.map((x) => `vlan ${x}\n name ${S.vlan[x]}`), ...PORT.map(pr), 'end'].join(
        '\n!\n',
      );
    },
  };

  const her = (S, f) => S.ifs.forEach((i) => f(S.p[i]));
  const adsiz = (v) => 'VLAN' + String(v).padStart(4, '0');
  const eksik = (S, v) => {
    if (S.vlan[v]) return '';
    S.vlan[v] = adsiz(v);
    return `% Access VLAN does not exist. Creating vlan ${v}`;
  };
  /* komutlar: [kip, sözcükler, iş]. <n> VLAN, <l> VLAN listesi, <i> arayüz, <r> aralık, <w> tek sözcük, <t> kalan metin */
  const G = ['conf', 'if', 'vlan'];
  const K = [
    [['user'], 'enable', (S) => void (S.mod = 'priv')],
    [['priv'], 'disable', (S) => void (S.mod = 'user')],
    [['priv'], 'configure terminal', (S) => ((S.mod = 'conf'), 'Enter configuration commands.')],
    [['user', 'priv'], 'show vlan brief', (S) => goster.vlan(S)],
    [['user', 'priv'], 'show interfaces trunk', (S) => goster.trunk(S)],
    [['user', 'priv'], 'show interfaces status', (S) => goster.status(S)],
    [['priv'], 'show running-config', (S) => goster.run(S)],
    [['priv'], 'show running-config interface <i>', (S, i) => goster.run(S, i[0])],
    [['user', 'priv'], 'ping <w> <w>', (S, a, b) => ping(S, a, b)],
    [['priv'], 'write memory', () => 'Building configuration...\n[OK]'],
    [['priv'], 'copy running-config startup-config', () => 'Building configuration...\n[OK]'],
    [G, 'hostname <w>', (S, h) => void (S.host = h.slice(0, 12))],
    [G, 'vlan <n>', (S, v) => ((S.vlan[v] ??= adsiz(v)), (S.mod = 'vlan'), void (S.vl = v))],
    [G, 'no vlan <n>', (S, v) => (v === 1 ? '%Default VLAN 1 may not be deleted.' : void delete S.vlan[v])],
    [['vlan'], 'name <w>', (S, a) => void (S.vlan[S.vl] = a.slice(0, 32))],
    [G, 'interface <i>', (S, i) => ((S.mod = 'if'), void (S.ifs = i))],
    [G, 'interface range <r>', (S, i) => ((S.mod = 'if'), void (S.ifs = i))],
    [['if'], 'switchport mode access', (S) => her(S, (p) => (p.mode = 'access'))],
    [['if'], 'switchport mode trunk', (S) => her(S, (p) => (p.mode = 'trunk'))],
    [['if'], 'switchport access vlan <n>', (S, v) => (her(S, (p) => (p.acc = v)), eksik(S, v))],
    [['if'], 'no switchport access vlan', (S) => her(S, (p) => (p.acc = 1))],
    [['if'], 'switchport trunk allowed vlan <l>', (S, l) => her(S, (p) => (p.allow = [...l]))],
    [['if'], 'switchport trunk allowed vlan all', (S) => her(S, (p) => (p.allow = null))],
    [
      ['if'],
      'switchport trunk allowed vlan add <l>',
      (S, l) => her(S, (p) => p.allow && (p.allow = [...new Set([...p.allow, ...l])].sort((a, b) => a - b))),
    ],
    [
      ['if'],
      'switchport trunk allowed vlan remove <l>',
      (S, l) =>
        her(
          S,
          (p) => (p.allow = (p.allow || Array.from({ length: 4094 }, (_, i) => i + 1)).filter((v) => !l.includes(v))),
        ),
    ],
    [['if'], 'no switchport trunk allowed vlan', (S) => her(S, (p) => (p.allow = null))],
    [['if'], 'switchport trunk native vlan <n>', (S, v) => her(S, (p) => (p.nat = v))],
    [['if'], 'no switchport trunk native vlan', (S) => her(S, (p) => (p.nat = 1))],
    [['if'], 'shutdown', (S) => her(S, (p) => (p.shut = true))],
    [['if'], 'no shutdown', (S) => her(S, (p) => (p.shut = false))],
    [['if'], 'description <t>', (S, t) => her(S, (p) => (p.desc = t.slice(0, 40)))],
    [['if'], 'spanning-tree portfast', (S) => her(S, (p) => (p.pf = true))],
    [['if'], 'no spanning-tree portfast', (S) => her(S, (p) => (p.pf = false))],
    [['if', 'vlan'], 'exit', (S) => void (S.mod = 'conf')],
    [['conf'], 'exit', (S) => void (S.mod = 'priv')],
    [['priv', 'user'], 'exit', (S) => void (S.mod = 'user')],
    [G, 'end', (S) => void (S.mod = 'priv')],
  ].map(([k, s, f]) => ({ k, s: s.split(' '), f }));

  function ping(S, a, b) {
    a = a.toUpperCase();
    b = b.toUpperCase();
    const v = (x) => x in PC || x in UZAK;
    if (!v(a) || !v(b)) return '% Bilinmeyen cihaz. PC1 ile PC6 arası yazılır: ping PC1 PC5';
    return ulasir(S, a, b)
      ? `${a} -> ${b}\n!!!!!\nSuccess rate is 100 percent (5/5)`
      : `${a} -> ${b}\n.....\nSuccess rate is 0 percent (0/5)`;
  }

  const ARG = {
    '<n>': (t) => (/^\d+$/.test(t) && +t >= 1 && +t <= 4094 ? +t : undefined),
    '<l>': (t) => liste(t) ?? undefined,
    '<i>': (t) => (/[,-]/.test(t) ? undefined : (arayuz(t) ?? undefined)),
    '<r>': (t) => arayuz(t) ?? undefined,
    '<w>': (t) => t,
    '<t>': (t) => t,
  };
  const ACIK = {
    '<n>': '<1-4094>',
    '<l>': 'VLAN listesi',
    '<i>': 'g0/1 ... g0/8',
    '<r>': 'g0/1-4',
    '<w>': 'AD',
    '<t>': 'metin',
  };
  const duz = (l) =>
    l
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/\bg[a-z]*\s?0\/(\d+)/gi, 'g0/$1')
      .replace(/(\d)\s*([-,])\s*(?=\d|g0)/g, '$1$2');

  /* sözcükleri bir komut kalıbıyla karşılaştırır: tam, yarım veya hiç */
  function uy(k, t) {
    const arg = [];
    let i = 0,
      tam = 0;
    for (; i < k.s.length && i < t.length; i++) {
      const w = k.s[i];
      if (w === '<t>') {
        arg.push(t.slice(i).join(' '));
        return { tur: 'tam', arg, tam, i: t.length };
      }
      if (ARG[w]) {
        const v = ARG[w](t[i]);
        if (v === undefined) return { tur: 'yok', i };
        arg.push(v);
      } else if (w.startsWith(t[i].toLowerCase())) tam += w === t[i].toLowerCase();
      else return { tur: 'yok', i };
    }
    if (t.length > k.s.length) return { tur: 'yok', i };
    return { tur: i === k.s.length ? 'tam' : 'yarim', arg, tam, i };
  }
  const istem = (S) =>
    S.host +
    {
      user: '>',
      priv: '#',
      conf: '(config)#',
      if: S.ifs.length > 1 ? '(config-if-range)#' : '(config-if)#',
      vlan: '(config-vlan)#',
    }[S.mod];

  function calistir(S, satir) {
    let l = duz(satir);
    if (!l) return '';
    let kip = S.mod;
    if (/^do /i.test(l) && G.includes(kip)) {
      l = l.slice(3);
      kip = 'priv';
    }
    const A = K.filter((k) => k.k.includes(kip));
    if (l.endsWith('?')) {
      const bos = / \?$|^\?$/.test(l),
        t = l.slice(0, -1).trim().split(' ').filter(Boolean),
        son = bos ? '' : t.pop() || '';
      const o = new Set();
      for (const k of A) {
        if (k.s.length <= t.length || (t.length && uy({ s: k.s.slice(0, t.length) }, t).tur !== 'tam')) {
          if (t.length && k.s.length === t.length && uy(k, t).tur === 'tam') o.add('<cr>');
          continue;
        }
        const w = k.s[t.length];
        if (ARG[w] ? !son : w.startsWith(son.toLowerCase())) o.add(ACIK[w] || w);
      }
      return o.size
        ? [...o]
            .sort()
            .map((x) => '  ' + x)
            .join('\n')
        : '% Unrecognized command';
    }
    const t = l.split(' ');
    const R = A.map((k) => ({ k, r: uy(k, t) }));
    let T = R.filter((x) => x.r.tur === 'tam');
    if (T.length > 1) {
      const m = Math.max(...T.map((x) => x.r.tam));
      T = T.filter((x) => x.r.tam === m);
      /* "allowed vlan all" gibi sözcükler, sayı bekleyen kalıptan önce gelir */
      if (T.length > 1) return `% Ambiguous command:  "${satir.trim()}"`;
    }
    if (T.length) {
      const c = T[0].k.f(S, ...T[0].r.arg);
      return typeof c === 'string' ? c : '';
    }
    if (R.some((x) => x.r.tur === 'yarim')) return '% Incomplete command.';
    /* ayar kipi dışında yazılmış doğru komut: nerede yazılacağını söyle */
    const baska = K.find((k) => !k.k.includes(kip) && uy(k, t).tur === 'tam' && uy(k, t).tam);
    const n = Math.max(0, ...R.map((x) => x.r.i || 0));
    const bosluk = t.slice(0, n).join(' ').length + (n ? 1 : 0);
    return (
      `${l}\n${' '.repeat(bosluk)}^\n% Invalid input detected at '^' marker.` +
      (baska
        ? `\n[Bu komut ${{ user: 'ilk', priv: 'yetkili (#)', conf: 'ayar (config)', if: 'arayüz (config-if)', vlan: 'VLAN (config-vlan)' }[baska.k[0]]} kipinde yazılır]`
        : '')
    );
  }
  /* Tab: tek seçenek varsa son sözcüğü tamamlar */
  function tamamla(S, satir) {
    const t = satir.replace(/^\s+/, '').split(/\s+/),
      son = t[t.length - 1].toLowerCase();
    if (!son) return satir;
    const o = new Set();
    for (const k of K)
      if (
        k.k.includes(S.mod) &&
        k.s.length >= t.length &&
        (t.length === 1 || uy({ s: k.s.slice(0, t.length - 1) }, t.slice(0, -1)).tur === 'tam')
      ) {
        const w = k.s[t.length - 1];
        if (!ARG[w] && w.startsWith(son)) o.add(w);
      }
    return o.size === 1 ? [...t.slice(0, -1), [...o][0]].join(' ') + ' ' : satir;
  }

  const kur = (...k) => {
    const S = yeni();
    ['enable', 'configure terminal', ...k, 'end', 'disable'].forEach((x) => calistir(S, x));
    return S;
  };
  const temel = ['vlan 10', 'name PERSONEL', 'vlan 20', 'name MISAFIR'];
  const erisim = [
    'interface range g0/1-2',
    'switchport access vlan 10',
    'interface range g0/3-4',
    'switchport access vlan 20',
  ];
  const GOREV = [
    {
      ad: 'VLAN oluştur',
      anlat:
        'Yeni bir switch kutudan çıktı, bütün portları VLAN 1’de. Personel ve misafir için iki VLAN aç ve adlarını yaz.',
      bas: () => yeni(),
      hedef: [
        [
          'VLAN 10 var, adı PERSONEL',
          (S) => S.vlan[10]?.toUpperCase() === 'PERSONEL',
          'enable → configure terminal → vlan 10 → name PERSONEL',
        ],
        [
          'VLAN 20 var, adı MISAFIR',
          (S) => S.vlan[20]?.toUpperCase() === 'MISAFIR',
          'vlan 20 → name MISAFIR. Kontrol için end, sonra show vlan brief',
        ],
      ],
    },
    {
      ad: 'Portları ata',
      anlat: 'PC1 ve PC2 personele, PC3 ve PC4 misafire ait. Portları doğru VLAN’a al. İki grup birbirini görmemeli.',
      bas: () => kur(...temel),
      hedef: [
        [
          'PC1, PC2’ye ulaşıyor (VLAN 10)',
          (S) => S.p[1].acc === 10 && ulasir(S, 'PC1', 'PC2'),
          'configure terminal → interface range g0/1-2 → switchport mode access → switchport access vlan 10',
        ],
        [
          'PC3, PC4’e ulaşıyor (VLAN 20)',
          (S) => S.p[3].acc === 20 && ulasir(S, 'PC3', 'PC4'),
          'interface range g0/3-4 → switchport mode access → switchport access vlan 20',
        ],
        [
          'PC1, PC3’e ulaşamıyor',
          (S) => S.p[1].acc === 10 && !ulasir(S, 'PC1', 'PC3'),
          'Portlar farklı VLAN’da olunca kendiliğinden sağlanır. ping PC1 PC3 ile dene',
        ],
      ],
    },
    {
      ad: 'Trunk kur',
      anlat:
        'g0/8 ikinci switch’e gidiyor. O switch hazır: PC5 VLAN 10’da, PC6 VLAN 20’de. Trunk aç ve yalnızca bu iki VLAN’a izin ver.',
      bas: () => kur(...temel, ...erisim),
      hedef: [
        [
          'g0/8 trunk kipinde',
          (S) => S.p[8].mode === 'trunk' && !S.p[8].shut,
          'configure terminal → interface g0/8 → switchport mode trunk',
        ],
        [
          'Yalnızca VLAN 10 ve 20’ye izin var',
          (S) => S.p[8].mode === 'trunk' && yaz(S.p[8].allow || [0]) === '10,20',
          'switchport trunk allowed vlan 10,20',
        ],
        ['PC1, PC5’e ulaşıyor', (S) => ulasir(S, 'PC1', 'PC5'), 'İlk iki hedef tamamsa olur. ping PC1 PC5'],
        ['PC3, PC6’ya ulaşıyor', (S) => ulasir(S, 'PC3', 'PC6'), 'ping PC3 PC6. Olmuyorsa show interfaces trunk'],
      ],
    },
    {
      ad: 'Boş portları kapat',
      anlat:
        'g0/5, g0/6 ve g0/7 boşta. Birinin gelip kablo takmasını istemiyorsun. Kullanılmayan bir VLAN’a al ve kapat.',
      bas: () =>
        kur(...temel, ...erisim, 'interface g0/8', 'switchport mode trunk', 'switchport trunk allowed vlan 10,20'),
      hedef: [
        [
          'g0/5-7 VLAN 999’da',
          (S) => [5, 6, 7].every((i) => S.p[i].acc === 999),
          'configure terminal → interface range g0/5-7 → switchport access vlan 999',
        ],
        ['g0/5-7 kapalı', (S) => [5, 6, 7].every((i) => S.p[i].shut), 'shutdown'],
        [
          'Kullanılan portlar çalışmaya devam ediyor',
          (S) =>
            ulasir(S, 'PC1', 'PC5') && ulasir(S, 'PC3', 'PC6') && ulasir(S, 'PC1', 'PC2') && ulasir(S, 'PC3', 'PC4'),
          'Yanlışlıkla başka port kapattıysan no shutdown ile aç',
        ],
      ],
    },
    {
      ad: 'Arızayı bul',
      anlat:
        'Dün akşam biri bu switch’e dokunmuş. Misafirler şikâyetçi: PC3 ne PC4’e ne PC6’ya ulaşabiliyor. Önce bak, sonra düzelt. Personelin bağlantısını bozma.',
      bas: () =>
        kur(
          ...temel,
          ...erisim,
          'interface g0/4',
          'switchport access vlan 10',
          'shutdown',
          'interface g0/8',
          'switchport mode trunk',
          'switchport trunk allowed vlan 10',
        ),
      hedef: [
        [
          'PC3, PC4’e ulaşıyor',
          (S) => ulasir(S, 'PC3', 'PC4'),
          'show interfaces status çıktısında g0/4’e bak. İki ayrı sorun var: kapalı ve yanlış VLAN’da',
        ],
        [
          'PC3, PC6’ya ulaşıyor',
          (S) => ulasir(S, 'PC3', 'PC6'),
          'show interfaces trunk çıktısında izin verilen VLAN’lara bak. Eklerken add yazmayı unutma',
        ],
        [
          'PC1 hâlâ PC5’e ulaşıyor',
          (S) => ulasir(S, 'PC1', 'PC5'),
          'add yazmadan listeyi değiştirdiysen VLAN 10 kesilmiştir: switchport trunk allowed vlan add 10',
        ],
      ],
    },
  ];
  return { PORT, GOREV, yeni, calistir, tamamla, istem, ulasir, kop };
})();
