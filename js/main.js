/*=============== MOSTRAR MENÚ ===============*/
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close')

/* Mostrar menú */
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu')
    })
}

/* Ocultar menú */
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    })
}

/*=============== QUITAR MENÚ EN MÓVIL ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () => {
    const navMenu = document.getElementById('nav-menu')
    // Cuando hacemos clic en cada nav__link se elimina la clase show-menu
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== CAMBIAR FONDO DEL HEADER ===============*/
const bgHeader = () => {
    const header = document.getElementById('header')
    // Agrega la clase .bg-header si el scroll vertical es mayor a 50
    this.scrollY >= 50 ? header.classList.add('bg-header')
        : header.classList.remove('bg-header')
}
window.addEventListener('scroll', bgHeader)
bgHeader()

/*=============== SWIPER SERVICIOS ===============*/
const swiperServices = new Swiper('.services__swiper', {
    loop: true,
    grabCursor: true,
    spaceBetween: 24,
    slidesPerView: 'auto',

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
})

/*=============== MOSTRAR BOTÓN SUBIR ===============*/
const scrollUp = () => {
    const scrollUp = document.getElementById('scroll-up')
    // Agrega la clase .show-scroll si el scroll es mayor a 350
    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
        : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)
scrollUp()

/*=============== ACTIVAR LINK SEGÚN LA SECCIÓN ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
    const scrollY = window.scrollY

    sections.forEach(section => {
        const id = section.id, // id de cada sección
            top = section.offsetTop - 50, // distancia desde la parte superior
            height = section.offsetHeight, // altura del elemento
            link = document.querySelector('.nav__menu a[href*=' + id + ']') // link del menú con ese id

        if (!link) return

        link.classList.toggle('active-link', scrollY > top && scrollY <= top + height)
    })
}
window.addEventListener('scroll', scrollActive)

/*=============== ANIMACIÓN SCROLL REVEAL ===============*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '100px',
    duration: 2500,
    delay: 400,
    //reset: true, // las animaciones se repiten
})

sr.reveal(`.home__content, services__data, .services__swiper, .footer__container`)
sr.reveal(`.home__images`, { origin: 'bottom', delay: 1000 })
sr.reveal(`.about__images, .contact__img`, { origin: 'left' })
sr.reveal(`.about__data, .contact__data`, { origin: 'right' })
sr.reveal(`.projects__card`, { interval: 100 })