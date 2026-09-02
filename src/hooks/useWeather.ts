import { useContext } from "react";
import { WeatherContext } from "../contexts/WeatherContext";

export default function useWeather (){
    const context = useContext(WeatherContext);
    if (!context){
        throw new Error ("useWeather deve ser usado dentro de WeatherProvider")
    }
    return context;
}