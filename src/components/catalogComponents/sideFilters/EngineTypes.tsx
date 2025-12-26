import React from 'react';

import { FormGroup } from '@mui/material';

import { capitalizeFirstLetter, defaultCatalog } from '@/helpers';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { handleFilter } from '@/store/catalogSlice';
import { FilterFieldEnum } from '@/type/catalog';

import {
	StyledCheckbox,
	StyledFormControl,
	StyledFormControlLabel,
} from './style';

const EngineTypes = () => {
	const dispatch = useAppDispatch();
	const filters = useAppSelector((state) => state.filter.filters);
	const catalog = useAppSelector((state) => state.catalog.carFilters);

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		dispatch(
			handleFilter({
				field: FilterFieldEnum.fuelType,
				id: event.target.value,
				name: event.target.name,
			})
		);
	};

	return (
		<StyledFormControl>
			<FormGroup>
				{filters?.fuels.map((fuel, index) => (
					<StyledFormControlLabel
						control={
							<StyledCheckbox
								checked={defaultCatalog(catalog).fuelType.values.includes(
									fuel.id
								)}
								name={fuel.fuelType}
								onChange={handleChange}
								value={fuel.id}
							/>
						}
						key={index}
						label={capitalizeFirstLetter(fuel.fuelType)}
					/>
				))}
			</FormGroup>
		</StyledFormControl>
	);
};

export default EngineTypes;
