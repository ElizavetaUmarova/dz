const arr = [
  { id: 1, name: "Вася" },
  { id: 2, name: "Петя" },
  { id: 1, name: "Вася" },
];

const seenIds = new Set();
const unique = arr.filter(obj => {
  if (seenIds.has(obj.id)) {
    return false;
  }
  seenIds.add(obj.id);
  return true;
});

console.log(unique);