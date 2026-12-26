import axios from "axios";


const API = axios.create({
  baseURL: "https://aapka-render-url.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});


export default API;