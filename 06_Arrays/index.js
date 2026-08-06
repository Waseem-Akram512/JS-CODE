// let arr = ['Waseem',100,7,5,3,'@'];
// console.log(arr);
// console.log(arr[3]);
// console.log(arr[0]);

// for(let i=0; i<arr.length;i++){
//     console.log(arr[i]);
// };

// array methods
// push
// let arr = ['Waseem',100,7,5,3,'@'];
// arr.push('Umar Hayat',200,2)
// console.log(arr);

// pop()
// let arr = ['Waseem', 100, 7, 5, 3, '@'];
// arr.pop();
// console.log(arr)

// shift()
// let arr = ['Waseem',100,7,5,3,'@'];
// arr.shift();
// console.log(arr);

// unshift()
// let arr = ['Waseem',100,7,5,3,'@'];
// arr.unshift(0,'#')
// console.log(arr)

// length
// let arr = ['Waseem',100,7,5,3,'@'];
// console.log(arr.length);

// find()
// let arr = [0, 2, 1,4];
// let found = arr.find((el) => el > 3);
// console.log(found)

// includes()
// let arr = [0, 2, 1,4];
// console.log(arr.includes(4));

// concat()
// let arr1 = [0, 2, 1,4];
// let arr2 = [3,5,7,8,6];
// let arr3 = [3,5,7,8,6,9];
// let merges = arr1.concat(arr2,arr3);
// console.log(merges);

// join()
// let arr = ["Apple","Banana","Orange"];
// let joins = arr.join("-");
// console.log(joins);

// splice()
// let arr = [100,7,5,3];
// let splices = arr.splice(100,5,"Imran");
// console.log(arr);

// slice()
// let arr = [100,7,5,3];
// let slices = arr.slice(0,2);
// console.log(slices);

// sort()
// let arr = [3,1,4,2];
// // arr.sort((a,b)=>b-a);   
// // console.log(arr);
// arr.sort((a,b)=>a-b);   
// console.log(arr);

// findIndex()
// let arr = [5, 9, 4, 14];
// let index = arr.findIndex((el) => el > 10);
// console.log(index);

  // from()
// let str = "Waseem";
// let arr = Array.from(str);
// console.log(arr);

// isArray();
// console.log(Array.isArray([2,6,5,3]));
// console.log(Array.isArray("hello"));

  // High Order Array Methods
// map();
// let arr = [1,2,3,4,5,8,7];
// let doubled = arr.map((el) => el * 2);
// console.log(doubled);  

// filter()
// let arr = [1,2,3,4,5,8,7];
// let even = arr.filter((el) => el % 2 === 0);
// console.log(even);

// reduce()
// let arr = [1,2,3,4,5];
// let sum = arr.reduce((prev,el)=> prev + el);
// console.log(sum);