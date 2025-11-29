// import { DatabaseSync } from 'node:sqlite'

import { Mage } from "./models/Mage.ts";
import { createTable, db } from './database/db.ts'

createTable()

const johnny = new Mage('Johnny')
johnny.save(db)
johnny.attributs()

// const db = new DatabaseSync(':memory:')

// db.exec(`create table if not exists records(
//     id integer primary key autoincrement,
//     name text not null
//   )`)

// db.exec(`INSERT INTO records(name) values ('Johnny')`)
// const allRecords = db.prepare('select * from records').all()

// console.log(allRecords)

