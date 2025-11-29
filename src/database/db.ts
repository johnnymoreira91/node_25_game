import { DatabaseSync } from 'node:sqlite'

class DatabaseStart {
  protected db: DatabaseSync
  constructor() {
    this.db = new DatabaseSync(':memory:')
    this.createTable()
  }

  private createTable() {
    const tableChar = `
    CREATE TABLE IF NOT EXISTS chars (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      race TEXT NOT NULL,
      charClass TEXT NOT NULL,
      strength INTEGER NOT NULL,
      dexterity INTEGER NOT NULL,
      intelligence INTEGER NOT NULL,
      wisdom INTEGER NOT NULL,
      charisma INTEGER NOT NULL,
      agility INTEGER NOT NULL,
      stamina INTEGER NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      deletedAt DATETIME DEFAULT NULL
    );
  `;

    this.db.exec(tableChar);
  }
}

export {
  DatabaseStart
}
