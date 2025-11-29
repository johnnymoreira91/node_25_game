import { DatabaseSync } from 'node:sqlite'

export default class DatabaseStart {
  protected db: DatabaseSync
  constructor() {
    this.db = new DatabaseSync(':memory:')
  }
}

