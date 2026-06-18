import React from "react";
import { Box, Typography, IconButton, Container } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import img1 from "./assets/6f97e3a068acfe4493ec69b68fc4b62c1136e6c1.png";
import DestinationCard from "./DestinationCard";

const destinationsData = [
    {
        id: 1,
        title: "Eiffel Tower",
        tours: "356 Tours",
        image: img1,
    },
    {
        id: 2,
        title: "Machu Picchu",
        tours: "356 Tours",
        image: img1,
    },
    {
        id: 2,
        title: "Machu Picchu",
        tours: "356 Tours",
        image: img1,
    },
    {
        id: 3,
        title: "Great Wall",
        tours: "356 Tours",
        image: img1,
    },
    {
        id: 4,
        title: "Statue of Liberty",
        tours: "356 Tours",
        image: img1,
    },
    {
        id: 5,
        title: "Taj Mahal",
        tours: "356 Tours",
        image: img1,
    },
    {
        id: 6,
        title: "Opera House",
        tours: "356 Tours",
        image: img1,
    },
    {
        id: 7,
        title: "Colosseum",
        tours: "356 Tours",
        image: img1,
    },
    {
        id: 8,
        title: "Grand Canyon",
        tours: "356 Tours",
        image: img1,
    },
    {
        id: 8,
        title: "Grand Canyon",
        tours: "356 Tours",
        image: img1,
    },
    {
        id: 8,
        title: "Grand Canyon",
        tours: "356 Tours",
        image: img1,
    },
];


const PopularDestinations = () => {
    return (
        <Box component="section" sx={{ py: "60px", width: "100%" }}>
            <Container
                maxWidth="false"
                sx={{ maxWidth: "1380px", position: "relative" }}
            >
                <Box sx={{ textAlign: "center", marginBottom: "48px" }}>
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: "28px", md: "36px" },
                            fontWeight: 700,
                            color: "#000",
                            mb: "8px",
                        }}
                    >
                        Popular Destinations
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            color: "#888888",
                            fontSize: { xs: "14px", md: "16px" },
                        }}
                    >
                        Navigate the Globe with Confidence
                    </Typography>
                </Box>

                <IconButton
                    className="swiper-button-prev-custom"
                    sx={{
                        position: "absolute",
                        left: 0,
                        top: "60%",
                        transform: "translateY(-50%)",
                        zIndex: 10,
                        backgroundColor: "white",
                        color: "#000",
                        width: "40px",
                        height: "40px",
                        "&:hover": { backgroundColor: "white" },
                        display: { xs: "flex", md: "flex" },
                    }}
                >
                    <ArrowBackIosNewIcon sx={{ fontSize: "16px" }} />
                </IconButton>


                <IconButton
                    className="swiper-button-next-custom"
                    sx={{
                        position: "absolute",
                        right: 0,
                        top: "60%",
                        transform: "translateY(-50%)",
                        zIndex: 10,
                        backgroundColor: "#e8e8e8",
                        color: "#000",
                        width: "40px",
                        height: "40px",
                        "&:hover": { backgroundColor: "#d8d8d8" },
                        display: { xs: "flex", md: "flex" },
                    }}
                >
                    <ArrowForwardIosIcon sx={{ fontSize: "16px" }} />
                </IconButton>

                {/* Слайдер */}
                <Box sx={{ px: { xs: 0, md: "50px" } }}>
                    <Swiper
                        navigation={{
                            prevEl: ".swiper-button-prev-custom",
                            nextEl: ".swiper-button-next-custom",
                        }}
                        modules={[Navigation]}
                        className="mySwiper"
                        breakpoints={{
                            425: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            768: {
                                slidesPerView: 4,
                                spaceBetween: 30,
                            },
                            1024: {
                                slidesPerView: 8,
                                spaceBetween: 40,
                            },
                        }}
                    >
                        {destinationsData.map((destination) => (
                            <SwiperSlide key={destination.id}>
                                <DestinationCard
                                    title={destination.title}
                                    tours={destination.tours}
                                    image={destination.image}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </Box>
            </Container>
        </Box>
    );
};

export default PopularDestinations;
