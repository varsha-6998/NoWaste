// Default to Vijaynagar, Bangalore
const defaultLat = 12.9719;
const defaultLng = 77.5641;
const defaultZoom = 13;

var map = L.map('map').setView([defaultLat, defaultLng], defaultZoom);

// Add OpenStreetMap tile layer
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
  maxZoom: 20,
  attribution: '© OpenStreetMap, © CartoDB'
}).addTo(map);

// Try to get user's location and recenter
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      map.setView([lat, lng], 15);

      L.marker([lat, lng]).addTo(map)
        .bindPopup("You are here")
        .openPopup();
    },
    (error) => {
      console.warn(`Geolocation failed: ${error.message}`);
      // fallback stays at default
    }
  );
} else {
  console.warn("Geolocation not supported by this browser.");
}

// Search functionality with OpenStreetMap Nominatim API
let searchMarker;
let searchTimeout;

document.getElementById('searchBox').addEventListener('input', function(e) {
  const query = e.target.value.trim();

  if (searchTimeout) clearTimeout(searchTimeout);

  if (query.length < 3) return; // wait for 3+ chars

  searchTimeout = setTimeout(() => {
    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`)
      .then(res => res.json())
      .then(results => {
        if (results && results.length > 0) {
          const place = results[0];
          const lat = place.lat;
          const lon = place.lon;

          map.setView([lat, lon], 15);

          if (searchMarker) {
            searchMarker.setLatLng([lat, lon]);
          } else {
            searchMarker = L.marker([lat, lon]).addTo(map);
          }

          searchMarker.bindPopup(place.display_name).openPopup();
        }
      })
      .catch(err => {
        console.error('Geocoding error:', err);
      });
  }, 500);
});
