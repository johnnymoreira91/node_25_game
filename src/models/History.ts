export class History {
  charCode: string;

  constructor(charCode: string, data: Partial<History>) {
    this.charCode = charCode;

    Object.assign(this, data);
  }
}