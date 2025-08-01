import { display } from "./DOM";
import forecast from "./weather";

const container = document.querySelector(".container");

export async function getWeather(location, unit) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unit}&key=7VNJ7PWBV3YM8NEU4WQYSMWEB`
    );

    if (response.status === 400) {
      throw new Error("please enter a valid city");
    } else {
      const weather = await response.json();
      console.log(weather);
      const current_forecast = new forecast(weather);
      console.log(current_forecast);
      display(current_forecast);
    }
  } catch (error) {
    container.innerHTML = "";
    const div = document.createElement("div");
    div.textContent = error.message;
    container.appendChild(div);
  }
}
