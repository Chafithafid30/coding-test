import test from "node:test";
import assert from "node:assert/strict";
import { WeatherForecastService } from "../src/weatherForecastService.js";

test("mapToDailyForecasts returns one forecast per day closest to noon", () => {
  const service = new WeatherForecastService("dummy-api-key");
  const response = {
    city: {
      timezone: 25200
    },
    list: [
      createForecastItem("2026-07-07T09:00:00+07:00", 28, "light rain"),
      createForecastItem("2026-07-07T12:00:00+07:00", 31, "clear sky"),
      createForecastItem("2026-07-08T09:00:00+07:00", 27, "cloudy"),
      createForecastItem("2026-07-08T15:00:00+07:00", 30, "few clouds")
    ]
  };

  const forecasts = service.mapToDailyForecasts(response);

  assert.deepEqual(forecasts, [
    {
      date: "2026-07-07",
      hour: 12,
      temperature: 31,
      description: "clear sky"
    },
    {
      date: "2026-07-08",
      hour: 9,
      temperature: 27,
      description: "cloudy"
    }
  ]);
});

function createForecastItem(localDateTime, temperature, description) {
  const unixTimestampSeconds = Math.floor(new Date(localDateTime).getTime() / 1000);

  return {
    dt: unixTimestampSeconds,
    main: {
      temp: temperature
    },
    weather: [
      {
        description
      }
    ]
  };
}
