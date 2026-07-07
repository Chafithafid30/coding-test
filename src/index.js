import "./loadEnvironment.js";
import { generateReverseNumberOutput } from "./numberFormatter.js";
import { printJakartaWeatherForecast } from "./printWeatherForecast.js";

console.log("Task 1 - Reverse numbers from 1 to 100");
console.log(generateReverseNumberOutput());
console.log();

try {
  await printJakartaWeatherForecast();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
