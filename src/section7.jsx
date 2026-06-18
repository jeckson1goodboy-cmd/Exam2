import React from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import venetsiya from './assets/venetsiya.png'
import Amsterdam from './assets/amsterdam.png'
import budapesht from './assets/budapesht.png'
import lisabon from './assets/lisabon.png'
import london from './assets/london.png'
import otava from './assets/otava.png'
import paris from './assets/Paris.png'

const destinations = [
  { id: 1, name: "Venice", image: venetsiya },
  { id: 2, name: "Amsterdam", image: Amsterdam},
  { id: 3, name: "Budapest", image: budapesht },
  { id: 4, name: "Lisbon", image: lisabon},
  { id: 5, name: "London", image: london },
  { id: 6, name: "Ottawa", image: otava},
  { id: 7, name: "Paris", image: paris},
];

export default function DestinationsSection() {
  return (
    <div className="destinations-section" style={{
      padding: "80px 10%",
      backgroundColor: "#FFFFFF",
      fontFamily: "'Poppins', sans-serif"
    }}>
      
      <style>{`
        @media (max-width: 1024px) {
          .destinations-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 768px) {
          .destinations-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .filters-row { flex-wrap: wrap !important; justify-content: center !important; }
        }
        @media (max-width: 480px) {
          .destinations-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2 style={{ fontSize: "44px", fontWeight: "700", color: "#000000", margin: "0 0 10px 0" }}>
          Popular Destinations
        </h2>
        <p style={{ fontSize: "16px", color: "#666666", margin: "0" }}>
          Favorite destinations based on customer reviews
        </p>
      </div>

      <div className="filters-row" style={{
        display: "flex",
        justifyContent: "center",
        gap: "12px",
        marginBottom: "50px"
      }}>
        {["Categories", "Duration", "Review / Rating", "Price range"].map((filter, index) => (
          <button key={index} style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "10px 20px",
            backgroundColor: "#F1F1F1",
            border: "none",
            borderRadius: "100px",
            color: "#333333",
            fontSize: "14px",
            cursor: "pointer"
          }}>
            {filter} <KeyboardArrowDownIcon style={{ fontSize: "18px" }} />
          </button>
        ))}
      </div>

      <div className="destinations-grid" style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "24px"
      }}>
        {destinations.map((item) => (
          <div key={item.id} style={{
            backgroundColor: "#FFFFFF",
            border: "1px solid #EAEAEA",
            borderRadius: "24px",
            padding: "14px",
            display: "flex",
            flexDirection: "column",
            gap: "16px"
          }}>
            <img src={item.image} alt={item.name} style={{
              width: "100%",
              height: "160px",
              borderRadius: "18px",
              objectFit: "cover"
            }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#000000", margin: "0 0 4px 0" }}>
                  {item.name}
                </h3>
                <p style={{ fontSize: "13px", color: "#888888", margin: "0" }}>
                  356 Tours, 248 Activities
                </p>
              </div>
              <div style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                backgroundColor: "#F5F5F5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer"
              }}>
                <ArrowForwardIcon style={{ fontSize: "14px", color: "#000000" }} />
              </div>
            </div>
          </div>
        ))}

        <div style={{
          backgroundColor: "#FFF200",
          borderRadius: "24px",
          padding: "30px 24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between"
        }}>
          <h3 style={{ fontSize: "24px", fontWeight: "700", color: "#000000", margin: "0", lineHeight: "1.3" }}>
            Crafting Your Perfect Travel Experience
          </h3>
          <button style={{
            backgroundColor: "#000000",
            border: "none",
            borderRadius: "100px",
            padding: "12px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            cursor: "pointer",
            width: "100%",
            marginTop: "20px"
          }}>
            <div style={{ textAlign: "left" }}>
              <span style={{ display: "block", fontSize: "11px", color: "#888888", textTransform: "uppercase" }}>Browse</span>
              <span style={{ fontSize: "14px", color: "#FFFFFF", fontWeight: "600" }}>All destinations</span>
            </div>
            <div style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <ArrowForwardIcon style={{ fontSize: "14px", color: "#000000" }} />
            </div>
          </button>
        </div>

      </div>
    </div>
  );
}