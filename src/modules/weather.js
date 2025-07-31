 
 

 export default class forecast{

     location;
     Conditions;
     timezone;
     humidity;
     temperature;
     feelsLike;
     description;



    constructor(weather){

        this.location = weather.resolvedAddress;
        this.Conditions = weather.currentConditions.conditions;
        this.temperature = weather.currentConditions.temp + "°";
        this.feelsLike =  weather.currentConditions.feelslike + "°";
        this.humidity = weather.currentConditions.humidity + "%";
        this.description = weather.description;
        this.timezone = weather.timezone;
        
    }



 }


 
