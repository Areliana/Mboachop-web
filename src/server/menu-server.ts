import { createServer, type Server } from "node:http";

import type { VendorMenu } from "../lib/menu.ts";

import { renderMenuPage } from "../menu/render-html.ts";

// Create the HTTP server
export function menuServer(menu: VendorMenu): Server {

  return createServer((request, response) => {

    // Check the requested method and URL
    if (request.method === "GET" && request.url === "/menu") {

      // Send HTTP 200
      response.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
      });

      // Generate and send the HTML page
      response.end(renderMenuPage(menu));

      return;
    }

    // Handle invalid routes
    response.writeHead(404, {
      "Content-Type": "application/json"
    });

    response.end(JSON.stringify({
      detail: "Not Found"
    }));

  });

}