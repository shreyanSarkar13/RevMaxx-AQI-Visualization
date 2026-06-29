let map = L.map('map');
const kolkataBounds = [
    [22.25, 88.15], 
    [22.75, 88.55]  
];
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 10,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

map.fitBounds(kolkataBounds);

const cities = [
    { name: "Kolkata", lat: 22.5726, lng: 88.3639, aqi: 120 },
    { name: "Howrah", lat: 22.5958, lng: 88.2636, aqi: 95 },
    { name: "Salt Lake", lat: 22.5810, lng: 88.4120, aqi: 80 },
    { name: "New Town", lat: 22.6235, lng: 88.4508, aqi: 70 },
    { name: "Dum Dum", lat: 22.6335, lng: 88.4228, aqi: 110 },
    { name: "Baranagar", lat: 22.6461, lng: 88.3762, aqi: 96 },
    { name: "Barasat", lat: 22.7262, lng: 88.4750, aqi: 144 },
    { name: "Bidhannagar", lat: 22.5869, lng: 88.4103, aqi: 152},
    { name: "Barrackpore", lat: 22.7663, lng: 88.3431, aqi: 159 }
];

let color = "";
let status = "";
cities.forEach(city =>{
    if(city.aqi > 0 && city.aqi <= 50){
        color = "green";
        status = "Good";
    }
    if(city.aqi > 50 && city.aqi <= 100){
        color = "yellow";
        status = "Satisfactory";
    }
    if(city.aqi > 100 && city.aqi <= 200){
        color = "orange";
        status = "Unhealthy";
    }
    if(city.aqi > 200 && city.aqi <= 300){
        color = "purple";
        status = "Very Unhealthy";
    }
    if(city.aqi > 300 && city.aqi <= 500){
        color = "maroon";
        status = "Hazardous";
    }
    L.marker([city.lat,city.lng])
    .addTo(map)
    .bindPopup(`<div class = "city-details">
                    <b>
                        ${city.name}
                    </b><br>
                    AQI: ${city.aqi}<br>
                    <b>
                        ${status}
                    </b>
                    <span style="color:${color};font-size:18px">●</span>
                </div>`);
});


