import { TextField, Button } from '@mui/material';
import styled from 'styled-components';

import Palette from '@/palette';

export const ButtonComponent = styled(Button).attrs(() => ({
	sx: {
		margin: '25px auto',
		background: Palette.orange,
		transition: 'all 0.5s',
		color: 'white',
		'&:hover': {
			backgroundColor: Palette.orangeDark,
		},
	},
	component: 'label',
	variant: 'contained',
}))``;

export const InputComponent = styled(TextField).attrs(() => ({
	sx: {
		width: '70%',
		marginBottom: '20px',
	},
	variant: 'standard',
	color: 'warning',
}))``;

export const Form = styled.div`
	display: flex;
	width: 60%;
	padding: 30px 10px 10px 10px;
	margin: 20px auto;
	justify-content: center;
	flex-direction: column;
	align-items: center;
	border: 1px solid ${Palette.greyMiddle};
	@media (max-width: 1024px) {
		width: 80%;
	}
	@media (max-width: 768px) {
		width: 95%;
	}
`;
