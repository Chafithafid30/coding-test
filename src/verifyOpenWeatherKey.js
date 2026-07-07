import "./loadEnvironment.js";

const FORECAST_API_URL = "https://api.openweathermap.org/data/2.5/forecast";

function maskApiKey(apiKey) {
  if (!apiKey) {
    return "(empty)";
  }

  return `${apiKey.slice(0, 4)}...${apiKey.slice(-4)}`;
}

async function verifyOpenWeatherKey() {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    throw new Error("OPENWEATHER_API_KEY is required.");
  }

  const url = new URL(FORECAST_API_URL);
  url.searchParams.set("q", "Jakarta,ID");
  url.searchParams.set("appid", apiKey);
  url.searchParams.set("units", "metric");
  url.searchParams.set("cnt", "1");

  console.log(`Checking OpenWeather API key: ${maskApiKey(apiKey)}`);

  const response = await fetch(url);
  const responseBody = await response.text();

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error(
        "OpenWeather API key is invalid or not active yet. Confirm your OpenWeather email, wait a few minutes, then try again.",
      );
    }

    throw new Error(`OpenWeather API key check failed: ${response.status} ${responseBody}`);
  }

  console.log("OpenWeather API key is valid.");
}

verifyOpenWeatherKey().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
