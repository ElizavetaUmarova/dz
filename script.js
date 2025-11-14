//Первый вариант через async 
async function getProduct() {
  try {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon/ditto');
    // Код дальше не выполняется, пока fetch не завершится
    const data = await response.json();
    // Здесь data — уже готовый объект с данными товара
    console.log(data);
    const abilities = data.abilities;
    const abilityUrl = abilities[0].ability.url;
    console.log(abilityUrl);
     // Делаем второй запрос
    const abilityResponse = await fetch(abilityUrl);
    const abilityData = await abilityResponse.json();
    console.log(abilityData);

    const effectEntry = abilityData.effect_entries.find(entry => entry.language.name === 'en');
    if (effectEntry) {
      console.log(effectEntry.effect);
    } else {
      console.log('Описание на английском не найдено');
    }
    } catch(error) {
      console.error('Ошибка:', error);
  }
}
getProduct();



//Второй вариант с then и функцией проверки 
function getData(url, errorMessage) {
  return fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(errorMessage);
      }
      return response.json();
    });
}

getData('https://pokeapi.co/api/v2/pokemon/ditto', 'Error')
    .then(({ abilities }) => {
    return getData(abilities[0].ability.url, 'Error');
  })
    .then(data => {
    console.log(data);
     const effectEntry = data.effect_entries.find(entry => entry.language.name === 'en');
    if (effectEntry) {
      console.log(effectEntry.effect);
    } else {
      console.log('Описание на английском не найдено');
    }
  })
  .catch(error => {
    console.error('Ошибка:', error);
  }); 
