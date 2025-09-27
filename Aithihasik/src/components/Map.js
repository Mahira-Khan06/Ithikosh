import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../components/Map.css";
import MarkerClusterGroup from "react-leaflet-cluster";


//Red pin
const redPin = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});
// Cluster icon as small visible dot
const createClusterCustomIcon = function (cluster) {
  return L.divIcon({
    html: `<div style="
      background-color: rgba(200, 0, 0, 0.9);  /* brighter red */
      width: 12px;    /* slightly bigger */
      height: 12px;   /* slightly bigger */
      border-radius: 50%;
      border: 2px solid white;  /* crisp outline */
      box-shadow: 0 0 3px rgba(0,0,0,0.3); /* subtle shadow for visibility */
    "></div>`,
    className: "custom-cluster-icon",
    iconSize: L.point(14, 14, true),  // matches dot size
  });
};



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
  //tamil nadu

  {
    name: "Gangaikonda Cholapuram Temple",
    position: [11.2147, 79.4540],
    img: "/temple images/Gangaikonda.jpg",
    desc: "Chola capital’s majestic shrine.",
  },
  {
    name: "Mahabalipuram Monuments",
    position: [12.6208, 80.1925],
    img: "/temple images/mahabalipuram.jpg",
    desc: "Pallava rock-cut wonders.",
  },
  {
    name: "Madurai Meenakshi Amman Temple",
    position: [12.6208, 80.1925],
    img: "/temple images/meenakshi.jpg",
    desc: "Iconic gopuram-filled shrine.",
  },
  {
    name: "Ramanathaswamy Temple",
    position: [9.2881, 79.3174],
    img: "/temple images/ramanathswamy.jpg",
    desc: "Famous corridor temple at Rameswaram.",
  },
  {
    name: "Kanchipuram Temples",
    position: [12.8352, 79.7000],
    img: "/temple images/kanchipuram.jpg",
    desc: "City of a thousand temples.",
  },
  {
    name: "Chidambaram Nataraja Temple",
    position: [11.3994, 79.6931],
    img: "/temple images/chidambaram.jpg",
    desc: "Shiva as cosmic dancer.",
  },
  {
    name: "Vellore Fort",
    position: [12.9180, 79.1325],
    img: "/temple images/vellorefort.jpg",
    desc: "Granite fort with rich history.",
  },
  {
    name: "Srirangam Ranganathaswamy Temple",
    position: [10.8620, 78.6931],
    img: "/temple images/rangnathswamy.jpg",
    desc: "Largest active Hindu temple, dedicated to Lord Vishnu.",
  },
  // Karnataka
  {
    name: "Hampi Monuments",
    position: [15.3350, 76.4600],
    img: "/temple images/hampi.jpg",
    desc: "Vijayanagara Empire ruins, UNESCO site.",
  },
  {
    name: "Mysore Palace",
    position: [12.3052, 76.6552],
    img: "/temple images/mysore_palace.jpg",
    desc: "Opulent Indo-Saracenic royal palace.",
  },

  // Kerala
  {
    name: "Padmanabhaswamy Temple",
    position: [8.4826, 76.9436],
    img: "/temple images/padmaswami.jpg",
    desc: "One of the richest and oldest Vishnu temples",
  },
  {
    name: "Bekal Fort",
    position: [12.3872, 75.0347],
    img: "/temple images/bekal_fort.jpg",
    desc: "Seaside fort with panoramic views.",
  },

  // Uttar Pradesh
  {
    name: "Taj Mahal",
    position: [27.1751, 78.0421],
    img: "/temple images/tajmahal.jpg",
    desc: "Iconic Mughal mausoleum in Agra.",
  },
  {
    name: "Varanasi Kashi Vishwanath Temple",
    position: [25.3109, 83.0090],
    img: "/temple images/kashi_vishwanath.jpg",
    desc: "Sacred Shiva temple on Ganga’s banks.",
  },
  {
    name: "Ram Mandir",
    position: [26.7956, 82.1944],
    img: "/temple images/rammandir.jpg",
    desc: "Janmbhumi of lord shri Ram",
  },

  // Rajasthan
  {
    name: "Amber Fort",
    position: [26.9855, 75.8513],
    img: "/temple images/amber_fort.jpg",
    desc: "Hill fort near Jaipur with ornate palaces.",
  },
  {
    name: "Chittorgarh Fort",
    position: [24.8894, 74.6426],
    img: "/temple images/chittorgarh.jpg",
    desc: "Largest fort in India with Rajput history.",
  },

  // Andhra Pradesh
  {
    name: "Tirupati Balaji Temple",
    position: [13.6829, 79.3475],
    img: "/temple images/tirupati.jpg",
    desc: "World’s richest and most visited Hindu temple.",
  },
  {
    name: "Undavalli Caves",
    position: [16.5053, 80.6075],
    img: "/temple images/undavalli.jpg",
    desc: "4th-century rock-cut cave temples.",
  },

  // Telangana
  {
    name: "Charminar",
    position: [17.3616, 78.4747],
    img: "/temple images/charminar.jpg",
    desc: "Hyderabad’s iconic 16th-century monument.",
  },
  {
    name: "Golconda Fort",
    position: [17.3833, 78.4011],
    img: "/temple images/golconda.jpg",
    desc: "Medieval fort famous for acoustics and diamonds.",
  },

  // Madhya Pradesh
  {
    name: "Khajuraho Temples",
    position: [24.8318, 79.9199],
    img: "/temple images/khajuraho.jpg",
    desc: "Famous for intricate erotic sculptures.",
  },
  {
    name: "Sanchi Stupa",
    position: [23.4793, 77.7396],
    img: "/temple images/sanchi.jpg",
    desc: "Buddhist stupa built by Ashoka.",
  },

  // Delhi
  {
    name: "Qutub Minar",
    position: [28.5244, 77.1855],
    img: "/temple images/qutub.jpg",
    desc: "Tallest brick minaret in the world.",
  },
  {
    name: "Red Fort",
    position: [28.6562, 77.2410],
    img: "/temple images/redfort.jpg",
    desc: "Mughal fort and UNESCO World Heritage site.",
  },

  // Haryana
  {
    name: "Kurukshetra Brahma Sarovar",
    position: [29.9695, 76.8321],
    img: "/temple images/brahma_sarovar.jpg",
    desc: "Mythical tank linked to Mahabharata.",
  },
  {
    name: "Sheikh Chilli’s Tomb",
    position: [29.9625, 76.8170],
    img: "/temple images/sheikh_chilli.jpg",
    desc: "Mughal-era tomb with Persian influence.",
  },

  // Punjab
  {
    name: "Golden Temple",
    position: [31.6200, 74.8765],
    img: "/temple images/golden_temple.jpg",
    desc: "Holiest Sikh shrine in Amritsar.",
  },
  {
    name: "Jallianwala Bagh",
    position: [31.6206, 74.8805],
    img: "/temple images/jallianwala.jpg",
    desc: "Memorial of 1919 massacre.",
  },

  // Himachal Pradesh
  {
    name: "Hidimba Devi Temple",
    position: [32.2432, 77.1887],
    img: "/temple images/hidimba.jpg",
    desc: "Pagoda-style temple in Manali.",
  },
  {
    name: "Kangra Fort",
    position: [32.1019, 76.2684],
    img: "/temple images/kangra_fort.jpg",
    desc: "Ancient fort with Rajput history.",
  },

  // Uttarakhand
  {
    name: "Kedarnath Temple",
    position: [30.7352, 79.0669],
    img: "/temple images/kedarnath.jpg",
    desc: "One of the Char Dham Shiva shrines.",
  },
  {
    name: "Badrinath Temple",
    position: [30.7446, 79.4930],
    img: "/temple images/uk2.jpg",
    desc: "Sacred Vishnu shrine in Himalayas.",
  },

  // Jammu & Kashmir
  {
    name: "Shankaracharya Temple",
    position: [34.0837, 74.8731],
    img: "/temple images/shankaracharya.jpg",
    desc: "Hilltop Shiva temple overlooking Srinagar.",
  },
  {
    name: "Martand Sun Temple",
    position: [33.7400, 75.2200],
    img: "/temple images/martand.jpg",
    desc: "Ruins of grand Sun temple near Anantnag.",
  },

  // Ladakh
  {
    name: "Thiksey Monastery",
    position: [34.0560, 77.6486],
    img: "/temple images/thiksey.jpg",
    desc: "Largest monastery in central Ladakh.",
  },
  {
    name: "Hemis Monastery",
    position: [33.9125, 77.7074],
    img: "/temple images/hemis.jpg",
    desc: "Famous monastery with annual festival.",
  },

  // Goa
  {
    name: "Basilica of Bom Jesus",
    position: [15.5009, 73.9125],
    img: "/temple images/bom_jesus.jpg",
    desc: "UNESCO World Heritage church in Old Goa."
  },
  {
    name: "Se Cathedral",
    position: [15.5030, 73.9121],
    img: "/temple images/se_cathedral.jpg",
    desc: "Largest church in Asia, built by Portuguese."
  },

  // Sikkim
  {
    name: "Rumtek Monastery",
    position: [27.3254, 88.6122],
    img: "/temple images/rumtek.jpg",
    desc: "One of the largest monasteries in Sikkim."
  },
  {
    name: "Tsomgo Lake",
    position: [27.3747, 88.7622],
    img: "/temple images/tsomgo.jpg",
    desc: "Sacred high-altitude glacial lake."
  },

  // Nagaland
  {
    name: "Kohima War Cemetery",
    position: [25.6747, 94.1086],
    img: "/temple images/kohima_cemetery.jpg",
    desc: "WWII cemetery maintained by Commonwealth."
  },
  {
    name: "Dzukou Valley",
    position: [25.5703, 94.1232],
    img: "/temple images/dzukou.jpg",
    desc: "Scenic valley of flowers on Nagaland-Manipur border."
  },

  // Manipur
  {
    name: "Shree Govindajee Temple",
    position: [24.8170, 93.9368],
    img: "/temple images/govindajee.jpg",
    desc: "Famous Vaishnavite temple in Imphal."
  },
  {
    name: "Loktak Lake",
    position: [24.5790, 93.7830],
    img: "/temple images/loktak.jpg",
    desc: "Largest freshwater lake in northeast India."
  },

  // Mizoram
  {
    name: "Solomon's Temple",
    position: [23.7271, 92.7176],
    img: "/temple images/solomon.jpg",
    desc: "Massive church in Aizawl city."
  },
  {
    name: "Phawngpui National Park",
    position: [22.5511, 93.0484],
    img: "/temple images/phawngpui.jpg",
    desc: "Blue Mountain – highest peak of Mizoram."
  },

  // Meghalaya
  {
    name: "Living Root Bridges",
    position: [25.2976, 91.5822],
    img: "/temple images/root_bridges.jpg",
    desc: "Unique bridges grown from living roots."
  },
  {
    name: "Umiam Lake",
    position: [25.6500, 91.9167],
    img: "/temple images/umiam.jpg",
    desc: "Scenic man-made lake near Shillong."
  },

  // Tripura
  {
    name: "Tripura Sundari Temple",
    position: [23.3340, 91.5043],
    img: "/temple images/tripura_sundari.jpg",
    desc: "One of the 51 Shakti Peethas."
  },
  {
    name: "Neermahal Palace",
    position: [23.5300, 91.2650],
    img: "/temple images/neermahal.jpg",
    desc: "Water palace in the middle of Rudrasagar Lake."
  },

  // Arunachal Pradesh
  {
    name: "Tawang Monastery",
    position: [27.5740, 91.8790],
    img: "/temple images/tawang.jpg",
    desc: "Largest monastery in India, second largest in world."
  },
  {
    name: "Ziro Valley",
    position: [27.5940, 93.8270],
    img: "/temple images/ziro.jpg",
    desc: "Picturesque valley, UNESCO tentative site."
  },

  // Chandigarh (UT)
  {
    name: "Rock Garden",
    position: [30.7520, 76.8100],
    img: "/temple images/rock_garden.jpg",
    desc: "Unique sculpture garden by Nek Chand."
  },
  {
    name: "Sukhna Lake",
    position: [30.7421, 76.8196],
    img: "/temple images/sukhna.jpg",
    desc: "Man-made reservoir at foothills of Himalayas."
  },

  // Andaman & Nicobar Islands
  {
    name: "Cellular Jail",
    position: [11.6721, 92.7500],
    img: "/temple images/cellular_jail.jpg",
    desc: "Colonial-era prison, now national memorial."
  },
  {
    name: "Radhanagar Beach",
    position: [11.9836, 92.9877],
    img: "/temple images/radhanagar.jpg",
    desc: "One of Asia’s best beaches in Havelock Island."
  },

  // Lakshadweep (UT)
  {
    name: "Bangaram Atoll",
    position: [10.9440, 72.2848],
    img: "/temple images/bangaram.jpg",
    desc: "Scenic island famous for lagoons & water sports."
  },
  {
    name: "Minicoy Lighthouse",
    position: [8.2747, 73.0483],
    img: "/temple images/minicoy.jpg",
    desc: "Historic lighthouse with panoramic views."
  },




];

export default function IndiaMap() {

  return (

    <div class="outer_box">
      <h1 className="h1">Interactive Heritage Map</h1>
      <p className="subheading">Explore India's magnificent temples, monuments, and heritage sites</p>

      <div className="form-row">
        <input
          type="text"
          className="search-input"
          placeholder="Search by site name or state..."
        />

        <form>
          <select className="dropdown">
            <option value="" disabled selected>Choose a category</option>
            <option value="temples">Temples</option>
            <option value="monuments">Monuments</option>
            <option value="heritage">Heritage Sites</option>
          </select>
        </form>

        <form>
          <select className="dropdown">
            <option value="" disabled selected>Select a place</option>
            <option value="temples">Madhya Pradesh</option>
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
        border: "3px solid #854627",
        borderRadius: "12px",
        overflow: "hidden"
      }}>
        <MapContainer
          center={[22.9734, 78.6569]}
          zoom={6}
          minZoom={4}                   // optional: zoom bahut door na ho
          maxZoom={18}                  // optional: zyada zoom allowed
          style={{ height: "100%", width: "100%" }} // fills parent div
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          />
          <div id="mapCard" class="map-overlay-card">
            Click pins to explore
          </div>
          {/* Cluster wrapper */}
          <MarkerClusterGroup
            chunkedLoading
            iconCreateFunction={createClusterCustomIcon}
            disableClusteringAtZoom={7}   // State level zoom par cluster break
            maxClusterRadius={20}         // Clusters kam aggressive
            spiderfyOnEveryZoom={false}
            showCoverageOnHover={false}
          >

            {markers.map((Place, idx) => (
              <Marker key={idx} position={Place.position} icon={redPin}>
                <Popup>
                  <div
                    style={{
                      width: "220px",
                      borderRadius: "12px",
                      overflow: "hidden",
                      boxShadow: "0 4px 12px rgba(133, 70, 39, 0.7)",
                      fontFamily: "sans-serif",
                      background: "white"
                    }}
                  >
                    {/* Image */}
                    <img
                      src={Place.img}
                      alt={Place.name}
                      style={{
                        width: "100%",
                        height: "120px",
                        objectFit: "cover"
                      }}
                    />

                    {/* Content */}
                    <div style={{ padding: "10px" }}>
                      <h3
                        style={{
                          fontSize: "16px",
                          margin: "5px 0",
                          fontWeight: "600",
                          color: "#854627"
                        }}
                      >
                        {Place.name}
                      </h3>
                      <p
                        style={{
                          fontSize: "13px",
                          margin: "0 0 10px",
                          fontStyle: "italic",
                          color: "#555"
                        }}
                      >
                        {Place.desc}
                      </p>

                      {/* Button */}
                      <a
                        href="#"
                        style={{
                          display: "inline-block",
                          padding: "6px 10px",
                          fontSize: "13px",
                          background: "linear-gradient(90deg, #241705, #bc430d)",
                          color: "white",
                          borderRadius: "6px",
                          textDecoration: "none",
                          fontWeight: "500",
                          transition: "0.3s"
                        }}
                        onMouseOver={(e) => (e.target.style.opacity = "0.8")}
                        onMouseOut={(e) => (e.target.style.opacity = "1")}
                      >
                        Know more →
                      </a>
                    </div>
                  </div>
                </Popup>

              </Marker>
            ))}
          </MarkerClusterGroup>
        </MapContainer>
      </div>

    </div>
  );
}