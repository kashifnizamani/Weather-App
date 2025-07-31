

import { getWeather } from "./modules/APICall"
import "./style.css"

const searchbtn = document.querySelector(".search");

searchbtn.addEventListener("click", ()=>{
    const city = document.querySelector("#search").value;
    const unit = document.querySelector("#unit").value;
     getWeather(city, unit);

})



