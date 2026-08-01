
class Contact{
    static content = document.querySelector('#content')
    constructor() {}

    static getContacts(){
        this.content.innerHTML = ''
        const contact = document.createElement('div')
        contact.classList.add('contact') 

        contact.innerHTML = `
            <p>Bishista Pandey</p>
            <p>777-777-777</p>
        `

        this.content.appendChild(contact)
    }
}

export {
    Contact
}