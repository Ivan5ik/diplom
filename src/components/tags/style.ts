import { Stack, Chip } from '@mui/material';
import styled from 'styled-components';

export const StyledStack = styled(Stack).attrs(() => ({
	direction: 'row',
	sx: {
		display: 'flex',
		flexWrap: 'wrap',
		gap: 1,
		zIndex: 20,
	},
}))``;

export const StyledChip = styled(Chip).attrs(() => ({
	sx: { maxWidth: '210px', overflow: 'hidden', textOverflow: 'ellipsis' },
}))``;
