/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
if(area>0 && area<=10**9){
var result = area / 2;
console.log(result);
}
else{
    console.log("Please input the Value of area  ( 0 < area  <=10^9 ) ")
}




/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if(money>0 && money<=10**9) {
 if (money>=25000){
    console.log("Laptop");
}
 if (money>=10000 && money<25000){
    console.log("Cycle");
}
 if(money<10000){
    console.log("Chocolate");
}
}
else{
    console.log("Please Input The Value of money ( 0 < money <=10^9 ) ")
}






/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here

if (3 < lastDay && lastDay<=30){
    for(var i=1; i<=lastDay; i++){
        if(i % 3 ===0){
            console.log(i + "- medicine");
        }
        else{
        console.log(i + "- rest");
        }
    }
}
else {
    console.log("Please enter the value of lastDay (3 < lastDay <=30)")
}




/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";

//write your code here
var fileExtension = fileName.split('.').pop();
var fileFast = fileName.charAt(0);
if(fileFast === "#"){
    console.log("Store");
}
else if (fileExtension === 'pdf'|| fileExtension === 'docx'){
    console.log("Store")
}
else{
    console.log("Delete")
}






/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
var studentName = student.name;
var studentRoll = student.roll;
var studentDepartment = student.department;
var email = (studentName+studentRoll+"."+studentDepartment+"@ph.ac.bd");
console.log(email.toLocaleLowerCase());








/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

if(startingSalary>0 && startingSalary<=10**6 && experience>0 && experience<=50)
    {
var currentSalary = startingSalary

for(var i=1; i<=experience; i++){
    currentSalary = currentSalary + (currentSalary * 0.05);    
}
console.log(currentSalary.toFixed(2));
    }
else{
    console.log("Please Enter (0 < startingSalary <=10^6) and (0 < experience <=50 )")
}