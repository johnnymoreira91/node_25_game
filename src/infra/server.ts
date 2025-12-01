import http from 'node:http'
import { charRoute } from '../routes/char.route.ts';

const server = http.createServer((req, res) => {
  // res.writeHead(200, { 'Content-Type': 'text/plain' }); 
  // res.end('Hello, World from Node.js server!'); 
  charRoute(req, res)
});

export {
  server
}