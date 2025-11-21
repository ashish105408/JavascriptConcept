const p1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve('Promise 1 resolved');
//   }, 1000);

  setTimeout(() => {
    reject('Promise 1 rejected');
  }, 1000);
});

const p2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve('Promise 2 resolved');
//   }, 2000);

  setTimeout(() => {
    reject('Promise 2 rejected');
  }, 2000);
});

const p3 = new Promise((resolve, reject) => {
    // setTimeout(() =>{
    //     resolve('Promise 3 resolved');
    // }, 3000);

    setTimeout(() => {
        reject('Promise 3 rejected');
    }, 3000);
});

Promise.any([p1, p2, p3])
  .then((results) => {
    console.log('promises resolved:', results);
  })
  .catch((error) => {
    console.error('promises rejected:', error);
  });

