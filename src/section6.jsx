import React from "react";
import HandshakeIcon from "@mui/icons-material/Handshake";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import SecurityIcon from "@mui/icons-material/Security";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

import loveSectionImg from "./assets/img-love.png.png"; 

export default function Section6() {
  return (
    <div className="section-container" style={{ 
      display: "flex", 
      flexDirection: "row",
      alignItems: "center", 
      justifyContent: "space-between",
      padding: "80px 10%", 
      backgroundColor: "#FDF3ED",
      fontFamily: "'Poppins', 'Segoe UI', sans-serif",
      flexWrap: "wrap",
      gap: "40px"
    }}>
      
      <style>{`
        @media (max-width: 900px) {
          .section-container {
            flex-direction: column !important;
            padding: 40px 20px !important;
            text-align: center !important;
          }
          .left-side, .right-side {
            width: 100% !important;
            flex: none !important;
            padding-left: 0 !important;
          }
          .right-side h2 {
            font-size: 36px !important;
          }
          .right-side p {
            font-size: 16px !important;
            margin-bottom: 30px !important;
          }
          .features-grid {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
          .feature-item {
            align-items: center !important;
            text-align: center !important;
          }
        }
      `}</style>
      
      <div className="left-side" style={{ flex: "1", display: "flex", justifyContent: "center", minWidth: "280px" }}>
        <img 
          src={loveSectionImg} 
          alt="You will love us" 
          style={{ width: "100%", maxWidth: "500px", height: "auto" }} 
        />
      </div>

      <div className="right-side" style={{ flex: "1.2", paddingLeft: "60px", minWidth: "280px" }}>
        <h2 style={{ fontSize: "52px", fontWeight: "700", color: "#000000", margin: "0 0 15px 0", lineHeight: "1.2" }}>
          You will love us
        </h2>
        <p style={{ fontSize: "20px", color: "#666666", margin: "0 0 50px 0", fontWeight: "400" }}>
          Because more than 268 other customers have loved us too
        </p>

        <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px 30px" }}>
          
          <div className="feature-item" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div className="icon-wrapper" style={{ 
              backgroundColor: "#FFFFFF", 
              width: "55px", 
              height: "55px", 
              borderRadius: "16px", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.03)"
            }}>
              <SecurityIcon style={{ color: "#FFB000", fontSize: "26px" }} />
            </div>
            <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#000000", margin: "5px 0 0 0" }}>
              Security Assurance
            </h3>
            <p style={{ fontSize: "14px", color: "#666666", lineHeight: "1.6", margin: "0" }}>
              Demonstrates commitment to user data security through encryption and secure payment practices
            </p>
            <a href="#" style={{ fontSize: "14px", fontWeight: "600", color: "#000000", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "5px", marginTop: "4px" }}>
              Learn More <span style={{ fontSize: "16px" }}>&rarr;</span>
            </a>
          </div>

          <div className="feature-item" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div className="icon-wrapper" style={{ 
              backgroundColor: "#FFFFFF", 
              width: "55px", 
              height: "55px", 
              borderRadius: "16px", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.03)"
            }}>
              <SupportAgentIcon style={{ color: "#FF4E3E", fontSize: "26px" }} />
            </div>
            <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#000000", margin: "5px 0 0 0" }}>
              Customer Support
            </h3>
            <p style={{ fontSize: "14px", color: "#666666", lineHeight: "1.6", margin: "0" }}>
              Demonstrates commitment to user data security through encryption and secure payment practices
            </p>
            <a href="#" style={{ fontSize: "14px", fontWeight: "600", color: "#000000", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "5px", marginTop: "4px" }}>
              Learn More <span style={{ fontSize: "16px" }}>&rarr;</span>
            </a>
          </div>

          <div className="feature-item" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div className="icon-wrapper" style={{ 
              backgroundColor: "#FFFFFF", 
              width: "55px", 
              height: "55px", 
              borderRadius: "16px", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.03)"
            }}>
              <HandshakeIcon style={{ color: "#FF9F59", fontSize: "26px" }} />
            </div>
            <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#000000", margin: "5px 0 0 0" }}>
              Transparent Policies
            </h3>
            <p style={{ fontSize: "14px", color: "#666666", lineHeight: "1.6", margin: "0" }}>
              Demonstrates commitment to user data security through encryption and secure payment practices
            </p>
            <a href="#" style={{ fontSize: "14px", fontWeight: "600", color: "#000000", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "5px", marginTop: "4px" }}>
              Learn More <span style={{ fontSize: "16px" }}>&rarr;</span>
            </a>
          </div>

          <div className="feature-item" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div className="icon-wrapper" style={{ 
              backgroundColor: "#FFFFFF", 
              width: "55px", 
              height: "55px", 
              borderRadius: "16px", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.03)"
            }}>
              <AssignmentTurnedInIcon style={{ color: "#00D4C5", fontSize: "26px" }} />
            </div>
            <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#000000", margin: "5px 0 0 0" }}>
              Reputable Affiliations
            </h3>
            <p style={{ fontSize: "14px", color: "#666666", lineHeight: "1.6", margin: "0" }}>
              Demonstrates commitment to user data security through encryption and secure payment practices
            </p>
            <a href="#" style={{ fontSize: "14px", fontWeight: "600", color: "#000000", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "5px", marginTop: "4px" }}>
              Learn More <span style={{ fontSize: "16px" }}>&rarr;</span>
            </a>
          </div>

        </div>
      </div>

    </div>
  );
}