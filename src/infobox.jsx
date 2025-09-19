import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

export default function InfoBox({info}) {
    
    let hot_url = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGhvdCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    let cold_url = "https://plus.unsplash.com/premium_photo-1670604649107-a0171e5f1bd0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    let rain_url = "https://media.istockphoto.com/id/1053791954/photo/open-black-umbrella-in-wet-weather-autumn-rain-deep-sorrow-wet-umbrella-against-backdrop-of.webp?b=1&s=170667a&w=0&k=20&c=MUAgWEoZv83cEpOthggtCeFLXM5owhQC_gHbOKrM9_s=";
  return (
    <div>
      <h2>Weather Info - {info.description}</h2>
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image={info.humidity>80 ? rain_url :info.temp > 30 ? hot_url : cold_url}
          title="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          
          
            {info.city}
            &nbsp;&nbsp;
            {info.humidity > 80  ?  <ThunderstormIcon/> :info.temp > 30 ? <WbSunnyIcon/>  : <AcUnitIcon/>}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <div>Temperature : {info.temp}&deg;C</div>
            <div>Humidity : {info.humidity}</div>
            <div>Feels Like : {info.feels_like}</div>
            <div>Pressure : {info.pressure}</div>
            <div>Max. Temperature : {info.max_temp}&deg;C</div>
            <div>Min. Temperature : {info.min_temp}&deg;C</div>
            <div>Sea Level : {info.sea_level}</div>
            
          </Typography>
        </CardContent>
       
      </Card>
    </div>
  );
}
