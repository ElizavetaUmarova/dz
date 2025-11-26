function getData() {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => resolve(position),   // если успешно
      (error) => reject(error)           // если ошибка
    );
  });
}

getData()
  .then((position) => {
    console.log('Широта:', position.coords.latitude);
    console.log('Долгота:', position.coords.longitude);
  })
  .catch((error) => console.error(error));