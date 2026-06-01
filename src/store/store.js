import { defineStore } from 'pinia'
export const useCounterStore = defineStore('counter', {
    state: () => ({
        count: 0,
        name: 'student',
        age: 30,
        fetchdata: null,
        firstname: '',
        secondname: '',
        aradata: [
            { name: 'name1', salary: 300, age: 28 },
            { name: 'name2', salary: 400, age: 29 },
            { name: 'name3', salary: 500, age: 30 },
            { name: 'name4', salary: 600, age: 31 },
            { name: 'name5', salary: 700, age: 32 },
        ]
    }),
    actions: {
        informdata() {
            console.log('данная функция загружена')
        },
        async getApidata() {
            const response = await fetch(`https://jsonplaceholder.typicode.com/users`)
            const result = await response.json()
            this.fetchdata = result
            console.log(this.fetchdata)
        },
        sendmessage() {
            let ContactForm = {
                title: this.firstname,
                body: this.secondname,
                userId: 1,
            };
            fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                body: JSON.stringify({ ContactForm }),
                headers: {
                    'Content-type': 'application/json; charset=UTF-8',
                },
            })
                .then((response) => response.json())
                .then((json) => console.log(json))
        }
    }
})