// console.log("Hello World");
// let a=[25,35,65,98,45]
// let pen=10;
// let price=100.5;
// let s=`this string has ${pen} and ${price}`;
// console.log(s);








// function getData(dataId, getNextData){ //2s
//     return new Promise ((resolve,reject) => {
//         setTimeout(() => {
//             console.log("data: ", dataId);
//             resolve("success");
//             if (getNextData){
//                 getNextData();
//         }
//     },5000);
//     });
// }

//Promises Chain


// //Callback Hell
// getData(1,() =>{
//     console.log("getting data2...");
//     getData(2, () =>{
//         console.log("getting data3...");
//         getData(3, () =>{
//             console.log("getting data4...");
//             getData(4);
//         });
//     });
// });

//Promises
// let promise = new Promise((resolve,reject) => {
//     console.log("I am a promise");
//     //resolve(123);
//     //reject(123);
// })

// const getPromise = () => {
//     return new Promise((resolve,reject) => {
//         console.log("I am a promise");
//         //resolve("success");
//         reject("'error occured'");
//     });
// };

// let promise = getPromise();
// promise.then((res) => {
//     console.log("promise fulfilled",res);
// });

// promise.catch((err) => {
//     console.log("promise rejected",err);
// })

// function asyncFunc1(){
//     return new Promise ((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data1");
//             resolve("success");
//         }, 5000);
//     });
// };

// function asyncFunc2(){
//     return new Promise ((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data2");
//             resolve("success");
//         }, 5000);
//     });
// };

// console.log("fetching data1....");
// asyncFunc1().then((res) => {
//     console.log("fetching data2....");
//     asyncFunc2().then(() => {});
// })



