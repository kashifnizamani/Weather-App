 
import { display } from "./DOM";
import forecast from "./weather";

 export async function getWeather(location, unit) {

    try{
    const response  = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unit}&key=7VNJ7PWBV3YM8NEU4WQYSMWEB`);
    const weather = await response.json();
    console.log(weather);
        const current_forecast = new forecast(weather);
       console.log(current_forecast);
       display(current_forecast);
    }catch(error){
        console.log("please enter a valid city")

    }
}

