import React from 'react';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material';

import { Question } from '@/type';

import { Title, PQuestion, PAnswer, StyledContainer } from './style';

const Faq = () => {
	const question = [
		{
			question: 'Коли найкращий час для покупки автомобіля?',
			answer:
				'Вважається, що найкращий час для покупки автомобіля - це кінець попереднього року та початок нового року. Протягом цього періоду, як правило, салони знижують ціни на транспорт на 10-20%. Це робиться для збільшення продажів та звільнення місця для нових автомобілів.',
			id: 1,
			isHidden: false,
		},
		{
			question: 'Чи є у вас автомобілі з пробігом?',
			answer:
				'Ми продаємо лише нові автомобілі від офіційних брендів. З ліцензією та всіма супутніми документами. Купуючи автомобіль у нас, ви можете не хвилюватися про його якість',
			id: 2,
			isHidden: false,
		},
		{
			question: 'Що входить у ціну автомобіля?',
			answer:
				'Процедура покупки включає в ціну не лише ціну за автомобіль, але й державне мито, реєстрацію страхового полісу, придбання додаткового набору інструментів, вогнегасника, аптечки тощо. Такі витрати можуть становити близько 15% від вартості автомобіля.',
			id: 3,
			isHidden: false,
		},
		{
			question: 'Чи є у вас знижки або акції?',
			answer:
				'У нас є сезонні знижки на автомобілі певної марки. Також у нас є система знижок для постійних клієнтів та власників золотих карток. Іноді самі бренди надають знижки на свої автомобілі.',
			id: 4,
			isHidden: false,
		},
	];

	return (
		<StyledContainer>
			<Title>Питання та відповіді</Title>
			{question.map((element: Question, index: number) => (
				<Accordion key={index}>
					<AccordionSummary
						aria-controls="panel1a-content"
						expandIcon={<ExpandMoreIcon />}
						id="panel1a-header"
					>
						<PQuestion>{element.question}</PQuestion>
					</AccordionSummary>
					<AccordionDetails>
						<PAnswer>{element.answer}</PAnswer>
					</AccordionDetails>
				</Accordion>
			))}
		</StyledContainer>
	);
};
export default Faq;
