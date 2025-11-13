/* global L */
import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

    export default function TNHospitalMapView() {
      const mapRef = useRef(null);
      const [selectedDistrict, setSelectedDistrict] = useState("");
      const [map, setMap] = useState(null);
      const markersRef = useRef([]);
     const redDivIcon = L.divIcon({
      html: `
        <div style="
          width: 26px;
          height: 26px;
          background-color: white;
          border-radius: 50%;
          box-shadow: 0 0 5px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="
            position: relative;
            width: 14px;
            height: 14px;
          ">
            <div style="
              position: absolute;
              top: 50%;
              left: 0;
              width: 100%;
              height: 4px;
              background-color: #d80027;
              transform: translateY(-50%);
              border-radius: 2px;
            "></div>
            <div style="
              position: absolute;
              left: 50%;
              top: 0;
              width: 4px;
              height: 100%;
              background-color: #d80027;
              transform: translateX(-50%);
              border-radius: 2px;
            "></div>
          </div>
        </div>
      `,
      iconSize: [26, 26],
      className: ""
    });
    
    
    
      const hospitalsData = {
        "Ariyalur": [
        { name: "Ariyalur Govt Hospital", lat: 11.1384, lng: 79.0782 },
        { name: "Jayankondam GH", lat: 11.2167, lng: 79.3667 },
        { name: "Sendurai GH", lat: 11.3256, lng: 79.2211 }
      ],
      "Chengalpattu": [
        { name: "Chengalpattu GH", lat: 12.6929, lng: 79.9782 },
        { name: "Tambaram GH", lat: 12.9246, lng: 80.1277 },
        { name: "Pallavaram GH", lat: 12.9675, lng: 80.1490 }
      ],
      "Chennai": [
        { name: "Rajiv Gandhi GH", lat: 13.0827, lng: 80.2707 },
        { name: "Stanley Medical College", lat: 13.0981, lng: 80.2895 },
        { name: "Kilpauk Medical College", lat: 13.0822, lng: 80.2493 }
      ],
      "Coimbatore": [
        { name: "Coimbatore Medical College", lat: 11.0183, lng: 76.9725 },
        { name: "ESI Hospital", lat: 11.0151, lng: 76.9680 },
        { name: "Pollachi GH", lat: 10.6562, lng: 77.0081 }
      ],
      "Cuddalore": [
        { name: "Cuddalore GH", lat: 11.7456, lng: 79.7675 },
        { name: "Chidambaram GH", lat: 11.3994, lng: 79.6911 },
        { name: "Panruti GH", lat: 11.7766, lng: 79.5526 }
      ],
      "Dharmapuri": [
        { name: "Dharmapuri GH", lat: 12.1260, lng: 78.1575 },
        { name: "Palacode GH", lat: 12.2997, lng: 78.0013 },
        { name: "Harur GH", lat: 12.0530, lng: 78.5056 }
      ],
      "Dindigul": [
        { name: "Dindigul GH", lat: 10.3624, lng: 77.9695 },
        { name: "Palani GH", lat: 10.4500, lng: 77.5167 },
        { name: "Nilakottai GH", lat: 10.1667, lng: 77.9000 }
      ],
      "Erode": [
        { name: "Erode GH", lat: 11.3410, lng: 77.7172 },
        { name: "Perundurai GH", lat: 11.2757, lng: 77.5885 },
        { name: "Bhavani GH", lat: 11.4456, lng: 77.6840 }
      ],
      "Kallakurichi": [
        { name: "Kallakurichi GH", lat: 11.7385, lng: 78.9629 },
        { name: "Chinnasalem GH", lat: 11.6881, lng: 78.9243 },
        { name: "Ulundurpet GH", lat: 11.7013, lng: 79.2436 }
      ],
      "Kanchipuram": [
        { name: "Kanchipuram GH", lat: 12.8352, lng: 79.7036 },
        { name: "Uthiramerur GH", lat: 12.6140, lng: 79.7576 },
        { name: "Sriperumbudur GH", lat: 12.9674, lng: 79.9413 }
      ],
      "Kanniyakumari": [
        { name: "Asaripallam GH", lat: 8.1890, lng: 77.4376 },
        { name: "Nagercoil GH", lat: 8.1750, lng: 77.4300 },
        { name: "Kuzhithurai GH", lat: 8.3113, lng: 77.1904 }
      ],
      "Karur": [
        { name: "Karur GH", lat: 10.9601, lng: 78.0766 },
        { name: "Kulithalai GH", lat: 10.9466, lng: 78.4132 },
        { name: "Aravakurichi GH", lat: 10.8782, lng: 77.9582 }
      ],
      "Krishnagiri": [
        { name: "Krishnagiri GH", lat: 12.5186, lng: 78.2137 },
        { name: "Hosur GH", lat: 12.7400, lng: 77.8300 },
        { name: "Uthangarai GH", lat: 12.2000, lng: 78.5333 }
      ],
      "Madurai": [
        { name: "Govt Rajaji Hospital", lat: 9.9301, lng: 78.1142 },
        { name: "Thirumangalam GH", lat: 9.8167, lng: 77.9833 },
        { name: "Melur GH", lat: 10.0333, lng: 78.3333 }
      ],
      "Mayiladuthurai": [
        { name: "Mayiladuthurai GH", lat: 11.1005, lng: 79.6520 },
        { name: "Sembanarkoil GH", lat: 11.0320, lng: 79.7700 },
        { name: "Tharangambadi GH", lat: 11.0227, lng: 79.8561 }
      ],
      "Nagapattinam": [
        { name: "Nagapattinam GH", lat: 10.7636, lng: 79.8406 },
        { name: "Velankanni GH", lat: 10.6820, lng: 79.8500 },
        { name: "Thirukkuvalai GH", lat: 10.6437, lng: 79.5828 }
      ],
      "Namakkal": [
        { name: "Namakkal GH", lat: 11.2183, lng: 78.1672 },
        { name: "Rasipuram GH", lat: 11.4715, lng: 78.1656 },
        { name: "Tiruchengode GH", lat: 11.3800, lng: 77.9833 }
      ],
      "Nilgiris": [
        { name: "Ooty GH", lat: 11.4116, lng: 76.6953 },
        { name: "Coonoor GH", lat: 11.3535, lng: 76.7956 },
        { name: "Gudalur GH", lat: 11.5094, lng: 76.5851 }
      ],
      "Perambalur": [
        { name: "Perambalur GH", lat: 11.2314, lng: 78.8786 },
        { name: "Veppanthattai GH", lat: 11.2833, lng: 78.8000 },
        { name: "Alathur GH", lat: 11.2167, lng: 78.9333 }
      ]
    };
    Object.assign(hospitalsData, {
      "Pudukkottai": [
        { name: "Pudukkottai GH", lat: 10.3813, lng: 78.8214 },
        { name: "Alangudi GH", lat: 10.3756, lng: 79.1931 },
        { name: "Aranthangi GH", lat: 10.1722, lng: 78.9911 }
      ],
      "Ramanathapuram": [
        { name: "Ramanathapuram GH", lat: 9.3724, lng: 78.8308 },
        { name: "Paramakudi GH", lat: 9.5450, lng: 78.5900 },
        { name: "Rameswaram GH", lat: 9.2881, lng: 79.3127 }
      ],
      "Ranipet": [
        { name: "Ranipet GH", lat: 12.9336, lng: 79.3332 },
        { name: "Arcot GH", lat: 12.9054, lng: 79.3190 },
        { name: "Walajapet GH", lat: 12.9264, lng: 79.3640 }
      ],
      "Salem": [
        { name: "Mohan Kumaramangalam GH", lat: 11.6643, lng: 78.1460 },
        { name: "Mettur GH", lat: 11.7902, lng: 77.8013 },
        { name: "Attur GH", lat: 11.5944, lng: 78.6019 }
      ],
      "Sivaganga": [
        { name: "Sivaganga GH", lat: 9.8519, lng: 78.4847 },
        { name: "Karaikudi GH", lat: 10.0732, lng: 78.7817 },
        { name: "Devakottai GH", lat: 9.9486, lng: 78.8213 }
      ],
      "Tenkasi": [
        { name: "Tenkasi GH", lat: 8.9594, lng: 77.3159 },
        { name: "Shencottai GH", lat: 8.9763, lng: 77.2493 },
        { name: "Courtallam GH", lat: 8.9140, lng: 77.2672 }
      ],
      "Thanjavur": [
        { name: "Thanjavur Medical College", lat: 10.7870, lng: 79.1378 },
        { name: "Papanasam GH", lat: 10.9308, lng: 79.2706 },
        { name: "Kumbakonam GH", lat: 10.9601, lng: 79.3791 }
      ],
      "Theni": [
        { name: "Theni GH", lat: 10.0065, lng: 77.4746 },
        { name: "Periyakulam GH", lat: 10.1227, lng: 77.5500 },
        { name: "Bodinayakanur GH", lat: 9.8247, lng: 77.3508 }
      ],
      "Thiruvallur": [
        { name: "Thiruvallur GH", lat: 13.1415, lng: 79.9094 },
        { name: "Avadi GH", lat: 13.1142, lng: 80.1092 },
        { name: "Tiruttani GH", lat: 13.1760, lng: 79.6167 }
      ],
      "Thiruvarur": [
        { name: "Thiruvarur GH", lat: 10.7724, lng: 79.6368 },
        { name: "Mannargudi GH", lat: 10.6646, lng: 79.4500 },
        { name: "Kodavasal GH", lat: 10.9025, lng: 79.5482 }
      ],
      "Thoothukudi": [
        { name: "Thoothukudi GH", lat: 8.7642, lng: 78.1348 },
        { name: "Kovilpatti GH", lat: 9.1675, lng: 77.8681 },
        { name: "Eral GH", lat: 8.6770, lng: 78.0091 }
      ],
      "Tirupathur": [
        { name: "Tirupathur GH", lat: 12.4953, lng: 78.5608 },
        { name: "Vaniyambadi GH", lat: 12.6810, lng: 78.6201 },
        { name: "Ambur GH", lat: 12.7905, lng: 78.7090 }
      ],
      "Tiruppur": [
        { name: "Tiruppur GH", lat: 11.1074, lng: 77.3411 },
        { name: "Avinashi GH", lat: 11.1913, lng: 77.2706 },
        { name: "Uthukuli GH", lat: 11.1746, lng: 77.4292 }
      ],
      "Tiruvannamalai": [
        { name: "Tiruvannamalai GH", lat: 12.2296, lng: 79.0676 },
        { name: "Arani GH", lat: 12.6700, lng: 79.2833 },
        { name: "Cheyyar GH", lat: 12.6604, lng: 79.5375 }
      ],
      "Vellore": [
        { name: "Vellore GH", lat: 12.9165, lng: 79.1325 },
        { name: "Gudiyatham GH", lat: 12.9480, lng: 78.8730 },
        { name: "Vaniyambadi GH", lat: 12.6799, lng: 78.6212 }
      ],
      "Viluppuram": [
        { name: "Viluppuram GH", lat: 11.7586, lng: 79.9275 },
        { name: "Tindivanam GH", lat: 12.2456, lng: 79.6542 },
        { name: "Gingee GH", lat: 12.2520, lng: 79.4204 }
      ],
      "Virudhunagar": [
        { name: "Virudhunagar GH", lat: 9.5692, lng: 77.9629 },
        { name: "Sivakasi GH", lat: 9.4565, lng: 77.7970 },
        { name: "Aruppukkottai GH", lat: 9.5113, lng: 78.1000 }
      ]
    });
        // ➕ Add all other districts here
      
    
      useEffect(() => {
        const mapInstance = L.map(mapRef.current).setView([11.1271, 78.6569], 7);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "&copy; OpenStreetMap contributors"
        }).addTo(mapInstance);
        setMap(mapInstance);
    
        return () => {
          mapInstance.remove();
        };
      }, []);
    
      useEffect(() => {
        if (!map || !selectedDistrict) return;
    
        // Clear old markers
        markersRef.current.forEach(marker => map.removeLayer(marker));
        markersRef.current = [];
    
        const hospitals = hospitalsData[selectedDistrict];
        if (!hospitals || hospitals.length === 0) return;
    
       hospitals.forEach(hospital => {
      const marker = L.marker([hospital.lat, hospital.lng], { icon: redDivIcon })
        .addTo(map)
        .bindPopup(`<b>${hospital.name}</b><br><a href="https://www.google.com/maps/dir/?api=1&destination=${hospital.lat},${hospital.lng}" target="_blank">📍 Get Directions</a>`);
      markersRef.current.push(marker);
    });
    
        map.setView([hospitals[0].lat, hospitals[0].lng], 12);
      }, [selectedDistrict, map]);
    
      return (
        <div style={{ fontFamily: "Segoe UI, sans-serif", backgroundColor: "#f8f9fa" }}>
          <header style={{ backgroundColor: "#0066cc", color: "white", textAlign: "center", padding: "1rem", fontSize: "1.5rem", fontWeight: "bold" }}>
            🗺 Tamil Nadu Government Hospital Map View
          </header>
    
          <select
            onChange={e => setSelectedDistrict(e.target.value)}
            style={{ margin: "1rem auto", padding: "0.5rem", fontSize: "1rem", width: "90%", maxWidth: "400px", display: "block" }}
          >
            <option value="">-- Select a District --</option>
            {Object.keys(hospitalsData).map(district => (
              <option key={district} value={district}>{district}</option>
            ))}
          </select>
    
          <div id="alerts" style={{ color: "red", textAlign: "center", fontWeight: "bold", marginBottom: "0.5rem" }}>
            
          </div>
    
          <div ref={mapRef} id="map" style={{ height: "80vh", width: "100%" }}></div>
    
          <footer style={{ textAlign: "center", padding: "0.8rem", fontSize: "0.9rem", background: "#efefef", color: "#555" }}>
            © 2025 TN Health Project
          </footer>
        </div>
      );
    }
