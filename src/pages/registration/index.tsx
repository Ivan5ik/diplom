import React from 'react';

import { Link } from 'react-router-dom';

import FormRegistration from '@/components/formRegistration';

import { H1, Text, Span, P } from './style';

const Registration = () => {
	return (
		<>
			<H1>Реєстрація</H1>
			<P>Для реєстрації нового користувача введіть дані нижче.</P>
			<FormRegistration />
			<Text>
				Повернутися до
				<Link to="/authorization">
					<Span>сторінки входу</Span>
				</Link>
			</Text>
		</>
	);
};

export default Registration;
