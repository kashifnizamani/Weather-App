 
 import { getReleventData } from "./weather";

 export async function getWeather(location) {

    try{
    const response  = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=7VNJ7PWBV3YM8NEU4WQYSMWEB`);
    const weather = await response.json();
        getReleventData(weather);
    }catch{

    }
}