export class Char {
  name: string;
  race: string;
  charClass: string;
  strength: number;
  dexterity: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
  agility: number;
  stamina: number;

  constructor(
    name: string,
    race: string,
    charClass: string,
    strength: number,
    dexterity: number,
    intelligence: number,
    wisdom: number,
    charisma: number,
    agility: number,
    stamina: number
  ) {
    this.name = name;
    this.race = race;
    this.charClass = charClass;
    this.strength = strength;
    this.dexterity = dexterity;
    this.intelligence = intelligence;
    this.wisdom = wisdom;
    this.charisma = charisma;
    this.agility = agility;
    this.stamina = stamina;
  }

  save(char: Char) {
    console.log(`Char: ${char.name} foi salvo`);
  }
}
