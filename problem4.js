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