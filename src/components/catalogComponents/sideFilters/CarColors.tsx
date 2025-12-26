import React from 'react';

import { FormGroup } from '@mui/material';

import { capitalizeFirstLetter, defaultCatalog } from '@/helpers';
import { handleFilter } from '@/store/catalogSlice';
import { FilterFieldEnum } from '@/type/catalog';

import { useAppDispatch, useAppSelector } from '../../../hooks';

import {
	StyledFormControl,
	StyledFormControlLabel,
	StyledColorCheckbox,
} from './style';

const CarColors = () => {
	const dispatch = useAppDispatch();
	const filters = useAppSelector((state) => state.filter.filters);
	const catalog = useAppSelector((state) => state.catalog.carFilters);

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		dispatch(
			handleFilter({
				field: FilterFieldEnum.color,
				id: event.target.value,
				name: event.target.name,
			})
		);
	};

	return (
		<StyledFormControl>
			<FormGroup>
				{filters?.colors.map((color, index) => (
					<StyledFormControlLabel
						control={
							<StyledColorCheckbox
								checked={defaultCatalog(catalog).color.values.includes(
									color.id
								)}
								hex={color.hex}
								name={color.color}
								onChange={handleChange}
								value={color.id}
							/>
						}
						key={index}
						label={capitalizeFirstLetter(color.color)}
						name={color.color}
					/>
				))}
			</FormGroup>
		</StyledFormControl>
	);
};

export default CarColors;
