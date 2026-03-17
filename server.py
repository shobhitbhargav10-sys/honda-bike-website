import http.server
import socketserver
import json
import os

PORT = 8080
DIRECTORY = "."

class HondaBackendHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/api/bikes':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            bikes = [
                {"id": "sp125", "name": "Honda SP125", "price": "₹ 86,017*", "cc": "124cc", "mileage": "65 kmpl"},
                {"id": "shine", "name": "Honda Shine", "price": "₹ 79,800*", "cc": "124cc", "mileage": "60 kmpl"},
                {"id": "hornet", "name": "Honda Hornet 2.0", "price": "₹ 1,39,000*", "cc": "184cc", "power": "17 BHP"},
                {"id": "cb350", "name": "Honda CB350", "price": "₹ 2,10,000*", "cc": "348cc", "torque": "30 Nm"}
            ]
            self.wfile.write(json.dumps(bikes).encode())
        else:
            return http.server.SimpleHTTPRequestHandler.do_GET(self)

    def do_POST(self):
        if self.path == '/api/book-test-ride':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            booking = json.loads(post_data.decode('utf-8'))
            
            # Save to a local "database" (json file)
            db_file = 'bookings.json'
            bookings = []
            if os.path.exists(db_file):
                with open(db_file, 'r') as f:
                    bookings = json.load(f)
            
            bookings.append(booking)
            with open(db_file, 'w') as f:
                json.dump(bookings, f, indent=4)

            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            response = {"status": "success", "message": "Booking received! Our representative will call you soon."}
            self.wfile.write(json.dumps(response).encode())

        elif self.path == '/api/ai-mechanic':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            data = json.loads(post_data.decode('utf-8'))
            query = data.get('query', '').lower()

            response_text = "Analysis complete. "
            if 'smoke' in query:
                response_text += "White smoke may indicate coolant leaking into the combustion chamber. Please check your head gasket."
            elif 'noise' in query or 'clinking' in query:
                response_text += "Metallic clinking could be loose valves or a dry chain. Please check your chain lubrication first."
            else:
                response_text += "I've logged this symptom. It seems related to engine timing. We recommend a professional diagnostic."

            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps({"response": response_text}).encode())

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

with socketserver.TCPServer(("", PORT), HondaBackendHandler) as httpd:
    print(f"Server started at http://localhost:{PORT}")
    httpd.serve_forever()
