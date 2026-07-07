const FORECAST_API_URL = "https://api.openweathermap.org/data/2.5/forecast";
const JAKARTA_CITY_QUERY = "Jakarta,ID";
const TARGET_FORECAST_HOUR = 12;

export class WeatherForecastService {
  constructor(apiKey, fetchClient = fetch) {
    if (!apiKey) {
      throw new Error("OPENWEATHER_API_KEY is required.");
    }

    this.apiKey = apiKey;
    this.fetchClient = fetchClient;
  }

  async getJakartaDailyForecast(limit = 5) {
    const forecastResponse = await this.fetchForecast();
    const dailyForecasts = this.mapToDailyForecasts(forecastResponse);

    return dailyForecasts.slice(0, limit);
  }

  async fetchForecast() {
    const url = new URL(FORECAST_API_URL);
    url.searchParams.set("q", JAKARTA_CITY_QUERY);
    url.searchParams.set("appid", this.apiKey);
    url.searchParams.set("units", "metric");

    const response = await this.fetchClient(url);

    if (!response.ok) {
      const errorMessage = await response.text();

      if (response.status === 401) {
        throw new Error(
          "Failed to fetch weather forecast: OpenWeather API key is invalid or not active yet. " +
            "Please confirm the OpenWeather account email, wait a few minutes after creating a new key, " +
            "then update OPENWEATHER_API_KEY in the .env file.",
        );
      }

      throw new Error(
        `Failed to fetch weather forecast: ${response.status} ${errorMessage}`,
      );
    }

    return response.json();
  }

  mapToDailyForecasts(response) {
    const timezoneOffsetSeconds = response.city?.timezone ?? 0;
    const forecastsByDate = new Map();

    for (const forecastItem of response.list ?? []) {
      const localDate = this.toLocalDateTime(
        forecastItem.dt,
        timezoneOffsetSeconds,
      );
      const dateKey = localDate.toISOString().slice(0, 10);
      const hour = localDate.getUTCHours();

      if (!forecastsByDate.has(dateKey)) {
        forecastsByDate.set(dateKey, []);
      }

      forecastsByDate.get(dateKey).push({
        date: dateKey,
        hour,
        temperature: Math.round(forecastItem.main.temp),
        description: forecastItem.weather?.[0]?.description ?? "No description",
      });
    }

    return [...forecastsByDate.values()].map((dailyItems) =>
      this.pickForecastClosestToNoon(dailyItems),
    );
  }

  toLocalDateTime(unixTimestampSeconds, timezoneOffsetSeconds) {
    return new Date((unixTimestampSeconds + timezoneOffsetSeconds) * 1000);
  }

  pickForecastClosestToNoon(dailyItems) {
    return dailyItems.reduce((closestItem, currentItem) => {
      const currentDistance = Math.abs(currentItem.hour - TARGET_FORECAST_HOUR);
      const closestDistance = Math.abs(closestItem.hour - TARGET_FORECAST_HOUR);

      return currentDistance < closestDistance ? currentItem : closestItem;
    });
  }
}
