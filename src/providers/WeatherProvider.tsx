import { useState, type ReactNode } from "react";
import { WeatherContext } from "../contexts/WeatherContext";
import type { Forecast, City } from "../types/weather";
import { getForecast, searchCities } from "../services/weatherService";


interface WeatherProviderProps {
    children: ReactNode;
}

export default function WeatherProvider({ children }: WeatherProviderProps) {

    const [cities, setCities] = useState<City[]>([]);
    const [forecast, setForecast] = useState<Forecast | null>(null);
    const [selectedCityId, setSelectedCityId] = useState<number | null>(null);
    const [error, setError] = useState("");
    const [loadingMessage, setLoadingMessage] = useState("");

    async function findCities(name: string) {
        try {

            setLoadingMessage("Buscando cidades...");
            setError("");
            setCities([]);
            setForecast(null);
            setSelectedCityId(null);

            const foundCities = await searchCities(name);
            setCities(foundCities);
        } catch (e) {
            setError(errorMessage(e));
        } finally {
            setLoadingMessage("");
        }
    }


    async function cityForecast(id: number) {
        try {

            setLoadingMessage("Buscando previsão...");
            setError("");
            setForecast(null);
            setSelectedCityId(id);

            const lista = await getForecast(id);
            setForecast(lista);
        } catch (e) {
            setError(errorMessage(e));
        } finally {
            setLoadingMessage("");
        }
    }


    function clearSearch() {
        setCities([]);
        setForecast(null);
        setSelectedCityId(null);
        setError("");
    }

    return <WeatherContext.Provider
        value={{
            cities,
            findCities,
            cityForecast,
            clearSearch,
            forecast,
            selectedCityId,
            error,
            loadingMessage
        }}
        >
        {children}
    </WeatherContext.Provider>
}


function errorMessage(e: unknown) {
    return e instanceof Error ? e.message : "Não foi possível concluir a requisição.";
}
