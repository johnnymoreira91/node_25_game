import DatabaseStart from "./db.ts";

export default class HistoryDb extends DatabaseStart {
  constructor() {
    super()
    this.createTable()
  }

  private createTable() {
    const tableHistory = `
      CREATE TABLE IF NOT EXISTS histories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        code TEXT UNIQUE NOT NULL,
        history TEXT NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        deletedAt DATETIME DEFAULT NULL
      )
    `
    this.db.exec(tableHistory);
  }
}