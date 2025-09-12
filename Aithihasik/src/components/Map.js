import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../components/Map.css";

//Red pin
const redPin = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Example place markers
const markers = [
  {
    name: "Kailasa Temple",
    position: [20.0238, 75.1791],
    img: "/temple images/kailash_temple.jpg",
    desc: "Famous Temple located in Maharshtra"
  },
  {
    name: "Konark Sun Temple",
    position: [19.8876, 86.0945],
    img: "/temple images/konark_temple.jpg",
    desc: "UNESCO World Heritage Site in Odisha.",
  },
  {
    name: "Bateshwar Temple",
    position: [26.2261, 78.0314],
    img: "/temple images/Bateshwar_temple.jpg",
    desc: "A reclaimed forest of shrines in Central India.Morena, MP",
  },
  {
    name: "Airavatesvara Temple",
    position: [10.9571, 79.3558],
    img: "/temple images/Airavatesvar_temple.jpg",
    desc: "A Chola jewel in Tamil Nadu’s heritage triangle",
  },
  {
    name: "Brihadeeswarar Temple",
    position: [10.7828, 79.1318],
    img: "/temple images/Brihadeeswarar_temple.jpg",
    desc: "A towering Chola marvel inscribed in world heritage.Thanjavur, Tamil Nadu",
  },
  {
    name: "Chausath Yogini Temple",
    position: [26.2205, 77.9632],
    img: "/temple images/Chausath_yogini_temple.jpg",
    desc: "Sacred geometry in stone — rare Yogini shrines in open-air circular form",
  },
  {
    name: "Rani ki vav Temple",
    position: [23.8589, 72.1019],
    img: "/temple images/Rani_ki_vav.jpg",
    desc: "A subterranean stepwell etched into world heritage.Patan, Gujarat",
  },
  {
    name: "Padmanabhaswamy Temple",
    position: [8.4826, 76.9436],
    img: "/temple images/padmaswami.jpg",
    desc: "One of the richest and oldest Vishnu temples",
  }
];

export default function IndiaMap() {

  return (

    <div class="outer_box">
      <h1 class="h1">Interactive Heritage Map</h1>
      <p class="subheading">Explore India's magnificient temples, monuments and heritage sites</p>
      <div style={{ display: "flex",gap:"10px", paddingLeft:"53px" }}>
        <input type="text" placeholder="Search by site name or state..." style={{ width: "700px", padding: "8px" , radius:"50%"}} />
        <form >
          <select id="category" name="category" style={{ width: "300px", padding: "7px", breadth: "10px" }}>
            <option value="" disabled selected >Choose a category</option>
            <option value="temples">Temples</option>
            <option value="monuments">Monuments</option>
            <option value="heritage">Heritage Sites</option>
          </select>
        </form>
        <form >
          <select id="category" name="category" style={{ width: "300px", padding: "7px", breadth: "10px" }}>
            <option value="" disabled selected >Select a place</option>
            <option value="temples">Madhya pradesh</option>
            <option value="monuments">Maharashtra</option>
            <option value="heritage">Tamil Nadu</option>
            <option value="heritage">Gujarat</option>
            <option value="heritage">Kerala</option>
          </select>
        </form>
      </div>
      <br />
      <div style={{
        height: "700px", // smaller height
        maxWidth: "1200px", // restrict width
        margin: "0 auto", // center horizontally
        border: "2px solid black",
        borderRadius: "12px",
        overflow: "hidden"
      }}>
        <MapContainer
          center={[22.9734, 78.6569]}
          zoom={5}
          style={{ height: "100%", width: "100%" }} // fills parent div
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          />
          <div id="mapCard" class="map-overlay-card">
          Click pins to explore
          </div>
          {markers.map((Place, idx) => (
            <Marker key={idx} position={Place.position} icon={redPin}>
              <Popup>
                <div
                  style={{
                    width: "200px",
                    borderRadius: "12px",
                    overflow: "hidden",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
                    fontFamily: "Arial, sans-serif",
                  }}
                >
                  <img
                    src={Place.img}
                    alt={Place.name}
                    style={{
                      width: "100%",
                      height: "120px",
                      objectFit: "cover",
                    }}
                  />
                  <div style={{ padding: "8px" }}>
                    <h3 style={{ margin: "0 0 5px 0", fontSize: "16px", color: "#333" }}>
                      {Place.name}
                    </h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "#666" }}>
                      {Place.desc}
                    </p>
                  </div>
                  <a style={{ padding: "8px" }} href="/about">
                    Know more about this
                  </a>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

    </div>
  );
}