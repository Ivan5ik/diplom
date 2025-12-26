import React, { FC, useEffect, useState } from 'react';

import { Navigation, Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';

import './styles.css';

interface ImgProps {
	mainImage: number;
	images: string[];
}

const CarImageCarousel: FC<ImgProps> = ({ mainImage, images }) => {
	const initialImage = images[mainImage - 1] ? images[mainImage - 1] : null;
	const [displayedImage, setDisplayedImage] = useState(initialImage);

	const handleClick = (index: number) => {
		if (images && images[index]) {
			setDisplayedImage(images[index]);
		}
	};

	useEffect(() => {
		const newIndex = mainImage - 1;
		if (newIndex >= 0 && images && images[newIndex]) {
			setDisplayedImage(images[newIndex]);
		}
	}, [mainImage, images]);

	return (
		<div className="swiper-container">
			<img
				alt="car"
				src={displayedImage ? displayedImage : '/img/defaultCar.png'}
			/>

			<Swiper
				className="swiper-js"
				modules={[Navigation, Pagination]}
				navigation
				pagination={{
					clickable: true,
				}}
				slidesPerView={3}
			>
				{images?.map((image, index) => (
					<SwiperSlide className="swiperjs-slide" key={index}>
						<img alt="car" onClick={() => handleClick(index)} src={image} />
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	);
};
export default CarImageCarousel;
