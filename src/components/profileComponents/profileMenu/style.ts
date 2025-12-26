import { TabList } from '@mui/lab';
import styled from 'styled-components';

import Palette from '@/palette';

export const StyledTabList = styled(TabList).attrs(() => ({
	sx: {
		width: '95%',
		'& .MuiTab-root.Mui-selected': {
			color: Palette.orange,
		},
		'& .MuiTabs-indicator': {
			backgroundColor: Palette.orange,
		},
	},
	variant: 'scrollable',
	scrollButtons: 'auto',
}))``;
