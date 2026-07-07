# Mini Coding Test

This project contains two mini test solutions:

1. Print numbers from 1 to 100 in reverse order, skip prime numbers, and replace numbers using `Foo`, `Bar`, and `FooBar` rules.
2. Display Jakarta weather forecast for the next 5 days using OpenWeather API.

## Requirements

- Node.js 18 or newer
- OpenWeather API key

## Setup

```bash
npm install
```

Create a local `.env` file in the project root. Do not upload this file to GitHub.

```bash
OPENWEATHER_API_KEY=your_openweather_api_key_here
```

You can also set the key directly as an environment variable.

```bash
export OPENWEATHER_API_KEY=your_openweather_api_key_here
```

For Windows PowerShell:

```powershell
$env:OPENWEATHER_API_KEY="your_openweather_api_key_here"
```

## Run All Tasks

```bash
npm start
```

## Run Task 1 Only

```bash
npm run number
```

## Run Task 2 Only

```bash
npm run weather
```

## Verify OpenWeather API Key

```bash
npm run verify:key
```

If the API key is new, OpenWeather may need a few minutes before the key can be used. Also make sure the OpenWeather account email has been confirmed.

## Run Tests

```bash
npm test
```

## Notes

- The weather forecast uses OpenWeather's 5 day forecast endpoint.
- The API returns forecast data every 3 hours, so this program groups the data by date and shows one temperature per day.
- For each day, the selected temperature is the forecast closest to 12:00 Jakarta time.
