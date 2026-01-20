const API_KEY ='8b65e57d1887c7d3f636de34020d698b';
export async function fetchWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('City not found');
  }

  const data = await response.json();

  return {
    city: data.name,
    temperature: data.main.temp,
    description: data.weather[0].description,
    weatherMain: data.weather[0].main,
    descriptionMain: data.weather[0].description,
    main: data.main,
    humidity: data.main.humidity,
    wind: data.wind.speed,
    icon: data.weather[0].icon
  };
}

export async function fetchForecast(city){
  const API_KEY ='8b65e57d1887c7d3f636de34020d698b';
  const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`);

 if(!response.ok){
  throw new Error("Forecast data not found");
 }

 const data = await response.json();
 return data.list;
}
