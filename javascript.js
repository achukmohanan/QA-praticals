// let name = "malayalam"

// function palindrome(n){
//     let num = n.split('').reverse().join('');
//     if(num === n){
//         return "the String is palindrome"
//     }
//   return "the String is not palindrome"
// }
// console.log(palindrome("malayalam"))

// const users =[
// {id: 1, name: "Alice", age: 25},
// { id: 2, name:"Bob", age: 30},
// {id: 3, name: "Charlie", age:28}
// ];
// // console.log(users)

// // BOB-CHARLIE o/p

// let arr = []
// for(let k of users){
//     if(k.name === 'Bob' || k.name === 'Charlie'){
//         arr.push(k.name.toUpperCase())
// // console.log(k.name)
// }
// }
// console.log(arr.join('-'))


// let arr = [0, 1, 1, 2, 3, 5, 8, 13];

// function fib(n){
//     for(let i=0; i<n.length; i++){
//         if(n[i]+n[i+1] !== n[i+2]){
//             return false;
//         }
//     }
//     return true;
// }
// console.log(fib(arr));

// --------------> fatorail Number <---------------

// function fat(n){
//     let result = 1;
    
//     for(let i=1;  i<=n; i++){
        
//         result*=i
//     }
//     return result
// }
// console.log(fat(5))

// ------------------> prime number <-------------



// let n = 8;

// function prime(n){
    
//     if(n<1) return false;
    
//     for(let i=2; i<n; i++){
//         if(n%2===0){
//             return false
//         }
//     }
//     return true
// }

// console.log(prime(n))


// let num = [12,4,5,8,5,5,7,12,2,5];

// for(let i=0; i<num.length; i++){
//     let flag = true;
//     if(num[i] < 1) flag=false;
    
//     for(let j=2; j<=num[i]/2; j++){
//         if(num[i]%j===0){
//             flag=false
//         }
//     }

//     if(flag){
//         console.log(num[i])
//     }
// }


// -------count vowels and consotants ------------

let arr = "super heros are not exists";

let vowels = ['a','e','i','o','u'];

let vocount = 0;
let con = 0;

for(let i=0; i<arr.length; i++){
    
    if(vowels.includes(arr[i]) ){
              
        vocount++;
    }else if(arr[i] !== ' '){
          con++;  
        }

}
console.log("vocount",vocount)
console.log("con",con)


































