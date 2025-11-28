function race(promises) {
  return new Promise((resolve, reject) => {
    // Для каждого промиса делаем then и catch
    for (const p of promises) {
      // Здесь используем Promise.resolve(p), чтобы обработать даже если на входе не Promise
      Promise.resolve(p).then(resolve, reject);
    }
  });
}

const p1 = new Promise(resolve => setTimeout(() => resolve('first'), 100));
const p2 = new Promise((_, reject) => setTimeout(() => reject('fail'), 50));
const p3 = new Promise(resolve => setTimeout(() => resolve('third'), 70));

race([p1, p2, p3])
  .then(result => console.log('Resolved with:', result))
  .catch(error => console.log('Rejected with:', error));