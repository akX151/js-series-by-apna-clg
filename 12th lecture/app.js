
function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data", dataId);
            resolve("success");
        }, 3000);
    });
}

async function getAllData(){
    console.log("Getting data...");
    await getData(1);
    console.log("Getting data...");
    await getData(2);
    console.log("Getting data...");
    await getData(3);
    console.log("Getting data...");
    await getData(4);
    console.log("Getting data...");
    await getData(5);
    console.log("Getting data...");
    await getData(6);
}








// function api() {
//     return new Promise((reslve, reject) => {
//         setTimeout(() => {
//             console.log("weather data");
//             reslve(200);
//         }, 2000);
//     });
// }


// async function getWeatherData() {
//     await api();    // 1st call
//     await api();
// }










// function asyncFunc1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data1");
//             resolve("success");
//         }, 4000);
//     });
// }

// function asyncFunc2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data2");
//             resolve("success");
//         }, 4000);
//     });
// }

// console.log("fetching data1...");
// asyncFunc1().then((res) => {
//     console.log("fetching data2...");
//     asyncFunc2().then((res) => {});
// });









// const getPromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log("I am Promise");
//         // resolve("success");
//         reject(err)
//     });
// };

// let promise = getPromise();
// promise.then(() => {
//     console.log("Promise fulfilled");
// });

// promise.catch(() => {
//     console.log("Promise rejected");
// });









// let promise = new Promise((resove, reject) => {
//     console.log("I am Promise"); 
// });

// function getData(dataId, getNextData) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data", dataId);
//             resolve("success");
//             if(getNextData) {
//                 getNextData();
//             }
//         }, 5000);
//     });
// }









// function getData(dataId, getNextData) {
//     setTimeout(() => {
//          console.log("data", dataId);

//          if(getNextData) {
//             getNextData();
//          }
//     }, 2000);
   
// };

// getData(1, () => {
//     console.log("Getting data 2...");
//     getData(2, () => {
//         console.log("Getting data 3...");
//         getData(3, () => {
//             console.log("Getting data 4...");
//             getData(4, () => {
//                 console.log("Getting data 5...");
//                 getData(5, () => {
//                     console.log("Getting data 6...");
//                     getData(6);
//                 });
//             });
//         });
//     });
// });









// function sum(a, b){
//     console.log(a+b);
    
// }
// function calculator(a, b, sumCallback) {
//     sumCallback(a, b);
// }

// calculator(1, 2, sum);








// setTimeout(() => {
//     console.log("Hello");
    
// }, 4000);