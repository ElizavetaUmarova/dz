// 1. Создаем объект запроса:
const xhr = new XMLHttpRequest();

//Открываем соединение (GET-запрос на файл damage.json)
xhr.open('GET', 'https://pokeapi.co/api/v2/pokemon/ditto');
//  Отправляем запрос:
xhr.send();

// Подписываемся на событие:
xhr.addEventListener('load', function() {

    const data = JSON.parse(this.responseText);
    console.log(data);

     const abilities = data.abilities;

   // Достаём url первой ability
  const abilityUrl = abilities[0].ability.url;

  // Делаем второй запрос по этому url
  const xhr2 = new XMLHttpRequest();
  xhr2.open('GET', abilityUrl);
  xhr2.send();

  xhr2.addEventListener('load', function() {
    const abilityData = JSON.parse(this.responseText);

    // Описания abilities находятся в поле effect_entries
    // Ищем описание на английском языке
    const effectEntry = abilityData.effect_entries.find(entry => entry.language.name === 'en');
    if (effectEntry) {
      console.log(effectEntry.effect);
    } else {
      console.log('Описание на английском не найдено');
    }
  });
});




