/*
let student={
    name:"Arc",
    age:20,
    marks:[85,90,78]
};
//convert object into json string
let jsonString=JSON.stringify(student);
console.log("JSON String:",jsonString);

//convert json string into object
let parsedobj=JSON.parse(jsonString);
console.log("parsed object:",parsedobj);

//practice book title author &price
let book=[
    { 
    title:"The jungle book", 
    author:"Arroc", 
    price:495
},
    {
        title:"Stranger things", 
        author:"uhema", 
        price:594
    },
    {
        title:"rich dad poor dad",
        author:"akhila",
        price:500
    },
];
console.log("book title :",book.map(b=>b.title));


//fetch sample json from API
fetch("https://jsonplaceholder.typicode.com/posts/1")
.then(response=>response.json())    // convert to json
.then(data=>console.log("Fetched data:",data))
.catch(error=>console.log("error:",error));


fetch("https://jsonplaceholder.typicode.com/posts/")
.then(response=>response.json())    // convert to json
.then(data=>console.log("Fetched data:",data))
.catch(error=>console.log("error:",error));

fetch("https://jsonplaceholder.typicode.com/users")
.then(res=>res.json())
.then(users=>{
    let output="<h3> user list</h3><ul>";
    users.forEach(user=>{
        output+=`<li>${user.name}-${user.email}<li>`
    })
    output+="<ul>";

    document.body.innerHTML+=output;
});
*/

const cityCoords = {
  "bangalore": { lat: 12.97, lon: 77.59 },
  "delhi": { lat: 28.61, lon: 77.20 },
  "mumbai": { lat: 19.07, lon: 72.87 },
  "london": { lat: 51.51, lon: -0.13 },
  "new york": { lat: 40.71, lon: -74.01 }
};

// Event listener for button
$("#getWeatherBtn").on("click", () => {
  let city = $("#cityInput").val().toLowerCase().trim();

  if (!cityCoords[city]) {
    $("#weather").html("City not in list!");
    return;
  }

  let coords = cityCoords[city];
  let url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;

  fetch(url)
    .then(res => {
      if (!res.ok){
        throw new Error("Network response was not ok");
      }
      return res.json();
    })
    .then(data => {
      if (data.current_weather) {
        $("#weather").html(`
          <h3>Weather in ${city.charAt(0).toUpperCase() + city.slice(1)}</h3>
          <p>🌡️Temp: ${data.current_weather.temperature} °C</p>
          <p>💨Wind: ${data.current_weather.windspeed} km/h</p>
          <p>🕒Time: ${data.current_weather.time}</p>
        `);
      } else {
        $("#weather").html("No data available.");
      }
    })
    .catch(error => {
      console.error(error);
      $("#weather").html("Error fetching data.");
    });
});
