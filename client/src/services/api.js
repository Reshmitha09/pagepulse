import axios from "axios";


const API = axios.create({

    baseURL: "https://pagepulse-api-snpt.onrender.com/api"

});

export default API;