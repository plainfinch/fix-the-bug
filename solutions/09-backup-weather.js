// Without await, the function left the try block before the request failed, so
// the catch had nothing to catch. Waiting inside the try fixes it.
export async function forecast(getForecast) {
  try {
    return await getForecast();
  } catch {
    return "Forecast unavailable";
  }
}
