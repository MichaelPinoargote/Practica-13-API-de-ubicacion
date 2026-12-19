const UTM = [-1.0447, -80.4559]; // campus UTM (aprox.)
const info = document.getElementById('info');
const estado = document.getElementById('estado');
const boton = document.getElementById('ubicar');
// 1. Mapa centrado en la UTM
const mapa = L.map('mapa').setView(UTM, 15);
const capa = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
L.tileLayer(capa, {
maxZoom: 19,
attribution: '&copy; OpenStreetMap'
}).addTo(mapa);
L.marker(UTM).addTo(mapa).bindPopup('UTM');