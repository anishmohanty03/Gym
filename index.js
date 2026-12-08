// Highlight active nav link
function home(){ reset(); document.getElementById("homes").style.color="rgb(25,200,25)"; }
function program(){ reset(); document.getElementById("programs").style.color="rgb(25,200,25)"; }
function plan(){ reset(); document.getElementById("plans").style.color="rgb(25,200,25)"; }
function blog(){ reset(); document.getElementById("blogs").style.color="rgb(25,200,25)"; }
function contact(){ reset(); document.getElementById("contacts").style.color="rgb(25,200,25)"; }

function reset(){
  ["homes","programs","plans","blogs","contacts"]
    .forEach(id => document.getElementById(id).style.color="white");
}

// Contact form validation
function submit(){
  let name = document.getElementById("name");
  let mail = document.getElementById("mail");
  let number = document.getElementById("number");
  let issue = document.getElementById("issue");

  if(name.value === "") alert("Please Enter Name");
  else if(mail.value === "") alert("Please Enter Email");
  else if(number.value === "") alert("Please Enter Phone number");
  else if(issue.value === "") alert("Please Enter Issue");
  else alert("Thanks for Contacting us. We will get back to you soon!");
}

// Mobile nav toggle
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => navLinks.classList.toggle("active"));
});
