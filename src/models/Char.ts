import { randomUUID } from "node:crypto";
import { DatabaseStart } from "../database/db.ts";

export class Char extends DatabaseStart {
  code: string;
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
    super();
    this.code = randomUUID();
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

  save() {
    const sql = `
      INSERT INTO chars 
      (code, name, race, charClass, strength, dexterity, intelligence, wisdom, charisma, agility, stamina)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const result = this.db.prepare(sql).run(
      this.code,
      this.name,
      this.race,
      this.charClass,
      this.strength,
      this.dexterity,
      this.intelligence,
      this.wisdom,
      this.charisma,
      this.agility,
      this.stamina
    );

    console.log(`Char "${this.name}" foi salvo no banco.`);
    return result;
  }

  attributes() {
    const attrs = {
      code: this.code,
      strength: this.strength,
      dexterity: this.dexterity,
      intelligence: this.intelligence,
      wisdom: this.wisdom,
      charisma: this.charisma,
      agility: this.agility,
      stamina: this.stamina,
    };

    console.log("Atributos do personagem:");
    Object.entries(attrs).forEach(([key, value]) => {
      console.log(`${key}: ${value}`);
    });

    return attrs;
  }
}
