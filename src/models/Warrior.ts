import { Char } from "./Char.ts";

export class Warrior extends Char {
  constructor(name: string, race = 'Human') {
    super(
      name,
      race,
      'Warrior',
      10,   // strength
      5,   // dexterity
      15,  // intelligence
      8,   // wisdom
      6,   // charisma
      8,   // agility
      3    // stamina
    );
  }
}