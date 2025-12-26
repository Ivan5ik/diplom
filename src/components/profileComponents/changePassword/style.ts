import { Button, FormControl } from '@mui/material';
import styled from 'styled-components';

import Palette from '@/palette';

export const StyledButton = styled(Button).attrs(() => ({
	sx: {
		mt: 2,
		background: Palette.orange,
		'&:hover': {
			backgroundColor: Palette.orangeDark,
		},
	},
	variant: 'contained',
}))``;

export const StyledCancelButton = styled(Button).attrs(() => ({
	sx: {
		mt: 3,
		ml: 2,
		color: Palette.orange,
		'&:hover': {
			color: Palette.orangeDark,
			background: Palette.grey,
		},
	},
}))``;

export const StyledFormControl = styled(FormControl).attrs(() => ({
	sx: { display: 'flex', gap: 2 },
}))``;
