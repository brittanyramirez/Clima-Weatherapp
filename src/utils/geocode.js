const axios = require('axios')

const geocode = async (address) => {
    if (!address) {
        throw new Error('Address is required')
    }

    const apiKey = process.env.OPENWEATHER_API_KEY

    if (!apiKey) {
        throw new Error('API key missing')
    }

    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
        address
    )}&limit=1&appid=${apiKey}`

    const response = await axios.get(url)

    if (!response.data || response.data.length === 0) {
        throw new Error('Location not found')
    }

    const data = response.data[0]

    return {
        latitude: data.lat,
        longitude: data.lon,
        location: data.name
    }
}

module.exports = geocode

