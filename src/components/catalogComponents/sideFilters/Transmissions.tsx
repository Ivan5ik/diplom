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

const TransmissionsCar = () => {
	const dispatch = useAppDispatch();
	const filters = useAppSelector((state) => state.filter.filters);
	const catalog = useAppSelector((state) => state.catalog.carFilters);

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		dispatch(
			handleFilter({
				field: FilterFieldEnum.transmission,
				id: event.target.value,
				name: event.target.name,
			})
		);
	};

	return (
		<StyledFormControl>
			<FormGroup>
				{filters?.transmissions.map((transmission, index) => (
					<StyledFormControlLabel
						control={
							<StyledCheckbox
								checked={defaultCatalog(catalog).transmission.values.includes(
									transmission.id
								)}
								name={transmission.transmission}
								onChange={handleChange}
								value={transmission.id}
							/>
						}
						key={index}
						label={capitalizeFirstLetter(transmission.transmission)}
					/>
				))}
			</FormGroup>
		</StyledFormControl>
	);
};

export default TransmissionsCar;
