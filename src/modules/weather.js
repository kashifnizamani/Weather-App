 
 export default class forecast{

     address;
     temp;
     feelsLike;
     humidity;
     description;
     timezone



    constructor(weather){

        this.address = weather.resolvedAddress;
        this.temp = weather.currentConditions.temp;
        this.feelsLike =  weather.currentConditions.feelslike;
        this.humidity = weather.currentConditions.humidity;
        this.description = weather.description;
        this.timezone = weather.timezone;
    }



 }

   export function getReleventData(forecast){

    console.log(forecast);

}
 
 
