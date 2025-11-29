import { randomUUID } from "node:crypto";
import HistoryDb from "../database/historyDb.ts";

type CreationHistory = {
  history: string;
};

export class History extends HistoryDb {
  charCode: string;
  history: string;
  code?: string

  constructor(charCode: string, data: CreationHistory) {
    super()
    this.charCode = charCode;
    this.history = data.history;
    this.code = randomUUID()

    Object.assign(this, data);
  }

  getHistory() {
    console.log(this.history)
    return this.history
  }
}