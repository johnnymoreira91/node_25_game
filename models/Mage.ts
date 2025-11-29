import { Char } from "./Char.ts";

export class Mage extends Char {
  constructor(name: string) {
    super(
      name,
      3,   // strength
      5,   // dexterity
      10,  // intelligence
      8,   // wisdom
      6,   // charisma
      4,   // agility
      5    // stamina
    );
  }
}
