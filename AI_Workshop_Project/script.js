
function register(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let phone=document.getElementById("phone").value;
let topic=document.getElementById("topic").value;

if(name==""||email==""||phone==""||topic==""){
alert("Please fill all fields");
return;
}

if(!email.includes("@")){
alert("Enter valid email");
return;
}

if(phone.length!=10||isNaN(phone)){
alert("Phone must be 10 digits");
return;
}

alert("Registration Successful "+name);
}

function addTask(){

let task=document.getElementById("task").value;

if(task==""){
alert("Enter task first");
return;
}

let li=document.createElement("li");
li.innerHTML=task+" <button onclick='this.parentElement.remove()'>Delete</button>";

document.getElementById("list").appendChild(li);
document.getElementById("task").value="";
}