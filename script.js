function rollDice(type) {
  // Сопоставление типа многогранника с количеством граней
  const diceTypes = {
    D4: 4,
    D6: 6,
    D8: 8,
    D10: 10,
    D12: 12,
    D16: 16,
    D20: 20,
  };

  const sides = diceTypes[type.toUpperCase()];
  if (!sides) {
   console.log('Недопустимый тип дайса. Доступные варианты: D4, D6, D8, D10, D12, D16, D20');
  }

  // Генерация числа от 1 до sides включительно
  return Math.floor(Math.random() * sides) + 1;
}
