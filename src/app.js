// Load environment variables
require("dotenv").config()

// Core modules
const path = require("path")

// Third-party modules
const express = require("express")
const hbs = require("hbs")

// Weather utilities
const geocode = require("./utils/geocode")
const forecast = require("./utils/forecast")

// App + port
const app = express()
const port = process.env.PORT || 3000


// PATH CONFIGURATION
const publicDirectoryPath = path.join(__dirname, "../public")
const viewsPath = path.join(__dirname, "../templates/views")
const partialsPath = path.join(__dirname, "../templates/partials")


// HANDLEBARS SETUP
app.set("view engine", "hbs")
app.set("views", viewsPath)
hbs.registerPartials(partialsPath)


// STATIC ASSETS
app.use(express.static(publicDirectoryPath))


// ROUTES

// Home
app.get("", (req, res) => {
  res.render("index", {
    title: "Weather",
    name: "Brittany Ramirez"
  })
})

// About
app.get("/about", (req, res) => {
  res.render("about", {
    title: "About Me",
    name: "Brittany Ramirez"
  })
})

// Help
app.get("/help", (req, res) => {
  res.render("help", {
    title: "Help",
    helpText: "This is some helpful text.",
    name: "Brittany Ramirez"
  })
})

// Weather API endpoint
app.get("/weather", async (req, res) => {
  try {
    const address = req.query.address
    const units = req.query.units || "imperial"

    if (!address) {
      return res.send({
        error: "You must provide an address."
      })
    }

    const { latitude, longitude, location } = await geocode(address)
    const forecastText = await forecast(latitude, longitude, units)

    res.send({
      forecast: forecastText,
      location,
      address,
      units
    })
  } catch (error) {
    res.send({ error: error.message })
  }
})


// 404 HANDLING (MODERN EXPRESS)

// Help article not found
app.use("/help", (req, res) => {
  res.render("404", {
    title: "404",
    name: "Brittany Ramirez",
    errorMessage: "Help article not found."
  })
})

// General 404
app.use((req, res) => {
  res.render("404", {
    title: "404",
    name: "Brittany Ramirez",
    errorMessage: "Page not found."
  })
})

// SERVER
app.listen(port, () => {
  console.log(`Server is up on port ${port}`)
})
