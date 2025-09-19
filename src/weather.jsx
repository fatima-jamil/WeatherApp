import SearchBox from "./searchbox";
import InfoBox from "./infobox";
import { useState } from "react";
export default function Weather(){
    const [weatherInfo,setWheatherInfo] = useState({
        city : "Mumbai",
        description: "thunderstorm",
        feels_like: 36.05,
        humidity: 94,
        max_temp: 29.05,
        min_temp: 29.05,
        pressure: 995,
        sea_level: 995,
        temp: 29.05
    })

    let update = (newinfo)=>{
        setWheatherInfo(newinfo);
    }
    return (
        <>
            <SearchBox updateinfo = {update}/>
            <InfoBox info = {weatherInfo}/>
        </>

    )
}