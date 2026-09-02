interface WeatherIconProps {
    condicao: string;
    className?: string;
}

export default function WeatherIcon({ condicao, className }: WeatherIconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
            {iconShape(condicao)}
        </svg>
    );
}


const CLOUD = "M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z";

function iconShape(condicao: string) {
    switch (iconFamily(condicao)) {
        case "sol":
            return <>
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.2" y1="4.2" x2="5.6" y2="5.6" />
                <line x1="18.4" y1="18.4" x2="19.8" y2="19.8" />
                <line x1="4.2" y1="19.8" x2="5.6" y2="18.4" />
                <line x1="18.4" y1="5.6" x2="19.8" y2="4.2" />
            </>;
        case "parcial":
            return <>
                <circle cx="17" cy="6.5" r="3" />
                <line x1="17" y1="0.8" x2="17" y2="2" />
                <line x1="22.2" y1="6.5" x2="21" y2="6.5" />
                <line x1="20.7" y1="2.8" x2="19.8" y2="3.7" />
                <line x1="20.7" y1="10.2" x2="19.8" y2="9.3" />
                <g transform="translate(0 4.5) scale(0.72)">
                    <path d={CLOUD} />
                </g>
            </>;
        case "chuva":
            return <>
                <path d="M20 16.6A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25" />
                <line x1="8" y1="14" x2="8" y2="21" />
                <line x1="16" y1="14" x2="16" y2="21" />
                <line x1="12" y1="16" x2="12" y2="23" />
            </>;
        case "tempestade":
            return <>
                <path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9" />
                <polyline points="13 11 9 17 15 17 11 23" />
            </>;
        case "neve":
            return <>
                <path d="M20 17.6A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25" />
                <line x1="8" y1="16" x2="8.01" y2="16" />
                <line x1="8" y1="20" x2="8.01" y2="20" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
                <line x1="12" y1="22" x2="12.01" y2="22" />
                <line x1="16" y1="16" x2="16.01" y2="16" />
                <line x1="16" y1="20" x2="16.01" y2="20" />
            </>;
        case "nevoeiro":
            return <>
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="5" y1="11" x2="19" y2="11" />
                <line x1="3" y1="15" x2="21" y2="15" />
                <line x1="7" y1="19" x2="17" y2="19" />
            </>;
        default:
            return <path d={CLOUD} />;
    }
}


// Codigos de condicao do CPTEC. Sao dezenas de variacoes ("chuva pela manha",
// "nublado com pancadas a tarde"...) e o prefixo nao serve para agrupar: "n" e
// nublado, mas "ne" e neve e "nv" e nevoeiro. Por isso o mapa e explicito, com
// nublado como fallback para codigos desconhecidos (a API usa "nd").
const SOL = ["cl", "ps"];
const PARCIAL = ["pn", "vn"];
const TEMPESTADE = ["t"];
const NEVE = ["ne", "g"];
const NEVOEIRO = ["nv"];
const CHUVA = [
    "c", "ch", "ci", "cv", "cm", "cn", "ct", "in", "ec",
    "pc", "pp", "pt", "pm", "pnt", "psc", "pcm", "pct", "pcn", "ppm", "ppt", "ppn",
    "np", "npt", "npn", "npm", "npp", "ncm", "nct", "ncn",
];

function iconFamily(condicao: string) {
    const code = (condicao ?? "").toLowerCase();

    if (SOL.includes(code)) return "sol";
    if (PARCIAL.includes(code)) return "parcial";
    if (TEMPESTADE.includes(code)) return "tempestade";
    if (NEVE.includes(code)) return "neve";
    if (NEVOEIRO.includes(code)) return "nevoeiro";
    if (CHUVA.includes(code)) return "chuva";
    return "nublado";
}
