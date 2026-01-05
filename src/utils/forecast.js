const axios = require('axios')

const forecast = async (latitude, longitude, units = 'imperial') => {
  if (latitude === undefined || longitude === undefined) {
    throw new Error('Latitude and longitude are required')
  }

  const apiKey = process.env.OPENWEATHER_API_KEY

  if (!apiKey) {
    throw new Error('API key missing')
  }

  // OpenWeather units:
  // imperial -> Fahrenheit
  // metric   -> Celsius
  // standard -> Kelvin
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=${units}&appid=${apiKey}`

  const response = await axios.get(url)

  if (!response.data || !response.data.main || !response.data.weather) {
    throw new Error('Unable to get forecast data')
  }

  const description = response.data.weather[0].description
  const temperature = response.data.main.temp
  const feelsLike = response.data.main.feels_like

  const unitLabel =
    units === 'imperial' ? '°F' :
    units === 'metric'   ? '°C' : 'K'

  return `It is ${description}. Temperature is ${temperature}${unitLabel}. Feels like ${feelsLike}${unitLabel}.`
}

module.exports = forecast
