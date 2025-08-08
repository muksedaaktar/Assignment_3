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