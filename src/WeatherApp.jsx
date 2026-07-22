import { useState, useEffect } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import "./Style.css";
export default function WeatherApp() {
  let imageUrl;
  let [Data, setData] = useState({});
  async function image() {
    let data = await fetch(
      `https://api.unsplash.com/search/photos?page=1&query=nashik&client_id=wNjelqrMa8-7rd2qIqYPC_tYMs6u9anfjOoeSgxCEOI`,
    );
    data = await data.json();
    imageUrl = data.results[0].urls.regular;
  }

  function initialDetails() {
    setData({
      temp: 28.6,
      tempMin: 28.6,
      tempMax: 28.6,
      humidity: 63,
      feelsLike: 30.79,
      weather: "broken clouds",
      cityName: "Nashik",
      image_URL: imageUrl,
    });
  }
  useEffect(initialDetails, []);
  function getWeatherData(Data) {
    console.log(Data);
    setData(Data);
  }
  return (
    <>
      <div className="appStyle">
        <h1>Weather App By Vishal</h1>
        <InfoBox weatherData={Data}></InfoBox>
        <SearchBox getData={getWeatherData}></SearchBox>
      </div>
    </>
  );
}
