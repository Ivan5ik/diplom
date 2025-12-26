import React from 'react';

import { Link } from 'react-router-dom';

import FormAuthorization from '@/components/formAuthorization';

import { H1, P, Span, Div, Text } from './style';

const Authorization = () => {
	return (
		<>
			<H1>Авторизація</H1>
			<P>Для входу в особистий кабінет введіть дані нижче.</P>
			<FormAuthorization />
			<Div>
				<Text>
					Якщо у вас немає облікового запису, ви можете
					<Link to="/registration">
						<Span>зареєструватися</Span>
					</Link>
				</Text>
			</Div>
		</>
	);
};

export default Authorization;
