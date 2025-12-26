import React from 'react';

import {
	TextAchievements,
	DivAchievements,
	ContainerWhyUs,
	DivFlexColumn,
	ContainerInfo,
	MainTitle,
	Container,
	SpanAbout,
	SpanWhyUs,
	DivPage,
	Letter,
	Title,
	Flex,
	Img,
	Text,
} from './style';

const AboutUs = () => {
	return (
		<>
			<Flex>
				<MainTitle>
					<Letter>S</Letter>peed <Letter>M</Letter>otors
				</MainTitle>
				<ContainerInfo>
					<Text>
						Українська, динамічно розвивається компанія, яка відповідає трендам
						та йде в ногу з часом, розвивається на міжнародному ринку. Сьогодні
						ми є однією з трьох найбільших українських компаній з продажу
						автомобілів.
					</Text>
					<Text>
						Представницький та економ клас, середній ціновий сегмент та сучасне
						обладнання всіх автомобілів - ваш вибір буде обов&apos;язково
						оптимальним! Купити автомобіль у нас так само просто, як двічі два.
					</Text>
					<DivAchievements>
						<DivFlexColumn>
							<SpanAbout>11</SpanAbout>
							<TextAchievements>років роботи</TextAchievements>
						</DivFlexColumn>
						<DivFlexColumn>
							<SpanAbout>568</SpanAbout>
							<TextAchievements>клієнтів</TextAchievements>
						</DivFlexColumn>
						<DivFlexColumn>
							<SpanAbout>112+</SpanAbout>
							<TextAchievements>авто на складі</TextAchievements>
						</DivFlexColumn>
						<DivFlexColumn>
							<SpanAbout>24</SpanAbout>
							<TextAchievements>робітника</TextAchievements>
						</DivFlexColumn>
					</DivAchievements>
				</ContainerInfo>
			</Flex>
			<Container>
				<ContainerWhyUs>
					<Title>Чому ми?</Title>
					<DivFlexColumn>
						<div>
							<SpanWhyUs>Підтримка на всіх етапах</SpanWhyUs>
							<Text>
								Ми допоможемо з вибором автомобіля, його покупкою та насолодою
								від подорожей. Лінія підтримки 24/7
							</Text>
						</div>
						<div>
							<SpanWhyUs>Надійні автомобілі</SpanWhyUs>
							<Text>
								Наші автомобілі мають всі сертифікати та проходять багатоетапні
								перевірки, щоб переконатися, що вони в хорошому стані.
							</Text>
						</div>
						<div>
							<SpanWhyUs>Гарантія найкращої ціни</SpanWhyUs>
							<Text>
								Ми продаємо автомобілі за привабливою ціною. Найчастіше ціна
								нижча за середньоринкову.
							</Text>
						</div>
					</DivFlexColumn>
				</ContainerWhyUs>
				<DivPage>
					<Img alt="car" src="/img/car.png" />
				</DivPage>
			</Container>
		</>
	);
};

export default AboutUs;
