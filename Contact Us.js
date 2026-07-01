// Validasi Form
function validateForm(){
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let message=document.getElementById("message").value;

    if(name=="" || email=="" || message==""){
        alert("Please complete all fields!");
        return false;
    }

    alert("Thank you for contacting Formula 1 Hub");
    return true;
}
// Jam Digital
function updateClock() {
    let now=new Date();
    document.getElementById("clock").innerHTML=now.toLocaleTimeString();
}

setInterval(updateClock,1000);