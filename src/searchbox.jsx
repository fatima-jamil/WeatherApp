import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useEffect, useState } from 'react';
import { Description } from '@mui/icons-material';



export default function SearchBox({updateinfo}){
    let [city,setCity] = useState("");
    let [err,setErr] = useState(false);

    const api_url = "https://api.openweathermap.org/data/2.5/weather";
    const api_key = "c7651742619f57f364cb71d608d837ff";

    let generate = async () =>{
        try{
            let response = await fetch(`${api_url}?q=${city}&appid=${api_key}&units=metric `);
            let jsonResponse = await response.json();
            console.log(jsonResponse);
            let info = {
                city : city,
                temp : jsonResponse.main.temp,
                min_temp : jsonResponse.main.temp_min,
                max_temp : jsonResponse.main.temp_max,
                pressure : jsonResponse.main.pressure,
                humidity : jsonResponse.main.humidity,
                feels_like : jsonResponse.main.feels_like,
                sea_level : jsonResponse.main.sea_level,
                description : jsonResponse.weather[0].description

            }
            console.log(info);
            return info;
        }
        catch(er){
            throw er;
        }
        
    }


    let handleChange = (e) => {
        setCity(e.target.value);
    }

    let  handlesubmit = async (e) => {
        try{
            e.preventDefault();
            setCity("");
            let newinfo =  await generate();
            updateinfo(newinfo);
        }
        catch(er){
            setErr(true);
        }
        

    }

    return (
        <div>
            <h1>Wheather App</h1>
            <form onSubmit={handlesubmit}>
                <TextField onChange={handleChange} value={city} id="city" label="Search city" variant="outlined" required/>
                <br /><br />
                <Button  variant="contained" type='submit'>Submit</Button>
            </form>
            <div>{err && <p>chutiye</p>}</div>
        </div>
    )
}