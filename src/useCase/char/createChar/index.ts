import { CreateCharRequest } from "./createCharRequest.ts";
import { CreateCharUseCase } from "./createCharUseCase.ts";

const createCharUseCase = new CreateCharUseCase()
const createCharRequest = new CreateCharRequest(createCharUseCase)

export {
  createCharRequest,
  createCharUseCase
}