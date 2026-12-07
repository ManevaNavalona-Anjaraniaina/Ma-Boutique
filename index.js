// let tete = document.querySelector('.tete');

// window.addEventListener('scroll', function () {
//     if (window.scrollY > 100) {
//         tete.style.height = '40px';
//     } else {
//         tete.style.height = '60px';
//     }
// })

const closeMenu = document.getElementById('close-menu');
const menu = document.querySelector('.menu');
const menuBtn = document.getElementById('menu-btn');

closeMenu.addEventListener('click', function () {
    menu.style.visibility = "hidden";
    closeMenu.style.visibility = "hidden";
})
menuBtn.addEventListener('click', function () {
    menu.style.visibility = 'visible';
    closeMenu.style.visibility = 'visible';
})


const myform = document.getElementById('myform');

myform.addEventListener('submit', function (e) {
    const userName = document.getElementById('username');
    const nameRegex = /^[a-zA-Z-_\s]+$/;
    const userMail = document.getElementById('useremail');
    const userNumber = document.getElementById('usernumber');
    const numberRegex = /^[0-9\s]+$/;
    if (userName.value.trim() == "") {
        const error = document.querySelector('.error')
        error.innerHTML = "Entrez votre nom s'il vous plait!";
        error.classList.add('error');
        e.preventDefault();
    }
    else if (nameRegex.test(userName.value) == false) {
        const error = document.querySelector('.error');
        error.innerHTML = "Le nom ne doit contenir ni des chiffres ni des caractèes spéciaux!";
        error.classList.add('error');
        e.preventDefault();
    }
    else {
        const error = document.querySelector('.error');
        error.textContent = "";
    }

    if (userMail.value.trim() == "") {
        const error = document.querySelector('.mailError');
        error.innerHTML = "Vous avez oublié votre adresse e-mail!";
        error.classList.add('error');
        e.preventDefault();
    }
    else {
        const error = document.querySelector('.mailError');
        error.textContent = "";
    }

    if (userNumber.value.trim() == "") {
        const error = document.querySelector('.numberError');
        error.innerHTML = "N'oubliez pas votre nom!";
        error.classList.add('error');
    }

})