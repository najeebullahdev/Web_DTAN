function toggleImage() {
    const imageBox = document.getElementById("imageBox");
    imageBox.style.display = imageBox.style.display === "none" ? "block" : "none";
}

function toggleParagraphs() {
    const paragraphBox = document.getElementById("paragraphBox");
    paragraphBox.style.display = paragraphBox.style.display === "none" ? "block" : "none";
}

document.querySelectorAll(".hover-paragraph").forEach(paragraph => {
    paragraph.addEventListener("mouseenter", function () {
        this.classList.add("hover-active");
    });
    paragraph.addEventListener("mouseleave", function () {
        this.classList.remove("hover-active");
    });
});