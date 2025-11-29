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

  save(db: any) {
    const sql = `
      INSERT INTO chars 
      (name, race, charClass, strength, dexterity, intelligence, wisdom, charisma, agility, stamina)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.prepare(sql).run(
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
  }

  attributs() {
    console.log("Atributos do personagem:");
    console.log(`Força: ${this.strength}`);
    console.log(`Destreza: ${this.dexterity}`);
    console.log(`Inteligência: ${this.intelligence}`);
    console.log(`Sabedoria: ${this.wisdom}`);
    console.log(`Carisma: ${this.charisma}`);
    console.log(`Agilidade: ${this.agility}`);
    console.log(`Stamina: ${this.stamina}`);
  }
}
