/* Uygulamayı telefonun ana ekranına ekleme ve internetsiz çalışma */
const KUR = (() => {
  let istek = null;
  const acik = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const telefon = ios || /Android/.test(navigator.userAgent);

  const adimlar = () =>
    ios
      ? ['Tarayıcının <b>Paylaş</b> düğmesine dokun.', '<b>Ana Ekrana Ekle</b> satırını seç.', '<b>Ekle</b> düğmesine dokun.']
      : telefon
        ? ['Tarayıcının üç noktalı menüsünü aç.', '<b>Ana ekrana ekle</b> veya <b>Uygulamayı yükle</b> satırını seç.', '<b>Yükle</b> düğmesine dokun.']
        : ['Bu sayfayı telefonunun tarayıcısında aç.', 'Android telefonda üç noktalı menüden, iPhone’da Paylaş düğmesinden <b>Ana ekrana ekle</b> satırını seç.'];

  function anlat() {
    const d = document.createElement('dialog');
    d.className = 'kur';
    d.setAttribute('aria-labelledby', 'kurb');
    d.innerHTML = `<h2 id="kurb">Ana ekrana ekle</h2><ol>${adimlar()
      .map((x) => `<li>${x}</li>`)
      .join('')}</ol>${telefon ? '<p>Bu satırı göremiyorsan bağlantı bir mesajlaşma uygulamasının içinde açılmıştır. Sayfayı telefonun kendi tarayıcısında aç.</p>' : ''}<form method="dialog"><button class="do">Tamam</button></form>`;
    d.addEventListener('close', () => d.remove());
    document.body.append(d);
    d.showModal();
  }

  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    istek = e;
  });
  addEventListener('appinstalled', () => document.querySelectorAll('.anaekran').forEach((x) => x.remove()));
  document.addEventListener('click', async (e) => {
    if (!e.target.closest('[data-kur]')) return;
    if (!istek) return anlat();
    const i = istek;
    istek = null;
    await i.prompt();
  });

  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

  return () =>
    acik()
      ? ''
      : '<div class="anaekran"><p><b>Telefonuna ekle</b><span>Ana ekrandan tek dokunuşla açılır, internetsiz de çalışır.</span></p><button class="do" data-kur>Ekle</button></div>';
})();
