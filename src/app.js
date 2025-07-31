

import { getWeather } from "./modules/APICall"
import "./style.css"

const container = document.querySelector(".container");

const searchbtn = document.querySelector(".search");

searchbtn.addEventListener("click", ()=>{
    const city = document.querySelector("#search").value;
    const unit = document.querySelector("#unit").value;
     getWeather(city, unit);
     container.innerHTML = "";
     const div = document.createElement("div");
     div.classList.add("FetchingData");
     div.textContent = "Loading...";
     container.append(div);


})



