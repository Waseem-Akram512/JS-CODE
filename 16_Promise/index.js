// console.log('We are learning Promises')

// Promise
// Pending
// Fulfilled
// Rejected

let promise = new Promise((resolve,reject)=> {
    let num = '10'
    if(num === 10){
        resolve('num is a number')
    }else{
        reject('num is not a number')
    }
})

.then((msg)=>console.log(msg)).catch((msg)=>console.log(msg))

// but now a days I use a async await instead of Promise