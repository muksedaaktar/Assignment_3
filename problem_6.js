//**Problem 06 :  (Current Salary )  */
var experience = 3;
var startingSalary = 15000;
//write your code here
var growthRate= 0.05;
var currentSalary= startingSalary* Math.pow(1+growthRate,experience);
console.log(currentSalary.toFixed(2));