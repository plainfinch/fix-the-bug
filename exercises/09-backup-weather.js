// 9. Backup Weather
// The job: Ask for the forecast, and use a backup message when the request fails.
// Hint: When does the failure happen: before or after the function leaves the try block?

export async function forecast(getForecast) {
  try {
    return getForecast();
  } catch {
    return "Forecast unavailable";
  }
}
