class Menu {
    static content = document.querySelector('#content')
    constructor(){}

    static getBeverageMenu = () => {
        this.content.innerHTML = ``
        const beverage = document.createElement('div')
        beverage.classList.add('beverage');

        beverage.innerHTML = `
            <ul>
                <li>Sprite 78Rs</li>
                <li>Dew 93Rs</li>
                <li>Coca-Cola 100Rs</li>
                <li>Fanta 200Rs</li>
                <li>Virgin Mohito 600Rs</li>
                <li>Wiskey 900 Rs</li>
            </ul>
        `
        this.content.appendChild(beverage)
    }

    static getFoodMenu = () => {
        const foodMenu = document.createElement('div')
        foodMenu.classList.add('fast-foods')

        foodMenu.innerHTML = `
             <ul>
                <li>Burger 480Rs</li>
                <li>Pizza 300Rs</li>
                <li>Kathi-Roll 200Rs</li>
                <li>Aalu Paratha</li>
                <li>Water</li>
            </ul>
        `
        this.content.appendChild(foodMenu)
    }
}

export {
    Menu
}