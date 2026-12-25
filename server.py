import http.server
import os
import socketserver
import threading
import webbrowser

os.chdir(os.path.dirname(os.path.abspath(__file__)))

class Handler (http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

with socketserver.TCPServer(("127.0.0.1", 0), Handler) as httpd:
    port = httpd.server_address[1]
    url  = f"http://localhost:{port}"
    print("====================================")
    print(f"Carta abierta en {url}")
    print("====================================")

    threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    httpd.serve_forever()