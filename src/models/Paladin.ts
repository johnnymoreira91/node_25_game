import { Char } from "./Char.ts";

export class Paladin extends Char {
  constructor(name: string) {
    super(
      name,
      "Human",
      "Paladin",
      8,  // strength
      5,  // dexterity
      6,  // intelligence
      10, // wisdom
      8,  // charisma
      5,  // agility
      10  // stamina
    );
  }
}