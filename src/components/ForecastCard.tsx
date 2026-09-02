import type { CSSProperties } from "react";
import useWeather from "../hooks/useWeather";
import WeatherIcon from "./WeatherIcon";

// Dominio fixo da barra de temperatura, em graus Celsius.
const SCALE_MIN = 0;
const SCALE_MAX = 40;

export default function ForecastCard() {
    const { forecast } = useWeather();

    if (!forecast || forecast.clima.length === 0) {
        return <div className="forecast-empty">
            <WeatherIcon condicao="" className="forecast-empty-icon" />
            <p>Escolha uma cidade para ver a previsão do tempo.</p>
        </div>;
    }

    const today = forecast.clima[0];

    const rangeStyle = {
        "--fill-start": `${tempPercent(today.min)}%`,
        "--fill-end": `${tempPercent(today.max)}%`,
    } as CSSProperties;

    return <section className="forecast" aria-labelledby="forecast-title">
        <h2 id="forecast-title">{forecast.cidade} - {forecast.estado}</h2>
        <div className="forecast-day">
            <WeatherIcon condicao={today.condicao} className="forecast-icon" />
            <p className="forecast-condition">{today.condicao_desc}</p>
            <div className="temp-range" style={rangeStyle}>
                <span className="temp-value">{today.min}°<small>mín</small></span>
                <span className="temp-range-track">
                    <span className="temp-range-fill" />
                </span>
                <span className="temp-value">{today.max}°<small>máx</small></span>
            </div>
            <p className="forecast-meta">
                <span className="forecast-date">{formatDate(today.data)}</span>
                <span className="uv-chip">UV {today.indice_uv} · {uvLabel(today.indice_uv)}</span>
            </p>
        </div>
    </section>
}

function formatDate(date: string) {
    // A data vem como "2026-09-02". new Date("2026-09-02") seria lida como UTC
    // e, em UTC-3, voltaria um dia. Por isso monta a data pelas partes.
    const [year, month, day] = date.split("-").map(Number);
    return new Intl.DateTimeFormat("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    }).format(new Date(year, month - 1, day));
}

function tempPercent(temp: number) {
    const percent = ((temp - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
    return Math.min(100, Math.max(0, percent));
}

function uvLabel(uv: number) {
    if (uv <= 2) return "baixo";
    if (uv <= 5) return "moderado";
    if (uv <= 7) return "alto";
    if (uv <= 10) return "muito alto";
    return "extremo";
}
