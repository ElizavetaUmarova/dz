class Character {
  constructor(race, name, language){
    this.race = race;
    this.name = name; 
    this.language = language;
  }

  speak() {
  console.log(`${this.language} ${this.name}`);
}

}

class Orc extends Character{
  constructor(race, name, language, weapon) {
  super(race, name, language);
  this.weapon = weapon;
}
  hit() {
  console.log(`${this.name} бьёт оружием: ${this.weapon}`);
}

  speak() {
  console.log(`Орк  ${this.name} говорит на языке: ${this.language}`)
}
}

const orc = new Orc('Orc', 'Dobb', 'оркский', 'меч');
orc.speak();       // russian Dobb
orc.hit();         // Dobb бьёт оружием: axe
console.log(orc);

class Elf extends Character {
  constructor(race, name, language, spell) {
    super(race, name, language);
    this.spell = spell;
  }
  
  hit() {
  console.log(`${this.name} бьёт заклинанием: ${this.spell}`);
}

  speak() {
  console.log(`Эльф  ${this.name} говорит на языке: ${this.language}`)
}

}




const elf = new Elf('Elf', 'Troi', 'elvish', 'Alohomora');
elf.speak();     
elf.hit();         
console.log(elf);