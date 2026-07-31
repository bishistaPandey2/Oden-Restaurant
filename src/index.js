import './style.css'
import {Home} from './home.js'

const homeBtn = document.querySelector('.home')

homeBtn.addEventListener('click', () => {
    Home.getIntroduction
    Home.getDescription
})