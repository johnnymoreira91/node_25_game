import { IncomingMessage } from "node:http";
import { createCharRequest } from "../useCase/char/createChar/index.ts";

export async function charRoute(req: IncomingMessage, res) {
  if (req.method === 'POST') {
    await   createCharRequest.handler(req, res)
  }
}