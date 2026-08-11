// Create the map
console.log("map.js loaded")
const map = L.map("map").setView(
    [coordinates[1], coordinates[0]],
    13 //zoom level
);

// Add OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

// Add Marker
L.marker([coordinates[1], coordinates[0]])
    .addTo(map)
    .bindPopup(`
        <b>${listingData.title}</b>
        <br>
        ${listingData.location}, ${listingData.country}
    `)
    .openPopup();