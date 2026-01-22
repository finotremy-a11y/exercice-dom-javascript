console.log("Fonctionalite 1 :")
const footer = document.querySelector("footer");
let nbclick = 0;
const cliquefooter = footer.addEventListener("click", function(){
  nbclick = nbclick + 1
  console.log("clique", nbclick)
});


//Fonctionalite 2 ://
const menuderoulant = document.querySelector(".navbar-toggler");
const idnavbar = document.getElementById("navbarHeader"); 
menuderoulant.addEventListener("click", function(){
  idnavbar.classList.toggle("collapse");
})


//Fonctionalite 3 ://
const card = document.getElementsByClassName("card")[0];
const editbutton = card.getElementsByTagName("button")[1];
const redtext = editbutton.addEventListener("click", function(){
  const texte = card.querySelector("p");
  texte.style.color = "red";
});


//Fonctionalite 4 ://
const secondCard = document.getElementsByClassName("card")[1];
const secondeditbutton = secondCard.getElementsByTagName("button")[1];
const secondtexte = secondCard.querySelector("p");
const greentext = secondeditbutton.addEventListener("click", function(){
  if (secondtexte.style.color === "green") {
    secondtexte.style.color = "";}
  else {secondtexte.style.color = "green";}
});


//Fonctionalite 5 ://
const navbar = document.querySelector("header");
const stylebootstrap = document.querySelector("link");
const doubleclick = navbar.addEventListener("dblclick", function(){
  if (stylebootstrap.disabled === true) {
    stylebootstrap.disabled = false;}
  else {stylebootstrap.disabled = true;}
});


//Fonctionalite 6 ://
const cards = document.getElementsByClassName("card");

for (let i = 0; i < cards.length; i++) {
const allcard = cards[i];
const buttonview = allcard.getElementsByTagName("button")[0];
const imagecard = allcard.querySelector("img");
const textcard = allcard.querySelector("p");

buttonview.addEventListener("mouseover", function(){
  textcard.classList.toggle("collapse");
  if (imagecard.style.width === "20%") {
    imagecard.style.width = "";}
  else {imagecard.style.width = "20%"}
});
}


//Fonctionalite 7 ://
const boutonnext = document.querySelector(".btn-secondary");
const cardconteiner = document.querySelector(".album .row");
boutonnext.addEventListener("click", function(){
  const carte = document.getElementsByClassName("card");
  const lastcarte = carte[carte.length - 1];
cardconteiner.insertBefore(lastcarte, cardconteiner.firstChild)
});


//Fonctionalite 8 ://
const boutonprecedent = document.querySelector(".btn-primary");
const cardconteinertwo = document.querySelector(".album .row");
boutonprecedent.addEventListener("click", function(event){
  event.preventDefault();
  const cartetwo = document.getElementsByClassName("card");
  const firstcard = cartetwo[0];
  cardconteinertwo.appendChild(firstcard);
});


//Fonctionalite 9 ://
const logo = document.querySelector(".navbar-brand strong");
logo.setAttribute("tabindex", "0");
logo.addEventListener("keypress", function(event){
  console.log(event.key);
  document.body.className = "";

  if (event.key === "a"){
    document.body.classList.add("col-4")}
  else if (event.key === "y"){
    document.body.classList.add("col-4")
    document.body.classList.add("offset-md-4")
  }
  else if (event.key === "p"){
    document.body.classList.add("col-4")
    document.body.classList.add("offset-md-8");
  }
  else if (event.key === "b"){
  }
})
