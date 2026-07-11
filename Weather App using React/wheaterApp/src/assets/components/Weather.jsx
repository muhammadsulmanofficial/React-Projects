import axios from "axios";
import React, { useEffect, useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleCityChange = (e) => {
    setCity(e.target.value);
  };

  const fetchWeather = async () => {
      setLoading(true);
      setError(false);
    try {
      const API_KEY = "3b980cdb076d29cbe6f56f309dd84d3a";
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`,
      );
      console.log(response.data);
      setWeather(response);
    } catch (error) {
      console.log("Error, Fetching wheater data" + error);
       setError(true);
       setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = () => {
    fetchWeather();
  };

  return (
    <div className="weather-container">
      <input
        type="text"
        placeholder="Enter City Name"
        value={city}
        onChange={handleCityChange}
      />
      <button onClick={handleClick}>Get Weather</button>

      {loading && <h3>Loading weather.......</h3> } {/* loading && JSX iska maltab ha agar loading true ho to tab yeah message dekhna ha, agar false ho jai to kuch nai */}
       {error && <p className="error">Please enter valid city name.</p>}
       {weather && <>
          {/*اگر weather true ہو تو JSX render کرو  iska matlab ha */}
          <div className="weather-info">
            <h2>{weather.data.name}</h2>
            <p>Country : {weather.data.sys.country}</p>
            <img
              src={`https://openweathermap.org/img/wn/${weather.data.weather[0].icon}@2x.png`}
              alt="weather icon"
            />
            <p>Temprature : {weather.data.main.temp}°C</p>
            <p>Humidity: {weather.data.main.humidity}%</p>
            <p>{weather.data.weather[0].description}    </p>
            <p>Wind speed :  {weather.data.wind.speed} m/s</p>
          </div>
        </>
      }
    </div>
  );
}

export default Weather;

