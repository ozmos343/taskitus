#!/usr/bin/env python3
"""tests for tools/preview-server.py (oz, dec 11 2026).

covers the three url shapes the shim serves: root-shaped
per-project vhost (<project>.preview.casuconsulto.click),
canonical prefix (preview.casuconsulto.click/<project>/),
legacy prefix (cloud.casuconsulto.click/preview/<project>/).

run: python3 tools/test-preview-server.py
"""
import http.client, json, os, socket, subprocess, sys, tempfile, time
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT_HOST = 'trackist.preview.casuconsulto.click'
PREFIX_HOST = 'preview.casuconsulto.click'
LEGACY_HOST = 'cloud.casuconsulto.click'

def free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0))
    port = s.getsockname()[1]; s.close(); return port

class PreviewServerTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        root = cls.tmp.name
        os.makedirs(os.path.join(root, 'api'))
        page = ('<html><head><base href="/"><title>trackist</title>'
                '<meta property="og:url" content="https://x/">'
                '</head><body>ok</body></html>')
        for name in ('index.html', 'player.html'):
            with open(os.path.join(root, name), 'w') as f: f.write(page)
        with open(os.path.join(root, 'style.css'), 'w') as f:
            f.write('body{}')
        data = {
            'aliases': {'carter-dead-feelings': 'dead-feelings'},
            'songs': {'dead-feelings':
                      {'title': 'dead feelings', 'artist': 'carter'}},
            'shortById': {'dead-feelings': 'AbCd1234'},
        }
        with open(os.path.join(root, 'api', 'song-data.json'), 'w') as f:
            json.dump(data, f)
        cls.port = free_port()
        cls.proc = subprocess.Popen(
            [sys.executable, os.path.join(HERE, 'preview-server.py'),
             '--root', root, '--port', str(cls.port),
             '--prefix', '/trackist', '--prefix', '/preview/trackist',
             '--host-prefix', ROOT_HOST + '='],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for _ in range(50):
            try:
                socket.create_connection(('127.0.0.1', cls.port), 0.2).close()
                break
            except OSError:
                time.sleep(0.1)
        else:
            raise RuntimeError('preview server did not start')

    @classmethod
    def tearDownClass(cls):
        cls.proc.terminate(); cls.proc.wait(timeout=5)
        cls.tmp.cleanup()

    def get(self, host, path):
        conn = http.client.HTTPConnection('127.0.0.1', self.port, timeout=5)
        conn.request('GET', path, headers={'Host': host})
        resp = conn.getresponse()
        body = resp.read().decode('utf-8', 'replace')
        headers = {k.lower(): v for k, v in resp.getheaders()}
        conn.close()
        return resp.status, headers, body

    def test_root_vhost_serves_at_root(self):
        status, headers, body = self.get(ROOT_HOST, '/')
        self.assertEqual(status, 200)
        self.assertIn('<base href="/">', body)
        self.assertEqual(headers['x-robots-tag'], 'noindex, nofollow')

    def test_root_vhost_song_page_og(self):
        status, _, body = self.get(
            ROOT_HOST, '/player/carter-dead-feelings')
        self.assertEqual(status, 200)
        self.assertIn('<base href="/">', body)
        self.assertIn('dead feelings — carter · trackist player', body)
        self.assertIn('https://trackist.casuconsulto.click/player/AbCd1234',
                      body)

    def test_root_vhost_canonicalizes_prefixed_path(self):
        status, headers, _ = self.get(
            ROOT_HOST, '/trackist/player/carter-dead-feelings')
        self.assertEqual(status, 302)
        self.assertEqual(headers['location'],
                         '/player/carter-dead-feelings')

    def test_root_vhost_static_and_404(self):
        status, _, body = self.get(ROOT_HOST, '/style.css')
        self.assertEqual((status, body), (200, 'body{}'))
        status, _, _ = self.get(ROOT_HOST, '/nope.txt')
        self.assertEqual(status, 404)

    def test_prefix_host_unchanged(self):
        status, _, body = self.get(
            PREFIX_HOST, '/trackist/player/carter-dead-feelings')
        self.assertEqual(status, 200)
        self.assertIn('<base href="/trackist/">', body)
        status, headers, _ = self.get(PREFIX_HOST, '/')
        self.assertEqual(status, 302)
        self.assertEqual(headers['location'], '/trackist/')
        status, _, _ = self.get(PREFIX_HOST, '/other/')
        self.assertEqual(status, 404)

    def test_legacy_host_unchanged(self):
        status, _, body = self.get(LEGACY_HOST, '/preview/trackist/')
        self.assertEqual(status, 200)
        self.assertIn('<base href="/preview/trackist/">', body)

if __name__ == '__main__':
    unittest.main(verbosity=2)
