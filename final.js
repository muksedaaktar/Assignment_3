/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here

var getAsset=area/2;
console.log(getAsset);




/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here

if(money>=25000){
    console.log('Laptop');
}
else if(money>=10000){
    console.log('Cycle');
}
else{
    console.log('Chocolate');
}




/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
for(var day=1; day<=lastDay;day++){
    if(day%3==0){
        console.log(`${day} - medicine`);
}
else{
    console.log(`${day} - rest`);
}
}




/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
if(fileName== "#exp.mp4"){
    console.log('Store');
}
else if(fileName== "result.pdf"){
    console.log('Store');
}
else if(fileName== "data.docx"){
    console.log('Store');
}
else{
  console.log('Delete');  
}





/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here

student["domain"]= "@ph.ac.bd";
// console.log(student);
// var keys=Object.keys(student);
var values=Object.values(student);
// console.log(values);
// console.log(values.join(""));
var email=student.name + student.roll + "." +student.department + student.domain;
console.log(email);




//**Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var growthRate= 0.05;
var currentSalary= startingSalary* Math.pow(1+growthRate,experience);
console.log(currentSalary.toFixed(2));