import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpExchange;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;

public class Main {
  public static void main(String[] args) throws Exception {
    int port = Integer.parseInt(System.getenv().getOrDefault("PORT", "8080"));

    HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);

    server.createContext("/", (HttpExchange exchange) -> {
      String response = "Hello from Java HTTP Server in Docker! ✅\n";
      exchange.sendResponseHeaders(200, response.getBytes().length);
      try (OutputStream os = exchange.getResponseBody()) {
        os.write(response.getBytes());
      }
    });

    server.createContext("/health", (HttpExchange exchange) -> {
      String response = "{\"ok\":true}\n";
      exchange.getResponseHeaders().add("Content-Type", "application/json");
      exchange.sendResponseHeaders(200, response.getBytes().length);
      try (OutputStream os = exchange.getResponseBody()) {
        os.write(response.getBytes());
      }
    });

    System.out.println("Server running on http://0.0.0.0:" + port);
    server.start();
  }
}
