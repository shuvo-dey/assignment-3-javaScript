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
    console.log("Please Enter (0 < startingSalary <=10^9) and (0 < experience <=50 )")
}