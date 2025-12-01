import { IncomingMessage, ServerResponse } from "node:http";
import { CreateCharUseCase } from "./createCharUseCase.ts";
import { once } from "node:events";

export class CreateCharRequest {
   private readonly useCase: CreateCharUseCase;

  constructor(useCase: CreateCharUseCase) {
    this.useCase = useCase
   }

  async handler(req: IncomingMessage, res: ServerResponse) {
    res.writeHead(200, { 'Content-Type': 'application/json' }); 
    // @ts-ignore
    const body = JSON.parse(await once(req, 'data'))
    console.log(body, 'BODYY')
    try {
      const response = await this.useCase.execute(body)
      console.log(response)
      return res.end(JSON.stringify(response))
    } catch (error) {
      throw new Error(error)
    }
  }
}