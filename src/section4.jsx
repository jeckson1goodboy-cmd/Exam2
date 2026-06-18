import React from "react";
import { Box, Typography, Container } from "@mui/material";

const statsData = [
  { id: 1, value: "168k", label: "Happy Clients" },
  { id: 2, value: "+45k", label: "Destinations" },
  { id: 3, value: "+49", label: "Global Branch" },
  { id: 4, value: "+26k", label: "Campaigns" },
];

const TravelStatsBanner = () => {
  return (
    <Container maxWidth={false} sx={{ maxWidth: "1240px", my: "40px" }}>
      <Box
        sx={{
          bgcolor: "#000000",
          borderRadius: "32px",
          py: { xs: "40px", md: "60px" },
          px: { xs: "20px", md: "40px" },
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-around",
          alignItems: "center",
          gap: { xs: "40px", md: "0px" },
        }}
      >
        {statsData.map((stat, index) => (
          <Box
            key={stat.id}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              flex: 1,
              position: "relative",
              width: "100%",
              "&::after": {
                content: '""',
                position: "absolute",
                right: 0,
                top: "15%",
                height: "70%",
                width: "1px",
                bgcolor: "rgba(255, 255, 255, 0.15)",
                display: {
                  xs: "none",
                  md: index === statsData.length - 1 ? "none" : "block",
                },
              },
            }}
          >
            <Typography
              variant="h2"
              sx={{
                color: "#ffffff",
                fontSize: { xs: "38px", md: "46px" },
                fontWeight: 800,
                fontFamily: "sans-serif",
                lineHeight: 1.2,
                mb: "6px",
                letterSpacing: "-0.02em",
              }}
            >
              {stat.value}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#9ca3af",
                fontSize: { xs: "13px", md: "14px" },
                fontWeight: 500,
                letterSpacing: "0.01em",
              }}
            >
              {stat.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Container>
  );
};

export default TravelStatsBanner;