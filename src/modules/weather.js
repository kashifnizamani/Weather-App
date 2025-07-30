 
 export default class forecast{

     address;
     temp;
     feelsLike;
     humidity;
     description;
     timezone;
     currentConditon;



    constructor(weather){

        this.address = weather.resolvedAddress;
        this.temp = weather.currentConditions.temp;
        this.feelsLike =  weather.currentConditions.feelslike;
        this.humidity = weather.currentConditions.humidity;
        this.description = weather.description;
        this.timezone = weather.timezone;
        this.currentConditon = weather.currentConditions.conditions;
    }



 }

   export function getReleventData(forecast){

    console.log(forecast);

}
 
 
