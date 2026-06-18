import React from "react";
import { Box, Typography, Container, Grid, Button, IconButton } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import WestIcon from "@mui/icons-material/West";
import EastIcon from "@mui/icons-material/East";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

import img1 from "./assets/newYork.png";
import img2 from "./assets/krepost.png";
import img3 from "./assets/nishon.png";
import img4 from "./assets/machit.png";

const flightsData = [
    { id: 1, image: img1, from: "Denmark", to: "New York", dateFrom: "09 Jun 2024", dateTo: "16 Jun 2024", price: "288.15", seats: "18" },
    { id: 2, image: img2, from: "Denmark", to: "New York", dateFrom: "09 Jun 2024", dateTo: "16 Jun 2024", price: "288.15", seats: "18" },
    { id: 3, image: img3, from: "Denmark", to: "New York", dateFrom: "09 Jun 2024", dateTo: "16 Jun 2024", price: "288.15", seats: "18" },
    { id: 4, image: img4, from: "Denmark", to: "New York", dateFrom: "09 Jun 2024", dateTo: "16 Jun 2024", price: "288.15", seats: "18" },
];

const FlightCard = ({ image, from, to, dateFrom, dateTo, price, seats }) => {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                bgcolor: "#ffffff",
                borderRadius: "24px",
                overflow: "hidden",
                border: "1px solid #f1f5f9",
                boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.02)",
                width: "100%",
                height: "100%",
            }}
        >
            <Box
                sx={{
                    position: "relative",
                    width: { xs: "100%", sm: "220px", md: "240px" },
                    flexShrink: 0,
                    minHeight: "220px",
                }}
            >
                <Box
                    component="img"
                    src={image}
                    alt={to}
                    sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <IconButton
                    sx={{
                        position: "absolute",
                        top: "16px",
                        left: "16px",
                        bgcolor: "#ffffff",
                        width: "32px",
                        height: "32px",
                        "&:hover": { bgcolor: "#f1f5f9" },
                    }}
                >
                    <FavoriteBorderIcon sx={{ fontSize: "16px", color: "#0f172a" }} />
                </IconButton>
            </Box>

            <Box
                sx={{
                    p: "24px",
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                }}
            >
                <Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: "20px", mb: "12px" }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: "6px", color: "#94a3b8" }}>
                            <CalendarTodayIcon sx={{ fontSize: "14px" }} />
                            <Typography sx={{ fontSize: "12px", fontWeight: 500 }}>{dateFrom}</Typography>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: "6px", color: "#94a3b8" }}>
                            <CalendarTodayIcon sx={{ fontSize: "14px" }} />
                            <Typography sx={{ fontSize: "12px", fontWeight: 500 }}>{dateTo}</Typography>
                        </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: "8px", mb: "20px" }}>
                        <Typography sx={{ fontSize: "20px", fontWeight: 700, color: "#0f172a" }}>{from}</Typography>
                        <SwapHorizIcon sx={{ color: "#64748b" }} />
                        <Typography sx={{ fontSize: "20px", fontWeight: 700, color: "#0f172a" }}>{to}</Typography>
                    </Box>

                    <Box sx={{ display: "flex", itemsAlign: "center", mb: "8px" }}>
                        <Box sx={{ flex: 1 }}>
                            <Typography sx={{ fontSize: "12px", color: "#94a3b8", mb: "4px" }}>Business</Typography>
                            <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "#0f172a" }}>${price}</Typography>
                        </Box>
                        <Box sx={{ borderLeft: "1px dashed #e2e8f0", mx: "24px" }} />
                        <Box sx={{ flex: 1 }}>
                            <Typography sx={{ fontSize: "12px", color: "#94a3b8", mb: "4px" }}>Business</Typography>
                            <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "#0f172a" }}>${price}</Typography>
                        </Box>
                    </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: "24px" }}>
                    <Typography sx={{ fontSize: "13px", color: "#94a3b8" }}>
                        {seats} Seats left
                    </Typography>
                    <Button
                        variant="contained"
                        disableElevation
                        sx={{
                            bgcolor: "#f1f5f9",
                            color: "#0f172a",
                            borderRadius: "100px",
                            px: "20px",
                            py: "8px",
                            fontSize: "12px",
                            fontWeight: 600,
                            textTransform: "none",
                            "&:hover": { bgcolor: "#e2e8f0" },
                        }}
                    >
                        Book Now
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};

const FlightOfferDeals = () => {
    return (
        <Box component="section" sx={{ py: "80px", bgcolor: "#ffffff" }}>
            <Container maxWidth={false} sx={{ maxWidth: "1240px" }}>

                <Box sx={{ textAlign: "center", mb: "48px" }}>
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: "32px", md: "42px" },
                            fontWeight: 800,
                            color: "#0f172a",
                            mb: "12px",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Flight Offer Deals
                    </Typography>
                    <Typography variant="body1" sx={{ color: "#64748b", fontSize: "15px" }}>
                        Competitive fares for your route-specific searches.
                    </Typography>
                </Box>

                <Grid container spacing={3}>
                    {flightsData.map((flight) => (
                        <Grid item key={flight.id} xs={12} lg={6} sx={{ display: "flex" }}>
                            <FlightCard {...flight} />
                        </Grid>
                    ))}
                </Grid>

                <Box sx={{ display: "flex", justifyContent: "center", gap: "12px", mt: "48px" }}>
                    <IconButton
                        sx={{
                            border: "1px solid #e2e8f0",
                            bgcolor: "#f1f5f9",
                            color: "#0f172a",
                            "&:hover": { bgcolor: "#e2e8f0" },
                        }}
                    >
                        <WestIcon sx={{ fontSize: "18px" }} />
                    </IconButton>
                    <IconButton
                        sx={{
                            border: "1px solid #e2e8f0",
                            bgcolor: "#f1f5f9",
                            color: "#0f172a",
                            "&:hover": { bgcolor: "#e2e8f0" },
                        }}
                    >
                        <EastIcon sx={{ fontSize: "18px" }} />
                    </IconButton>
                </Box>

            </Container>
        </Box>
    );
};

export default FlightOfferDeals;