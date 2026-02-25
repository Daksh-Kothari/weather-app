import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("C"); 

  // icons
  const getWeatherIcon = (condition) => {
    const text = condition.toLowerCase();
    if (text.includes("sun") || text.includes("clear")) return "☀️";
    if (text.includes("cloud")) return "☁️";
    if (text.includes("rain")) return "🌧️";
    if (text.includes("thunder") || text.includes("storm")) return "⛈️";
    if (text.includes("snow")) return "❄️";
    if (text.includes("mist") || text.includes("fog")) return "🌫️";
    return "🌍";
  };

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(`https://wttr.in/${city}?format=j1`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();

      const current = data.current_condition[0];
      setWeather({
        name: city,
        tempC: current.temp_C,
        tempF: current.temp_F,
        condition: current.weatherDesc[0].value,
      });
    } catch (err) {
      setError("City not found or unable to fetch weather.");
    } finally {
      setLoading(false);
    }
  };

  const toggleUnit = () => {
    setUnit(unit === "C" ? "F" : "C");
  };

  return (
    <div className="app">
      <h1>☁️ Simple Weather Checker</h1>

      <div className="search-bar">
        <input type="text"placeholder="Enter city name..." value={city} onChange={(e) => setCity(e.target.value)}/>
        <button onClick={fetchWeather} disabled={loading}>
          {loading ? "Loading..." : "Search"}
        </button>
      </div>

      <div className="toggle">
        <button onClick={toggleUnit}>
          Switch to °{unit === "C" ? "F" : "C"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && !error && (
        <div className="weather-card">
          <h2> {weather.name} {getWeatherIcon(weather.condition)} </h2>
          <p className="temp"> {unit === "C" ? weather.tempC : weather.tempF}°{unit} </p>
          <p className="condition"> {weather.condition} </p>
        </div>
      )}
    </div>
  );
}

export default App;
