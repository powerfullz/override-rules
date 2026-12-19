import http from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";

const hostname: string = "127.0.0.1";
const port: number = 8787;

function requestHandler(request: IncomingMessage, response: ServerResponse): void {
	const statusCode: number = 200;
	const responseHeaders: Record<string, string> = {
		"Content-Type": "text/plain; charset=utf-8",
	};

	console.log("Accepted request: " + request.method + request.url);
	response.writeHead(statusCode, responseHeaders);
	response.end("server is running\n");
}

const server: Server = http.createServer(requestHandler);
server.listen(port, hostname);
console.log("Server is up and running.");
