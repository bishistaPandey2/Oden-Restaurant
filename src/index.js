import './style.css'
import { Home } from './home.js'
import { Menu } from './menu.js'
import { Contact } from './contact.js'

const homeBtn = document.querySelector('.home')
const menuBtn = document.querySelector('.menu')
const contactBtn = document.querySelector('.contact-button')

//Show the home content as default 
Home.getIntroduction()
Home.getDescription()

homeBtn.addEventListener('click', () => {
    Home.getIntroduction()
    Home.getDescription()
})

menuBtn.addEventListener('click', () => {
    Menu.getBeverageMenu()
    Menu.getFoodMenu()
})

contactBtn.addEventListener('click', () => {
    Contact.getContacts()
})

