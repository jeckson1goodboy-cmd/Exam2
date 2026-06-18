import React from "react";
import { Box, Typography, Container, Grid, Button, IconButton } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import StarIcon from "@mui/icons-material/Star";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PeopleOutlineOutlinedIcon from "@mui/icons-material/PeopleOutlineOutlined";

import img1 from "./assets/plyash.png";
import img2 from "./assets/kreml.png";
import img3 from "./assets/dacha.png";

const toursData = [
    {
        id: 1,
        tag: "Top Rated",
        tagColor: "#ffb100",
        tagBg: "#fffbeb",
        image: img1,
        rating: "4.96",
        reviews: "672",
        title: "California Sunset/Twilight Boat Cruise",
        duration: "2 days 3 nights",
        guests: "4-6 guest",
        price: "48.25",
    },
    {
        id: 2,
        tag: "Best Sale",
        tagColor: "#10b981",
        tagBg: "#ecfdf5",
        image: img2,
        rating: "4.96",
        reviews: "672",
        title: "NYC: Food Tastings and Culture Tour",
        duration: "3 days 3 nights",
        guests: "4-6 guest",
        price: "17.32",
    },
    {
        id: 3,
        tag: "25% Off",
        tagColor: "#ff7a00",
        tagBg: "#fff7ed",
        image: img3,
        rating: "4.96",
        reviews: "672",
        title: "Grand Canyon Horseshoe Bend 2 days",
        duration: "7 days 6 nights",
        guests: "4-6 guest",
        price: "15.63",
    },
];
const RecommendationCard = ({ tag, tagColor, tagBg, image, rating, reviews, title, duration, guests, price }) => {
    return (
        <Box
            sx={{
                bgcolor: "#fff",
                borderRadius: "24px",
                overflow: "hidden",
                boxShadow: "0px 4px 18px rgba(0, 0, 0, 0.04)",
                border: "1px solid #f3f4f6",
                display: "flex",
                flexDirection: "column",
                height: "100%",
            }}
        >
            <Box sx={{ position: "relative", height: "220px", width: "100%" }}>
                <Box
                    component="img"
                    src={image}
                    alt={title}
                    sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />

                <Box
                    sx={{
                        position: "absolute",
                        top: "16px",
                        left: "16px",
                        bgcolor: tagBg,
                        color: tagColor,
                        px: "14px",
                        py: "6px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: 600,
                    }}
                >
                    {tag}
                </Box>

                <IconButton
                    sx={{
                        position: "absolute",
                        top: "16px",
                        right: "16px",
                        bgcolor: "rgba(255, 255, 255, 0.9)",
                        color: "#000",
                        width: "34px",
                        height: "34px",
                        "&:hover": { bgcolor: "#fff" },
                    }}
                >
                    <FavoriteBorderIcon sx={{ fontSize: "18px" }} />
                </IconButton>

                <Box
                    sx={{
                        position: "absolute",
                        bottom: "-14px",
                        left: "16px",
                        bgcolor: "#fff",
                        borderRadius: "20px",
                        px: "12px",
                        py: "4px",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.06)",
                    }}
                >
                    <StarIcon sx={{ color: "#ffb100", fontSize: "16px" }} />
                    <Typography sx={{ fontSize: "12px", fontWeight: 700, color: "#000" }}>
                        {rating}
                    </Typography>
                    <Typography sx={{ fontSize: "12px", color: "#9ca3af" }}>
                        ({reviews} reviews)
                    </Typography>
                </Box>
            </Box>

            <Box sx={{ p: "24px", pt: "28px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                <Typography
                    variant="h4"
                    sx={{
                        fontSize: "18px",
                        fontWeight: 700,
                        color: "#111827",
                        lineHeight: "1.4",
                        mb: "12px",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        height: "50px",
                    }}
                >
                    {title}
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", gap: "16px", mb: "24px" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: "6px", color: "#9ca3af" }}>
                        <AccessTimeIcon sx={{ fontSize: "16px" }} />
                        <Typography sx={{ fontSize: "13px" }}>{duration}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: "6px", color: "#9ca3af" }}>
                        <PeopleOutlineOutlinedIcon sx={{ fontSize: "16px" }} />
                        <Typography sx={{ fontSize: "13px" }}>{guests}</Typography>
                    </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: "auto" }}>
                    <Box sx={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                        <Typography sx={{ fontSize: "20px", fontWeight: 700, color: "#111827" }}>
                            ${price}
                        </Typography>
                        <Typography sx={{ fontSize: "13px", color: "#9ca3af" }}>
                            / person
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        disableElevation
                        sx={{
                            bgcolor: "#f3f4f6",
                            color: "#111827",
                            borderRadius: "12px",
                            px: "16px",
                            py: "8px",
                            fontSize: "13px",
                            fontWeight: 600,
                            textTransform: "none",
                            "&:hover": { bgcolor: "#e5e7eb" },
                        }}
                    >
                        Book Now
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};

const RecommendedForYou = () => {
    return (
        <Box component="section" sx={{ py: "80px", bgcolor: "#fff" }}>
            <Container maxWidth={false} sx={{ maxWidth: "1240px" }}>

                <Box sx={{ textAlign: "center", mb: "48px" }}>
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: "28px", md: "36px" },
                            fontWeight: 800,
                            color: "#111827",
                            mb: "12px",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Recommended For You
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            color: "#6b7280",
                            fontSize: "15px",
                        }}
                    >
                        The best booking platform you can trust
                    </Typography>
                </Box>

                <Grid container spacing={4} sx={{ display: "flex", alignItems: "stretch" }}>
                    {toursData.map((tour) => (
                        <Grid item key={tour.id} size={{ xs: 12, sm: 6, md: 4 }} sx={{ display: "flex" }}>
                            <Box sx={{ width: "100%", display: "flex" }}>
                                <RecommendationCard {...tour} />
                            </Box>
                        </Grid>
                    ))}
                </Grid>
                <Grid container spacing={4} sx={{ display: "flex", alignItems: "stretch" , marginTop:'30px'}}>
                    {toursData.map((tour) => (
                        <Grid item key={tour.id} size={{ xs: 12, sm: 6, md: 4 }} sx={{ display: "flex" }}>
                            <Box sx={{ width: "100%", display: "flex" }}>
                                <RecommendationCard {...tour} />
                            </Box>
                        </Grid>
                    ))}
                </Grid>

            </Container>
        </Box>
    );
};

export default RecommendedForYou;