import { Char } from "./Char.ts";

export class Rogue extends Char {
  constructor(name: string) {
    super(
      name,
      "Elf",
      "Rogue",
      4,  // strength
      10, // dexterity
      6,  // intelligence
      5,  // wisdom
      7,  // charisma
      10, // agility
      6   // stamina
    );
  }
}