import React, { FC } from 'react';

import { FormControl, MenuItem, SelectChangeEvent } from '@mui/material';

import { OrderingOptionsType } from '@/type/catalog';

import { StyledSelect } from './style';

type Props = {
	disabled: boolean;
	onChange: (event: SelectChangeEvent<unknown>, child: React.ReactNode) => void;
	value: string;
	options: number[] | OrderingOptionsType[];
	text?: string;
	focuscolor: string;
};

const CustomSelect: FC<Props> = ({
	disabled,
	onChange,
	value,
	options,
	text,
	focuscolor,
}) => {
	return (
		<FormControl disabled={disabled} fullWidth>
			<StyledSelect focuscolor={focuscolor} onChange={onChange} value={value}>
				{options.map((el, index) => (
					<MenuItem key={index} value={typeof el === 'object' ? el.value : el}>
						{`${typeof el === 'object' ? el.name : el} ${text ? text : ''}`}
					</MenuItem>
				))}
			</StyledSelect>
		</FormControl>
	);
};

export default CustomSelect;
