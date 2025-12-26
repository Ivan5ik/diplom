import { Select, SelectProps } from '@mui/material';
import styled from 'styled-components';

type StyledSelectType = SelectProps & {
	focuscolor: string;
};
export const StyledSelect = styled(Select).attrs(
	({ focuscolor }: StyledSelectType) => ({
		MenuProps: { disableScrollLock: true },
		inputProps: {
			sx: {
				color: focuscolor,
				pl: 1,
			},
		},
		sx: {
			width: '120px',
			'& svg': {
				color: focuscolor,
			},
			mr: 1,
			'&:after': {
				borderColor: focuscolor,
			},
		},
		variant: 'standard',
	})
)<StyledSelectType>``;
