import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import './styles/Board.css'
import { Pagination, Navigation, Autoplay } from 'swiper/modules'
import { homeSlides, communityPosts } from '../data/homeSlide'

const Board = () => {
  return (
    <section>
      <div>
      <h2>Community Board</h2>
        <Swiper
          loop={true}
          autoplay={true}
          modules={[Navigation, Pagination, Autoplay]}
          pagination={{ clickable: true }}
          slidesPerView={3}
          spaceBetween={5}
          className="post-slider"
        >
          {communityPosts.map(({ id, title, content }) => (
            <SwiperSlide key={id}>
              <div className="post-card">
                <h4>{title}</h4>
                <p>{content}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default Board