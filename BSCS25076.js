window.onload = function WELCOME() {
    this.alert("WELCOME");
};


document.getElementById("year").textContent=new Date().getFullYear();
function sendmessage(){

let input=document.getElementById("user-input").value.toLowerCase().trim();
let chatlog = document.getElementById("chat_log");
if(input == "") return ;

let  usermsg = document.createElement("p");
usermsg.textContent="You: "+input;
chatlog.appendChild(usermsg);

 let botreply = getBotResponse(input);

let botmsg = document.createElement("p");
botmsg.textContent="BOT: "+botreply;
chatlog.appendChild(botmsg);
chatlog.scrollTop = chatlog.scrollHeight;


document.getElementById("user-input").value ="";


}
function getBotResponse(input){
    if (input.includes("hello")||input.includes("hi")) {
        return "Hello! How can I help you?";
    }
    else if (input.includes("how are you")) {
        return "I'm just a bot, but i'm doing fine!!!!!!!!!!";
    }
    else if (input.includes("bye")) {
        return "Goodbye!";
        
    }
     else if (input.includes("product")) {
    return "You can view our products on the Products page.";
     }
    else{
        return "Sorry, I didn't understand that????????";
    }
}


function checkStock(id){
    if (id=='in stock') {
        alert("Product is in stock");
        
    }
    else  {
        alert("Product is  not in stock");
    }
}
function validateform()
{
    var name= document.getElementById("name").value;
    var email= document.getElementById("email").value;
    var message= document.getElementById("message").value;
    if (name==""|| email==""||message=="") {
        alert("please fill all fields");
        return false;
    }
    if (email.indexof("@")==-1||email.indexof(".")==-1) {
        alert("please enter valid email");
        return false;
    }
    alert("Form submitted successfully!!!!!!!!")
    return true;
}

