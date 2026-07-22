// Menu pages pagination 
const menuImages = [
    "assets/menu/menuPage1.jpg",
    "assets/menu/menuPage2.jpg",
    "assets/menu/menuPage3.jpg",
    "assets/menu/menuPage4.jpg",
    "assets/menu/menuPage5.jpg"
];

let currentPage = 0; 
const imagesPerPage = 2;

const container = document.getElementById("menu-container");
const counter = document.getElementById("pageCounter");

function renderPage(){

    container.innerHTML = "";

    const start = currentPage * imagesPerPage;
    const end = Math.min(start + imagesPerPage, menuImages.length);

    for (let i = start; i < end; i++) {
        const img = document.createElement("img");
        img.src = menuImages[i];
        img.alt = `Menu Page ${i + 1}`;
        img.className = "menu-image";

        container.appendChild(img);
    }

    counter.textContent = `Page ${currentPage + 1} of ${Math.ceil(menuImages.length / imagesPerPage)}`;
}

renderPage();

nextBtn.onClick = function() {
    if(currentPage < Math.ceil(menuImages.length/2)-1) {
        currentPage++;
        renderPage();
    }
}

prevBtn.onClick = function() {
    if (currentPage > 0) {
        currentPage--;
        renderPage();
    }
}