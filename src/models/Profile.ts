class Profile {
  charCode: string; 

  constructor(charCode: string, data: Partial<Profile>) {
    this.charCode = charCode;

    Object.assign(this, data);
  }
}

export { Profile };