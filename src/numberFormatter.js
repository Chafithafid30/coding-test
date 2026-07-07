const FOO = "Foo";
const BAR = "Bar";
const FOO_BAR = "FooBar";

export function isPrime(number) {
  if (number < 2) {
    return false;
  }

  for (let divisor = 2; divisor <= Math.sqrt(number); divisor += 1) {
    if (number % divisor === 0) {
      return false;
    }
  }

  return true;
}

export function formatNumber(number) {
  if (number % 15 === 0) {
    return FOO_BAR;
  }

  if (number % 3 === 0) {
    return FOO;
  }

  if (number % 5 === 0) {
    return BAR;
  }

  return String(number);
}

export function generateReverseNumberOutput(start = 1, end = 100) {
  const formattedNumbers = [];

  for (let number = end; number >= start; number -= 1) {
    if (!isPrime(number)) {
      formattedNumbers.push(formatNumber(number));
    }
  }

  return formattedNumbers.join(", ");
}
