"use client";
import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

export default function WeatherApp() {
  const [city, setCity] = useState("Chennai");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetchWeather();
    fetchForecast();
    const isDark = localStorage.getItem("theme") === "dark";
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleDarkMode = () => {
    const isDark = !darkMode;
    setDarkMode(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", isDark);
  };

  const fetchWeather = async () => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const data = await res.json();
    setWeather(data);
  };

  const fetchForecast = async () => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );
    const data = await res.json();
    setForecast(data);
  };

  const handleSearch = () => {
    fetchWeather();
    fetchForecast();
  };

  const getBackgroundImage = (description) => {
    if (!description) return "/default.jpeg";
    if (description.includes("rain")) return "/rainy.jpg";
    if (description.includes("clear")) return "/sunny.jpg";
    if (description.includes("cloud")) return "/cloudy.jpg";
    if (description.includes("storm")) return "/storm.jpeg";
    return "/default.jpeg";
  };

  const background = weather
    ? getBackgroundImage(weather.weather[0].description.toLowerCase())
    : "/default.jpeg";

  return (
    <div
      className={cn(
        "min-h-screen relative text-white px-4 py-10 transition-all duration-500 bg-cover bg-center"
      )}
    >
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-[-1] opacity-30 dark:opacity-20"
      >
        <source src="/background.mp4" type="video/mp4" />
      </video>

      {/* Fallback image background */}
      <div
        className="fixed top-0 left-0 w-full h-full z-[-2] bg-cover bg-center"
        style={{ backgroundImage: `url(${background})` }}
      />

      {/* Dark Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 z-50 p-2 rounded-full bg-black/40 dark:bg-white/10 text-xl"
      >
        {darkMode ? "🌞" : "🌙"}
      </button>

      {/* Weather Content */}
      <div className="max-w-5xl mx-auto rounded-3xl p-8 backdrop-blur-md bg-white/10 border border-white/20 shadow-2xl">
        <h1 className="text-4xl font-bold text-center text-white mb-8 tracking-wide">
          Weather Forecast
        </h1>

        <div className="flex flex-col md:flex-row items-center gap-4 mb-10">
          <Input
            placeholder="Enter city"
            className="text-black bg-white/90 focus:ring-2 focus:ring-blue-300 max-w-sm"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <Button
            onClick={handleSearch}
            className="bg-blue-500 text-white hover:bg-blue-600 px-6 py-2 rounded-full shadow-md"
          >
            Search
          </Button>
        </div>

        {/* Current Weather */}
        {weather && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white/10 text-white mb-10 rounded-3xl shadow-lg border border-white/20">
              <CardContent className="p-8">
                <h2 className="text-4xl font-bold mb-2 tracking-wide">{weather.name}</h2>
                <p className="text-2xl mb-6 capitalize">
                  {Math.round(weather.main.temp)}°C – {weather.weather[0].description}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <p className="text-lg font-medium">Feels Like</p>
                    <p className="text-xl font-semibold">
                      {Math.round(weather.main.feels_like)}°C
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-medium">Humidity</p>
                    <p className="text-xl font-semibold">{weather.main.humidity}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-medium">Wind</p>
                    <p className="text-xl font-semibold">{weather.wind.speed} m/s</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-medium">Pressure</p>
                    <p className="text-xl font-semibold">{weather.main.pressure} hPa</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Forecast */}
        {forecast && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-white mb-6">Next Hours Forecast</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {forecast.list.slice(0, 5).map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <Card className="bg-white/10 text-white rounded-2xl shadow-lg border border-white/20 backdrop-blur-md">
                    <CardContent className="p-4 text-center">
                      <p className="text-sm font-medium">
                        {new Date(item.dt * 1000).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                      <img
                        src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                        alt="icon"
                        className="w-14 h-14 mx-auto my-2"
                      />
                      <p className="text-xl font-semibold">
                        {Math.round(item.main.temp)}°C
                      </p>
                      <p className="text-sm opacity-80 capitalize">
                        {item.weather[0].main}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
