import React from "react";
import { Box, Typography } from "@mui/material";

const DestinationCard = ({ title, tours, image }) => {
  return (
    <Box 
      sx={{ 
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center", 
        textAlign: "center",
        cursor: "pointer",
        "&:hover .destination-image": {
          transform: "scale(1.05)"
        }
      }}
    >
      <Box
        sx={{
          width: "110px",
          height: "140px",
          borderRadius: "55px",
          overflow: "hidden",
          border: "1px solid #f0f0f0",
          boxShadow: "0px 2px 6px rgba(0,0,0,0.03)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Box
          component="img"
          src={image}
          alt={title}
          className="destination-image"
          sx={{
            width: "1full",
            height: "1full",
            objectFit: "cover",
            transition: "transform 0.3s ease"
          }}
        />
      </Box>

      <Typography
        variant="h3"
        sx={{
          mt: "16px",
          fontWeight: 700,
          color: "#111827",
          fontSize: "14px",
          letterSpacing: "-0.01em",
          lineHeight: "1.2"
        }}
      >
        {title}
      </Typography>

      <Typography
        variant="body2"
        sx={{
          mt: "4px",
          color: "#9ca3af",
          fontSize: "12px",
          fontWeight: 400
        }}
      >
        {tours}
      </Typography>
    </Box>
  );
};

export default DestinationCard;