const NavLink = document.querySelectorAll('header .navbar a');
const LogoLink = document.querySelector('.logo');
const MenuIcon = document.querySelector('#menu-icon');
const NavBar = document.querySelector('header nav');

MenuIcon.addEventListener('click', () => {
    MenuIcon.classList.toggle('bx-x');
    NavBar.classList.toggle('active');
});

const ActivePage = () => {
    NavLink.forEach(link => {
        link.classList.remove('active');
    });
    MenuIcon.classList.remove('bx-x');
    NavBar.classList.remove('active');
}

NavLink.forEach((link, idx) => {
    link.addEventListener('click', () => {
        if(!link.classList.contains('active')){
            ActivePage();
            link.classList.add('active');
        }
    });
});

LogoLink.addEventListener('click', () => {
    if(!NavLink[0].classList.contains('active')){
        ActivePage();
        NavLink[0].classList.add('active');
    }
});