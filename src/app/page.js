"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function searchWeather(event) {
    event.preventDefault();
    const searchCity = city.trim();

    if (!searchCity || loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/weather?city=${encodeURIComponent(searchCity)}`
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get the weather.");
      }

      setWeather(data);
    } catch (requestError) {
      setError(requestError.message || "Unable to get the weather.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-6">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">
            Weather
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Find your forecast
          </h1>
          <p className="mt-3 text-slate-400">
            Get current conditions for any city.
          </p>
        </header>

        <form
          onSubmit={searchWeather}
          className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <label className="sr-only" htmlFor="city">
            City name
          </label>
          <input
            id="city"
            type="text"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="Enter a city, e.g. London"
            autoComplete="address-level2"
            className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
          />
          <button
            type="submit"
            disabled={loading || !city.trim()}
            className="rounded-xl bg-sky-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Searching..." : "Get weather"}
          </button>
        </form>

        <div aria-live="polite">
          {error && (
            <p className="mx-auto mt-6 max-w-xl rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-red-200">
              {error}
            </p>
          )}

          {weather && (
            <section
              aria-label={`Current weather in ${weather.location.name}`}
              className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-sky-950/30 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                <div>
                  <h2 className="text-2xl font-semibold">
                    {weather.location.name}
                  </h2>
                  <p className="mt-1 text-slate-400">
                    {[weather.location.region, weather.location.country]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    Local time: {weather.location.localtime}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Image
                    src={`https:${weather.current.condition.icon}`}
                    alt=""
                    width={64}
                    height={64}
                    unoptimized
                  />
                  <span className="text-slate-300">
                    {weather.current.condition.text}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex items-start gap-2">
                <p className="text-7xl font-light tracking-tight sm:text-8xl">
                  {Math.round(weather.current.temp_c)}
                </p>
                <span className="mt-2 text-3xl text-slate-400">&deg;C</span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <WeatherDetail
                  label="Feels like"
                  value={`${Math.round(weather.current.feelslike_c)}°C`}
                />
                <WeatherDetail
                  label="Humidity"
                  value={`${weather.current.humidity}%`}
                />
                <WeatherDetail
                  label="Wind"
                  value={`${weather.current.wind_kph} km/h`}
                />
                <WeatherDetail label="UV index" value={weather.current.uv} />
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

function WeatherDetail({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-800/70 p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-lg font-semibold">{value}</p>
    </div>
  );
}
