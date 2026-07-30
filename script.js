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

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const totalPages = Math.ceil(menuImages.length / imagesPerPage);

function renderMenuPage(){

    container.innerHTML = "";

    const start = currentPage * imagesPerPage;
    const end = Math.min(start + imagesPerPage, menuImages.length);

    for (let i = start; i < end; i++) {
        const img = document.createElement("img");
        img.src = menuImages[i];
        img.alt = `Menu Page ${i + 1}`;
        img.className = "menu-image";

        img.addEventListener("click", function () {
            modal.style.display = "flex";
            modalImg.src = img.src;
            modalImg.alt = img.alt;
        });

        container.appendChild(img);
    }

    counter.textContent = `Page ${currentPage + 1} of ${Math.ceil(menuImages.length / imagesPerPage)}`;
}

nextBtn.addEventListener("click", function () {
    currentPage++;
    if (currentPage >= totalPages) {
        currentPage = 0;
    }
    renderMenuPage();
});

prevBtn.addEventListener("click", function () {
    currentPage--;
    if (currentPage < 0) {
        currentPage = totalPages - 1;
    }
    renderMenuPage();
});

// Close modal when the (x) is clicked
closeModal.addEventListener("click", function () {
    modal.style.display = "none";
});

// Close modal when clicking outside the image
modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

renderMenuPage();