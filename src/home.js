class Home {
    static content = document.querySelector('#content')
    constructor(){}

    static getIntroduction = () => {
        this.content.innerHTML = ``
        const introduction = document.createElement('div')
        introduction.classList.add('introduction')

        introduction.innerHTML = ` Sagarmatha bakery is our bakery. Our means our child. It is a very tasty bakery and you can enjoy delighful items and have fun. It is a comfort space for your family, friends and dates. Enjoy every moment of your life and join us have a lot of fun hahahahahahha. LIVE. LAUGH. LOVE.`

        this.content.appendChild(introduction)
    }

    static getDescription = () => {
        const description = document.createElement('div')
        description.classList.add('timing')

        description.innerHTML = `
                <ul> 
                <li>Monday 8AM-8PM</li>
                <li>Tuesday 8AM-8PM</li>
                <li>Wednesday 8AM-8PM</li>
                <li>Thursday 8AM-8PM</li>
                <li>Friday 8AM-11PM</li>
                <li>Saturday 8AM-11PM</li>
                <li>Sunday 8AM-11pm</li>
                </ul>
            `
        this.content.appendChild(description)
    }
}

export{Home}