# Network Eğitimi

[![Network Eğitimi uygulamasının ekranları](ekran-goruntuleri/kapak.png)](https://isa-demirtas.github.io/network-egitimi/)

Kablodan yönlendirmeye Türkçe bilgisayar ağları eğitimi. Telefon için tasarlandı, bilgisayarda da çalışır.

**Uygulamayı aç:** https://isa-demirtas.github.io/network-egitimi/

| Karşılama | Dersler | Ders |
|---|---|---|
| ![Karşılama ekranı](ekran-goruntuleri/1-karsilama.png) | ![Ders listesi](ekran-goruntuleri/2-dersler.png) | ![IP adresleme dersi](ekran-goruntuleri/3-ders.png) |

| Soru ve çözüm | Sanal switch | Durumum |
|---|---|---|
| ![Çözümlü soru](ekran-goruntuleri/4-soru.png) | ![Sanal switch görevi](ekran-goruntuleri/5-sanal-switch.png) | ![İlerleme ekranı](ekran-goruntuleri/6-durumum.png) |

### Temeli olanlar için ayrı modüller

| Modüller | Arıza vakası |
|---|---|
| <img src="ekran-goruntuleri/7-moduller.png" width="320" alt="Temelim var seçilince açılan modüller"> | <img src="ekran-goruntuleri/8-vaka.png" width="320" alt="Adım adım çözülen arıza vakası"> |

## Neler var

- **67 ders, iki ayrı yol.** Açılışta seviyeni seçersin, menü, dersler ve sorular ona göre değişir:
  - **Yeni başlıyorum:** ağın temeli, kablo ve fiziksel katman, OSI ve TCP/IP, IP adresleme, alt ağlara bölme, switch ve VLAN, yönlendirme, hizmetler ve arıza giderme
  - **Temelim var:** adım adım çözülen arıza vakaları, adres tasarımı, protokollerin içi, kampüs ve veri merkezi, ileri yönlendirme, güvenlik, baştan sona bir ofis ağı projesi
- **Sorular:** çözümlü konu testleri, 20 soruluk karışık sınav, cevabı yazılan hesap soruları
- **Yanlış tekrarı:** yanlış yapılan soru 1 ve 3 gün sonra yeniden sorulur
- **Sanal switch:** komut yazarak VLAN ve trunk kurulan, arıza bulunan 5 görev
- **Subnet hesaplayıcı**, sözlük ve arama
- Açık ve koyu tema

## Telefonun ana ekranına ekleme

- **Android:** tarayıcıda üç noktalı menü, **Ana ekrana ekle** veya **Uygulamayı yükle**
- **iPhone:** **Paylaş** düğmesi, **Ana Ekrana Ekle**

İlk açılıştan sonra internetsiz de çalışır. Üyelik yoktur, ilerleme yalnızca cihazda saklanır.

## Teknik

HTML, CSS ve JavaScript. Çatı, derleme adımı ve sunucu tarafı yok.

| Dosya | Görevi |
|---|---|
| `icerik.js`, `sozluk.js` | Dersler, soru bankası, sözlük |
| `cekirdek.js`, `hesap.js` | Soru üretimi ve cevap denetimi |
| `cizim.js` | Etkileşimli çizimler |
| `lab.js` | Sanal switch |
| `uygulama.js` | Ekranlar ve gezinme |
| `kur.js`, `sw.js`, `manifest.webmanifest` | Ana ekrana ekleme ve internetsiz çalışma |

Bilgisayarda çalıştırmak için:

```bash
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresini aç. Sanal switch testi: `node test/lab.test.js`

## Hazırlayan

İsa Demirtaş, [GitHub](https://github.com/Isa-Demirtas), [LinkedIn](https://www.linkedin.com/in/isa-demirta%C5%9F-624458378)

Tüm hakları saklıdır. Ayrıntılar: [LICENSE](LICENSE)
