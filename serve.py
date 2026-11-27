import http.server, socketserver, os, sys
class H(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        p = self.translate_path(self.path.split('?')[0])
        if not os.path.isfile(p) and not self.path.startswith(('/assets/','/images/')):
            self.path = '/index.html'
        return super().do_GET()
socketserver.TCPServer.allow_reuse_address = True
socketserver.TCPServer(("", int(sys.argv[1]) if len(sys.argv)>1 else 8080), H).serve_forever()
