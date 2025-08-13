// ---------------Q1[1]---------------
// var num1 =   Number(prompt("Enter a number"))
// var num2 =   Number(prompt("Enter a number"))
// if(num1 == num2){
//     console.log("Both numbers are same")
// }
// else{
//     console.log("Not same")
// }





// ---------------Q1[2]---------------
// var age = Number(prompt("Enter your age"))
// if (age >= 18){
//     console.log("You are eligible")
// }
// else{
//     console.log("Not eligible sorry")
// }





// ---------------Q2[1]---------------
// var marks = Number(prompt("Enter your marks"))
// if(marks >= 80 && marks <= 100){
//     console.log("A grade")
// }  
// else if(marks >= 60 && marks <= 79){
//     console.log("B grade")
// }
// else if(marks >= 40 && marks <= 59){
//     console.log("C grade")
// }
// else if(marks < 40 && marks >=0){
//     console.log("Failed")
// }
// else{
//     console.log("Enter correct marks")
// }








// ---------------Q2[2]---------------
// var marks = Number(prompt("Enter your marks"))
// if(marks >= 91 && marks <= 100){
//     console.log("Excellent")
// }
// else if(marks >= 70 && marks <= 90 ){
//     console.log("good")
// }
// else if(marks <=60 && marks >= 0){
//     console.log("Needs improvement")
// }
// else{
//     console.log("Enter correct marks")
// }





// ---------------Q3---------------
// var arr = ["mango", "banana","grapes","apple","orange"]
// console.log(arr[0])
// console.log(arr[4])





// ---------------Q4---------------
// var myArr = ["mango", "banana","grapes","apple","orange"]
// myArr.push("pineapple")
// console.log(myArr)
// myArr.pop()
// console.log(myArr)
// myArr.unshift("Kiwi")
// console.log(myArr)
// myArr.shift()
// console.log(myArr)
// myArr.splice(2,1,"Watermelon")
// console.log(myArr)
// var newArr = myArr.slice(1,2)
// console.log(newArr)
// console.log(myArr)







// ---------------Q5---------------
// for(let i = 10; i >= 0 ; i--){
//     console.log("5 x " + i + " = " + 5*i)
// }
var checkArr = [2,3,1,3,4,5,7,8,9,6,433,212,23,24,45,56,57,5]
var target = 5
for(let i = 0; i < checkArr.length - 1; i++){
    if(checkArr[i] === target){
        console.log("target found at index " + i)
        break
    }
} 