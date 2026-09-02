# Atividade 2 — Previsão do tempo com a BrasilAPI

Aplicação em React com TypeScript que consulta a previsão do tempo de cidades brasileiras na [BrasilAPI](https://brasilapi.com.br/docs#tag/CPTEC), que expõe os dados do CPTEC/INPE. O usuário busca uma cidade pelo nome, escolhe uma das encontradas e vê a previsão do dia com a condição, as temperaturas mínima e máxima e o índice UV. O estado da aplicação fica em Context API, e o build é servido por Nginx em um contêiner Docker.

## O que foi praticado

- Requisições HTTP com `fetch` nativo, tratando a resposta `404` da API e repassando a mensagem dela para a interface.
- Estado global com Context API: contexto tipado, provider que concentra o estado e hook `useWeather` que recusa o uso fora do provider.
- Componentes que leem o contexto em vez de receber props, com estados de carregamento, erro e cidade selecionada.
- Tipagem das respostas da API e dos valores do contexto com interfaces TypeScript.
- Design tokens em custom properties CSS, ícones SVG inline e layout que se reorganiza em telas estreitas.
- Build multi-stage com Docker: compilação em Node e entrega do `dist/` estático pelo Nginx, com fallback de SPA.

## Tecnologias

React 19 + TypeScript, empacotado com Vite. **Sem dependência de runtime além de
`react` e `react-dom`**: as requisições usam `fetch` nativo, o estado global usa
Context API e os ícones são SVG inline. O CSS é um arquivo único com uma camada
de custom properties em `:root`.

## Como rodar

```bash
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:5173
npm run build    # tsc -b && vite build, gera dist/
npm run lint     # eslint
npm run preview  # serve o dist/ já compilado
```

### Docker

```bash
docker build -t forecast-weather .
docker run --rm -p 8080:80 forecast-weather
```

A aplicação fica em <http://localhost:8080>. O `Dockerfile` é multi-stage:
compila em `node:22-alpine` e serve o `dist/` estático com `nginx:alpine`. O
`nginx.conf` faz `try_files` para `/index.html`, para a aplicação funcionar como
SPA.

## Como usar

1. Digite o nome de uma cidade e pressione **Enter** ou clique em **Buscar**.
2. A lista de cidades encontradas aparece à esquerda, com nome, UF e região.
3. Clique em uma cidade: a previsão aparece no painel à direita e a cidade
   escolhida fica destacada na lista.
4. O botão **✕** dentro do campo limpa a busca, a lista e a previsão.

Em telas de até 760px o layout empilha na ordem busca → previsão → lista, para
que o resultado apareça logo abaixo do campo em vez de depois da lista inteira.

## Arquitetura

```
src/
├── components/          # componentes de UI
│   ├── WeatherSearch    # formulário + monta a grade de duas colunas
│   ├── CityList         # lista de cidades encontradas
│   ├── ForecastCard     # card da previsão (ou o placeholder)
│   └── WeatherIcon      # ícone do tempo em SVG, por código de condição
├── contexts/            # createContext + a interface do valor do contexto
├── providers/           # o estado da aplicação e o .Provider
├── hooks/               # useWeather, com guarda de uso fora do provider
├── services/            # funções de acesso à API
├── types/               # interfaces do domínio
└── index.css            # design tokens + estilos
```

Fluxo dos dados:

```
App → WeatherProvider → WeatherSearch → CityList
                                      → ForecastCard → WeatherIcon
```

Todo o estado (`cities`, `forecast`, `selectedCityId`, `error`,
`loadingMessage`) vive no `WeatherProvider`. `CityList` e `ForecastCard` **não
recebem props**: leem o contexto pelo hook `useWeather()`. Estado novo
compartilhado entre componentes entra em `WeatherContextValue` e no provider,
não como prop.

## API

Base: `https://brasilapi.com.br/api/cptec/v1` — pública, sem chave e sem
autenticação.

| Endpoint | Uso |
| --- | --- |
| `GET /cidade/{nome}` | Busca cidades por nome |
| `GET /clima/previsao/{id}` | Previsão da cidade |

```jsonc
// GET /cidade/Jacareí
[{ "nome": "Jacareí", "id": 2680, "estado": "SP", "regiao": "Sudeste" }]

// GET /clima/previsao/2680
{
  "cidade": "Jacareí",
  "estado": "SP",
  "atualizado_em": "2026-09-01",
  "clima": [{
    "data": "2026-09-01",
    "condicao": "ci",
    "condicao_desc": "Chuvas Isoladas",
    "min": 18,
    "max": 25,
    "indice_uv": 0
  }]
}
```

Quando nada é encontrado a API responde `404` com
`{ "message": "Nenhuma cidade localizada" }`. O `weatherService` repassa essa
mensagem, que é exibida na interface como o enunciado pede.

O campo `condicao` é um código curto do CPTEC (`ci`, `pn`, `cl`, `t`…). São
dezenas de variações e o prefixo não serve para agrupar — `n` é nublado, mas
`ne` é neve e `nv` é nevoeiro. Por isso `WeatherIcon` usa um mapa explícito, com
seis famílias de ícone e nublado como fallback.

## Requisitos da atividade

| # | Requisito | Onde |
| --- | --- | --- |
| 1 | Campo para digitar o nome da cidade | `WeatherSearch` |
| 2 | Iniciar a pesquisa ao pressionar Enter | `<form onSubmit>` em `WeatherSearch` |
| 3 | Exibir `Buscando...` durante a requisição | `loadingMessage` no provider |
| 4 | `GET /cptec/v1/cidade/{cidade}` | `weatherService.searchCities` |
| 5 | Converter a resposta para JSON | `weatherService` |
| 6 | Exibir as cidades com nome e estado | `CityList` |
| 7 | Exibir a mensagem da API quando nada for encontrado | `weatherService` → `error` |
| 8 | Permitir selecionar uma das cidades | `CityList` |
| 9 | Exibir `Buscando...` durante a consulta da previsão | `loadingMessage` no provider |
| 10 | `GET /cptec/v1/clima/previsao/{id}` | `weatherService.getForecast` |
| 11 | Exibir mensagem caso a requisição falhe | `WeatherSearch` |

## Contexto

Atividade 2 (requisições HTTP) da disciplina Desenvolvimento Web II (ISW-029), do 2º semestre do curso de Desenvolvimento de Software Multiplataforma da Fatec Jacareí.
