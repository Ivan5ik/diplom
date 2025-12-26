import { Box, ListItemText, ListItemIcon } from '@mui/material';
import styled from 'styled-components';

import Palette from '@/palette';

export const StyledCharacteristicsBox = styled(Box).attrs(() => ({
	sx: {
		display: 'flex',
		justifyContent: 'space-between',
		background: 'rgb(19, 19, 19, 0.5)',
		color: Palette.light,
		fontWeight: 800,
		mt: 4,
		mb: 4,
	},
}))``;

export const StyledListItemText = styled(ListItemText).attrs(() => ({
	primaryTypographyProps: { variant: 'h6', noWrap: true },
}))``;

export const StyledListItemTextValue = styled(ListItemText).attrs(() => ({
	primaryTypographyProps: { variant: 'h6', align: 'right' },
}))``;

export const StyledListItemIcon = styled(ListItemIcon).attrs(() => ({
	sx: { color: Palette.orange },
}))``;
