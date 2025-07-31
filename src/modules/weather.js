 
 export default class forecast{

     address;
     timezone;
     currentConditon;
     temp;
     feelsLike;
     humidity;
     description;



    constructor(weather){

        this.address = weather.resolvedAddress;
        this.currentConditon = weather.currentConditions.conditions;
        this.temp = weather.currentConditions.temp + "°";
        this.feelsLike =  weather.currentConditions.feelslike + "°";
        this.humidity = weather.currentConditions.humidity;
        this.description = weather.description;
        this.timezone = weather.timezone;
        
    }



 }


 
