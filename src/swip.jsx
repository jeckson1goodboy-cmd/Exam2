import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import './styles.css';
import { Navigation } from 'swiper/modules';

let image_url = 'https://to-dos-api.softclub.tj/images/';

export default function Swipe({ images }) {
  return (
    <>
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
        {images && images.map((el) => (
          <SwiperSlide key={el.id}>
            <img className='object-contain' src={image_url + el?.imageName} alt="" />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}