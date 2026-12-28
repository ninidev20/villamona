"""Abre el juego en WebKit de verdad y toma fotos. Uso: python3 ver.py guion.py  (el guion usa A = Aparato)."""
import json, urllib.request, base64, time, subprocess, sys, os
class Aparato:
    def __init__(s, puerto=4501, ancho=1280, alto=720, url='http://localhost:4173/', tactil=False):
        s.p = puerto; s.d = subprocess.Popen(['WebKitWebDriver', f'--port={puerto}'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
        mb = '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser'
        if not os.path.exists(mb): mb = mb.replace('4.1', '4.0')
        r = s.pide('POST', '/session', {'capabilities': {'alwaysMatch': {'webkitgtk:browserOptions': {'binary': mb, 'args': ['--automation']}}}})
        s.s = '/session/' + r['sessionId']; s.tam(ancho, alto); s.pide('POST', s.s + '/timeouts', {'script': 60000, 'pageLoad': 60000}); s.ir(url)
    def pide(s, m, r, c=None):
        q = urllib.request.Request(f'http://127.0.0.1:{s.p}{r}', method=m, data=None if c is None else json.dumps(c).encode(), headers={'Content-Type': 'application/json'})
        op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        try: return json.load(op.open(q, timeout=120))['value']
        except urllib.error.HTTPError as e: raise RuntimeError(e.read().decode()[:600])
    def tam(s, a, h):
        s.pide('POST', s.s + '/window/rect', {'width': a, 'height': h}); time.sleep(.4)
        v = s.js('return [innerWidth,innerHeight]')
        if v != [a, h]: s.pide('POST', s.s + '/window/rect', {'width': a + a - v[0], 'height': h + h - v[1]}); time.sleep(.4)
    def ir(s, u): s.pide('POST', s.s + '/url', {'url': u})
    def js(s, c, *a): return s.pide('POST', s.s + '/execute/sync', {'script': c, 'args': list(a)})
    def foto(s, n):
        open(f'fotos/{n}.png', 'wb').write(base64.b64decode(s.pide('GET', s.s + '/screenshot')))
    def clic(s, t): return s.js('const t=arguments[0];const b=[...document.querySelectorAll("button")].find(e=>(e.getAttribute("aria-label")||e.textContent).trim().includes(t));if(!b)return false;b.click();return true', t)
    def fin(s):
        try: s.pide('DELETE', s.s)
        except Exception: pass
        s.d.terminate()
