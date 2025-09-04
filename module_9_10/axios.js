import axios from "axios"

const api = "https://jsonplaceholder.typicode.com/users/11"

const body = {name : "Shrey", year : 2025}

// axios.post(api, body)
axios.get(api)
.then(res => console.log(res.data))