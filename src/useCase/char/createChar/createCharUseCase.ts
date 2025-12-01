import { Mage } from "../../../models/Mage.ts";

export class CreateCharUseCase {
  constructor() {}

  async execute(body: any) {
    if (body.type === 'MAGE') {
      return new Mage(body.name)
    }
  }
}