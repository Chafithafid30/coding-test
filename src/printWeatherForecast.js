import "./loadEnvironment.js";
import { WeatherForecastService } from "./weatherForecastService.js";

function formatDisplayDate(dateValue) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta"
  }).format(new Date(`${dateValue}T00:00:00+07:00`));
}

export async function printJakartaWeatherForecast() {
  const weatherForecastService = new WeatherForecastService(process.env.OPENWEATHER_API_KEY);
  const forecasts = await weatherForecastService.getJakartaDailyForecast(5);

  console.log("Task 2 - Jakarta Weather Forecast for the Next 5 Days");

  for (const forecast of forecasts) {
    console.log(`${formatDisplayDate(forecast.date)} | ${forecast.temperature}°C | ${forecast.description}`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  printJakartaWeatherForecast().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
