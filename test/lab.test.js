// Sanal switch görevlerinin komutlarla tamamlanabildiğini denetler: node test/lab.test.js
const fs = require('fs');
const path = require('path');
const LAB = new Function(fs.readFileSync(path.join(__dirname, '../lab.js'), 'utf8') + ';return LAB')();
const COZUM = [
  ['en', 'conf t', 'vlan 10', 'name PERSONEL', 'vlan 20', 'name MISAFIR'],
  ['en', 'conf t', 'int range g0/1-2', 'sw mo acc', 'sw acc vlan 10', 'int range g0/3-4', 'sw mo acc', 'sw acc vlan 20'],
  ['en', 'conf t', 'int g0/8', 'switchport mode trunk', 'switchport trunk allowed vlan 10,20'],
  ['en', 'conf t', 'int range g0/5-7', 'sw acc vlan 999', 'shutdown'],
  ['en', 'conf t', 'int g0/4', 'no shut', 'sw acc vlan 20', 'int g0/8', 'sw trunk allowed vlan add 20'],
];
let hata = 0;
LAB.GOREV.forEach((g, i) => {
  const s = g.bas();
  const bastan = g.hedef.every((h) => h[1](s));
  COZUM[i].forEach((k) => LAB.calistir(s, k));
  const tamam = !bastan && g.hedef.every((h) => h[1](s));
  if (!tamam) hata++;
  console.log(tamam ? 'tamam' : 'HATA ', g.ad);
});
process.exit(hata ? 1 : 0);
