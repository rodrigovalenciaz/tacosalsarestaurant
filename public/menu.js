var menuPages = [
    { name: 'Combination Plates', src: '/assets/menu/menuPage1.jpg', alt: 'Menu page 1: combination plates'},
    { name: 'Daily Specials', src: '/assets/menu/menuPage2.jpg', alt: 'Menu page 2: daily specials'},
    { name: 'Super Combo', src: '/assets/menu/menuPage3.jpg', alt: 'Menu page 3: super combo'},
    { name: 'Menu', src: '/assets/menu/menuPage4.jpg', alt: 'Menu page 4: menu'},
    { name: 'Menu', src: '/assets/menu/menuPage5.jpg', alt: 'Menu page 5: menu'}
];

var menuIndex = 0;
var menuStarted = false;

menuPages.forEach( function (p, i) {
    var b = document.createElement('button');
    b.className = 'btn alt';
    b.textContent = p.name;
    b.onlick = function () { showMenuPage(i); };
    $('#menuTabs').append(b);
});

function showMenuPage(i) {
    menuIndex = (i + menuPages.length) % menuPages.length; //wraps around at both ends
    var p = menuPages[menuIndex];

    $('#menuImg').src = p.src;
    $('#menuImg').alt = p.alt;
    $('#menuLink').href = p.src;
    $('#menuCount').textContent = 'Page ' + (menuIndex + 1) + ' of ' + menuPages.length;

    $('#menuTabs').querySelectorAll('button').forEach(function (b, n) {
        b.classList.toggle('on', n === menuIndex);
    });
}

$('#menuImg').onload = function () {
    new Image().src = menuPages[(menuIndex + 1) % menuPages.length].src;
};

$('#menuPrev').onclick = function () {
    showMenuPage(menuIndex - 1);
};
$('#menuNext').onclick = function () {
    showMenuPage(menuIndex + 1);
};

// Swipe feature on a phone
var touchX = null;
$('#menuLink').addEventListener('touchstart', function (e) {
    touchX = e.touches[0].clientX;
});
$('#menuLink').addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50 ) showMenuPage(menuIndex + ( dx < 0 ? 1 : -1 ));
    touchX = null;
});

function openMenu() {
    if (menuStarted) return;
    menuStarted = true;
    showMenuPage(0);
}