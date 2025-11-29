import { Char } from "./Char.ts";

export class Archer extends Char {
  constructor(name: string) {
    super(
      name,
      "Elf",
      "Archer",
      5,  // strength
      10, // dexterity
      5,  // intelligence
      6,  // wisdom
      6,  // charisma
      10, // agility
      7   // stamina
    );
  }
}