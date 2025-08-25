import React from "react";
import Navbar from "../../Component/Navbar/Navbar";
import "./Home.css";
import { motion } from "framer-motion";
import { GiSpy } from "react-icons/gi";
import { Slide } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay} from "swiper/modules";

const Home = () => {
    const slideImages = [
        { url:"/images/pexels-bertellifotografia-3321796.jpg" },
        { url: "/images/pexels-elmedionoob-33524619.jpg"},
        { url: "/images/pexels-wendywei-3159595.jpg"},
        { url: "/images/pexels-bertellifotografia-18999485.jpg"},
        { url: "/images/pexels-sebastiaan9977-3379255.jpg"}
    ]

  return (
    <>
      <Navbar />
      <input type="text" className="search-bar" placeholder="Explore events around you…" /><span className="serach-icon"><GiSpy /></span><button className="search-btn">search 🔎</button>
      <div>
        <h1 className="event-title">Discover and Create <br /> Nearby Events, Parties <br /> Trainning camps</h1>
        <p className="event-txt ">
            Find the best parties, events, and training <br /> camps
            near you. Join, explore, or connect with <br /> local activities.
            Create your own events or if you’re <br /> a professional or
            instructor, host training camps <br /> to share your expertise
            with the community.
        </p>
      </div>
      <div>
        <img className="shema" src="../images/Modern Engaging Content Steps Infographic Instagram Post.png" alt="" />
      </div>
      <div className="image-slider">
            <Swiper
        spaceBetween={30}
        centeredSlides={true}
        slidesPerView={1}
        loop={true}
        navigation={true}
        autoplay={{
            delay: 1000,
            disableOnInteraction: false, 
        }}
        pagination={{ clickable: true }}
        modules={[Pagination, Navigation, Autoplay]}
        className="mySwiper"
      >
        {slideImages.map((img, idx) => (
          <SwiperSlide key={idx}>
            <img src={img.url} alt={`slide-${idx}`} className="slide-img" />
          </SwiperSlide>
        ))}
      </Swiper>
      </div>
      <div className="navigate-btn">
        
        <button className="start-btn">Get started</button><br />
        <button className="discover-btn">Discover</button><br />
        <button className="create2">Create</button><br />
        <button className="collab-btn">Collaborate</button>
      </div>
      <div>
        <div className="event-container">
            <img src="../images/pexels-icsa-833425-1709003.jpg" alt="" />
            <h1>event title</h1>
            <p>this s an event in rabat city</p>
        </div>

      </div>



    
    </>
  );
};

export default Home;
