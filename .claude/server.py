import os, http.server, socketserver
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist'))
handler = http.server.SimpleHTTPRequestHandler
with socketserver.TCPServer(("", 5173), handler) as httpd:
    print(f"Serving on port 5173")
    httpd.serve_forever()
