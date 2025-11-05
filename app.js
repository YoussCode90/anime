const naruto = document.querySelector(".nar img");
const onePiece = document.querySelector(".one img");
const chosenAnime = document.querySelectorAll(".picture");

//Naruto picture standaard licht.
naruto.style.filter = "brightness(100%)";

//hover effect
onePiece.addEventListener("mouseenter", () => {
    naruto.style.filter = "brightness(60%)";
});

onePiece.addEventListener("mouseleave", () => {
    naruto.style.filter = "brightness(100%)";
});

chosenAnime.forEach(p => {
    p.addEventListener("click", () => {
        alert("Bedankt voor het nakijken");
        window.open("https://www.crunchyroll.com", "_blank");
    });
});