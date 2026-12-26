#!/usr/bin/env python3
"""Uygulamayı Chrome'da açıp README görsellerini çeker: python3 test/goruntu.py

Ek kurulum gerektirmez, bilgisayardaki Chrome'u kullanır."""
import base64, fcntl, functools, http.server, json, os, re, shutil, subprocess, sys, tempfile, threading, time

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEDEF = os.path.join(KOK, 'ekran-goruntuleri')
CHROME = next((c for c in [os.environ.get('CHROME', ''),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    shutil.which('google-chrome') or '', shutil.which('chromium') or ''] if c and os.path.exists(c)), None)
if not CHROME:
    sys.exit('Chrome bulunamadı.')


class Sessiz(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


sunucu = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Sessiz, directory=KOK))
threading.Thread(target=sunucu.serve_forever, daemon=True).start()
ADRES = f'http://127.0.0.1:{sunucu.server_port}/'


class Tarayici:
    def __init__(self):
        self.klasor = tempfile.mkdtemp()
        yukari = lambda fd: fcntl.fcntl(fd, fcntl.F_DUPFD, 20)
        o1, y1 = map(yukari, os.pipe())
        o2, y2 = map(yukari, os.pipe())

        def bagla():
            os.dup2(o1, 3)
            os.dup2(y2, 4)

        self.surec = subprocess.Popen([CHROME, '--headless=new', '--remote-debugging-pipe', '--no-first-run',
            '--disable-gpu', '--hide-scrollbars', '--use-mock-keychain', f'--user-data-dir={self.klasor}', *sys.argv[1:], 'about:blank'],
            preexec_fn=bagla, close_fds=False, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        os.close(o1)
        os.close(y2)
        self.yaz, self.oku, self.n, self.oturum = os.fdopen(y1, 'wb', 0), os.fdopen(o2, 'rb'), 0, None
        hedef = self('Target.createTarget', url='about:blank')['targetId']
        self.oturum = self('Target.attachToTarget', targetId=hedef, flatten=True)['sessionId']

    def __call__(self, ad, **p):
        self.n += 1
        m = {'id': self.n, 'method': ad, 'params': p}
        if self.oturum:
            m['sessionId'] = self.oturum
        self.yaz.write(json.dumps(m).encode() + b'\0')
        while True:
            b = bytearray()
            while (c := self.oku.read(1)) != b'\0':
                if not c:
                    sys.exit('Chrome beklenmedik şekilde kapandı.')
                b += c
            y = json.loads(b)
            if y.get('id') == self.n:
                if 'error' in y:
                    sys.exit(f"{ad}: {y['error']['message']}")
                return y['result']

    def js(self, kod):
        return self('Runtime.evaluate', expression=kod, awaitPromise=True).get('result', {}).get('value')

    def boy(self, w, h, kat):
        self('Emulation.setDeviceMetricsOverride', width=w, height=h, deviceScaleFactor=kat, mobile=False)

    def git(self, yol):
        self('Page.navigate', url=ADRES + yol)
        for _ in range(100):
            time.sleep(0.1)
            if self.js("document.readyState==='complete'&&[...document.images].every(i=>i.complete)"):
                break
        self.js('document.fonts.ready.then(()=>1)')
        time.sleep(0.4)

    def cek(self, ad):
        self('Page.bringToFront')
        with open(os.path.join(HEDEF, ad), 'wb') as f:
            f.write(base64.b64decode(self('Page.captureScreenshot', format='png')['data']))
        print('hazır:', ad)

    def kapat(self):
        self.surec.terminate()
        self.surec.wait()
        shutil.rmtree(self.klasor, ignore_errors=True)


t = Tarayici()
try:
    # bilgisayar koyu temada olsa da görseller aynı görünsün
    t('Emulation.setEmulatedMedia', features=[{'name': 'prefers-color-scheme', 'value': 'light'}])
    t.boy(390, 844, 2)
    t.git('index.html')
    t.cek('1-karsilama.png')
    t.js("""localStorage['agpratik-profil']='{"ad":"","seviye":"orta"}';
        localStorage['agpratik-okunan']='{"vaka":[0,1,2]}';sessionStorage['agpratik-girdi']='1'""")
    t.git('index.html?m#giris')
    t.cek('7-moduller.png')
    t.git('index.html?v#vaka-1')
    t.js("""{const k=document.querySelectorAll('.karar')[1];k.open=true;
        scrollTo(0,k.getBoundingClientRect().top+scrollY-470)}""")
    time.sleep(0.4)
    t.cek('8-vaka.png')

    yazi = '\n'.join(re.findall(r'^@font-face.*$', open(os.path.join(KOK, 'index.html'), encoding='utf8').read(), re.M))
    kare = ''.join(f'<img src="ekran-goruntuleri/{a}.png?{time.time()}" style="left:{x}px">'
                   for a, x in [('1-karsilama', 520), ('7-moduller', 768), ('5-sanal-switch', 1016)])
    gecici = os.path.join(KOK, '.kapak.html')
    with open(gecici, 'w', encoding='utf8') as f:
        f.write(f'''<!doctype html><meta charset=utf-8><style>{yazi}
*{{margin:0;box-sizing:border-box}}body{{width:1280px;height:640px;overflow:hidden;background:#f6c61d;color:#17150c;font-family:Overpass;position:relative}}
h1{{position:absolute;left:64px;top:196px;font-size:92px;line-height:.98;letter-spacing:-.025em}}
p{{position:absolute;left:66px;top:404px;font-size:29px;line-height:1.35;width:430px}}
img{{position:absolute;top:64px;width:236px;border:7px solid #17150c;border-radius:26px;background:#fff}}</style>
<h1>Network<br>Eğitimi</h1><p>Yeni başlayana ve temeli olana ayrı Türkçe ağ eğitimi</p>{kare}''')
    try:
        t.boy(1280, 640, 1)
        t.git('.kapak.html')
        t.cek('kapak.png')
    finally:
        os.remove(gecici)
finally:
    t.kapat()
