// const smartPhones1 = {
//     name: 'iPhone --16',
//     price: 300000,
//     camera: '40 MP',
//     ram: '8GB',
//     rom: '128GB',
//     battery: '1000 MAH'
// }

// Spread Operator

// const smartPhones2 = {...smartPhones1,name:'Galaxy S24 Ultra'}
// console.log('smart phone 2 wala ha ye ',smartPhones2);

// Distructuring

const smartPhones1 = {
    name: 'iPhone --16',
    price: 300000,
    camera: '40 MP',
    ram: '8GB',
    rom: '128GB',
    battery: '1000 MAH'
}

const {name,price,camera,battery} = smartPhones1;
console.log(name,price,camera,battery);