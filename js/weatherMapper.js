export function getWeatherMood(weatherMain){
    const moodMap = {
        Clear:{
            bg:"images/sunny.jpg",
            text: [
                 "Sun’s out. Your mood should be too 😎",
                "Perfect day to pretend life is sorted ☀️",
                "Vitamin D loading... 🌞"
            ]
        },
        Clouds:{
            bg:"images/cloudy.jpg",
            text: [
                "Cloudy but still serving main character energy ☁️",
        "Soft skies, soft vibes 🤍",
        "The sun is just shy today"
    ]
    },
        Rain:{
            bg:"images/rainy.jpg",
            text: [ "Rainy days & dramatic thoughts 🌧️",
        "Perfect weather to overthink peacefully",
        "Let it rain. You’re still iconic ☔"]
},
        Snow:{
            bg:"images/snowy.jpg",
            text: [ "Snowflake season ❄️",
        "Cold hands, hot coffee vibes ☕",
        "Everything looks better in snow"]
            },
             Mist: {
      bg: "images/misty.jpg",
      text: [
        "Mysterious weather unlocked 🌫️",
        "Soft focus kind of day",
        "Low visibility, high vibes"
      ]
    },
Haze: {
  bg: "images/cloudy.jpg",
  text: [
    "A little hazy, still iconic 🌫️",
    "City vibes + soft skies",
    "Smoggy but make it aesthetic"
  ]
},
Smoke: {
  bg: "images/cloudy.jpg",
  text: ["Smoky skies, calm mind"]
},

Drizzle: {
  bg: "images/rainy.jpg",
  text: ["Light rain, light thoughts 🌦️"]
},

Thunderstorm: {
  bg: "images/rainy.jpg",
  text: ["Storm energy activated ⛈️"]
},

Fog: {
  bg: "images/misty.jpg",
  text: ["Low visibility, high vibes 🌫️"]
}}
    return moodMap[weatherMain] || {
        bg: "images/default.jpg",
        text: ["Looks like a time huh? Stay fabulous!"] 
    }

}