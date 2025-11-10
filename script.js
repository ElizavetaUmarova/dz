const Character = function(race, name, language){
  this.race = race;
  this.name = name; 
  this.language = language;
  this.isSpeak = false;
};

Character.prototype.speak =  function() {
  this.isSpeak = true;
  console.log(`${this.language} ${this.name}`);
};

const Orc = function(name, language, weapon) {
  // вызываем конструктор Character и пробрасываем race='orc'
  Character.call(this, 'orc', name, language);
  this.weapon = weapon;
};

// унаследовать методы через прототипное наследование
Orc.prototype = Object.create(Character.prototype);
Orc.prototype.constructor = Orc;

// Метод удара только у Орка:
Orc.prototype.hit = function() {
  console.log(`${this.name} бьёт оружием: ${this.weapon}`);
};

const orc = new Orc('Dobb', 'russian', 'axe');
orc.speak();       // russian Dobb
orc.hit();         // Dobb бьёт оружием: axe
console.log(orc);

const Elf = function(name, language, spell) {
  Character.call(this, 'Elf', name, language);
  this.spell = spell;
};

Elf.prototype = Object.create(Character.prototype);
Elf.prototype.constructor = Elf;
Elf.prototype.hit = function() {
  console.log(`${this.name} бьёт заклинанием: ${this.spell}`);
};

const elf = new Elf('Troi', 'elvish', 'Alohomora');
elf.speak();     
elf.hit();         
console.log(elf);




