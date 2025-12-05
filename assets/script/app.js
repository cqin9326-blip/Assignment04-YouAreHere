'use strict';

mapboxgl.accessToken =
  'pk.eyJ1IjoiZ3VybGlua2F1ciIsImEiOiJjbHExYjM4cHUwNzE3MnBud25qNDlmc2VjIn0.Jeu9BD0h1vILAwXce8dQqw';


const map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/mapbox/streets-v11',
  center: [0, 0], 
  zoom: 18,
  pitch: 50,
});

const marker = new mapboxgl.Marker({ color: '#ff4d2d' });

function getLocation (position) {
  const { latitude, longitude } = position.coords;

  document.getElementById('status').textContent =
    "╰(*°▽°*)╯ Your delivery is on the way! 🚗💨";

  document.getElementById('coords').textContent =
    `Latitude: ${latitude.toFixed(2)} , Longitude: ${longitude.toFixed(2)}`;

  document.getElementById('coords-box').style.display = "inline-block";

  map.setCenter([longitude, latitude]);

  marker.setLngLat([longitude, latitude]).addTo(map);
}



function error() {
  document.getElementById('status').textContent =
    "It is unable to retrieve your location, please check your settings!";
}

const options = {
  enableHighAccuracy: true
};


document.getElementById('locate-btn').addEventListener('click', function () {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(getLocation, error, options);
  } else {
    document.getElementById('status').textContent =
      "Geolocation not supported by your browser.";
  }
});
