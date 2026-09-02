import useWeather from "../hooks/useWeather";

export default function CityList() {
    const { cities, cityForecast, selectedCityId, loadingMessage } = useWeather();

    const isLoading = loadingMessage !== "";

    return (
        <>
            <p className="city-list-header">
                {cities.length === 1
                    ? "1 cidade encontrada"
                    : `${cities.length} cidades encontradas`}
            </p>
            <ul className="city-list">
                {
                    cities.map(function (city) {
                        return <li key={city.id}>
                            <button
                                type="button"
                                className="city-option"
                                onClick={() => cityForecast(city.id)}
                                disabled={isLoading}
                                aria-current={city.id === selectedCityId}
                            >
                                <span className="city-option-name">{city.nome}</span>
                                <span className="city-option-meta">{city.estado} · {city.regiao}</span>
                            </button>
                        </li>
                    })
                }
            </ul>
        </>
    );
}
