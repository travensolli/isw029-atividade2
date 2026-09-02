import { useRef, useState, type FormEvent } from "react";
import useWeather from "../hooks/useWeather";
import ForecastCard from "./ForecastCard";
import CityList from "./CityList";


export default function WeatherSearch() {
    const [cityName, setCityName] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);
    const { cities, findCities, clearSearch, error, loadingMessage } = useWeather();

    const isLoading = loadingMessage !== "";


    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (cityName.trim()) {
            findCities(cityName.trim());
        }
    }


    function handleClear() {
        setCityName("");
        clearSearch();
        inputRef.current?.focus();
    }

    return (
        <div className="weather-layout">
            <div className="search-panel">
                <form className="search-form" onSubmit={handleSubmit}>
                    <div className="search-field">
                        <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="11" cy="11" r="7" />
                            <line x1="16.5" y1="16.5" x2="21" y2="21" />
                        </svg>
                        <input
                            ref={inputRef}
                            className="city-input"
                            type="text"
                            value={cityName}
                            onChange={(e) => setCityName(e.target.value)}
                            placeholder="Ex. Jacareí"
                            disabled={isLoading}
                        />
                        {cityName && (
                            <button
                                type="button"
                                className="search-clear"
                                onClick={handleClear}
                                disabled={isLoading}
                                title="Limpar busca"
                            >
                                ✕
                            </button>
                        )}
                    </div>
                    <button
                        type="submit"
                        className="search-submit"
                        disabled={isLoading || !cityName.trim()}
                    >
                        Buscar
                    </button>
                </form>
                {error && <p className="error message">{error}</p>}
                {loadingMessage && <p className="message">{loadingMessage}</p>}
            </div>
            <div className="city-panel">
                {cities.length > 0 && <CityList />}
            </div>
            <div className="forecast-panel">
                <ForecastCard />
            </div>
        </div>
    );
}
