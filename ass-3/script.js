function validateForm(){

let username = document.getElementById("username").value.trim();
let email = document.getElementById("email").value.trim();
let phone = document.getElementById("phone").value.trim();
let password = document.getElementById("password").value;
let confirm = document.getElementById("confirm").value;

// Empty validation
if(username=="" || email=="" || phone=="" || password=="" || confirm==""){
    alert("Fields cannot be empty");
    return;
}

// Phone validation
let phonePattern=/^[0-9]{10}$/;
if(!phonePattern.test(phone)){
    alert("Phone must be 10 digits");
    return;
}

// Password validation
let passPattern=/^(?=.*[A-Z])(?=.*[0-9])(?=.*[&$#@]).{7,}$/;
if(!passPattern.test(password)){
    alert("Password not strong");
    return;
}

// Confirm password
if(password!=confirm){
    alert("Passwords do not match");
    return;
}

// Email validation
let emailPattern=/^[a-zA-Z]+@[a-zA-Z]{3}\.[a-zA-Z]{2,3}$/;
if(!emailPattern.test(email)){
    alert("Invalid email");
    return;
}

// DOM Manipulation
document.getElementById("msg").innerHTML="Registration Successful";
document.getElementById("msg").style.color="green";

// Add text node
let text=document.createTextNode(" Welcome!");
document.getElementById("msg").appendChild(text);

}

// Change image
document.getElementById("changeImg").onclick=function(){
document.getElementById("image").src="https://via.placeholder.com/200";
}

// Delete node
document.getElementById("deleteNode").onclick=function(){
let node=document.getElementById("title");
node.parentNode.removeChild(node);
}

// jQuery operations
$(document).ready(function(){

$("#submitBtn").click(function(){
$(this).text("Submitted"); // change button text
});

$("body").css("background-image","url('https://images.unsplash.com/photo-1523580846011-d3a5bc25702b')");

$("#submitBtn").attr("title","Click to register");

$("#submitBtn").click(function(){
let name=$("#username").val();
console.log("Form data:",name);
});

});
