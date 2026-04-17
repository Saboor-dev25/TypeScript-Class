"use strict";
// let user_name : string = "Abdus Saboor"
// console.log(user_name)
// let age : number = 18;
// console.log(age)
// let isadult : boolean = true;
// console.log(isadult)
// age = 17
// console.log(age)
// let names : string [] = ['saboor', 'maaz','aashir','ayan']
// let nums : number [] = [25,54,36,45,78]
// console.log('These are the names:',names)
// console.log('These are the numbers :',nums)
// let my_funct = () : void => {
// console.log("Hell naww !! Typescript function")
// }
// my_funct()
// for (let i : number = 0 ; i <=10 ; i ++){
//     let msg : string = ` ${i}: I found something!!!!!!!!!!`
//     console.log(msg)
// }
let name_funct = (name, age, amount) => {
    let arr = [name, age, amount];
    return arr;
};
let user = name_funct("abdus saboor", '18', '850000');
console.log(user);
let cal_function = (a, b) => {
    let sum = a + b;
    return sum;
};
let ans = cal_function(254, 654);
console.log(ans);
