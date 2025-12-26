import React, { ChangeEvent } from 'react';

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

const BrandsCar = () => {
	const dispatch = useAppDispatch();
	const filters = useAppSelector((state) => state.filter.filters);
	const catalog = useAppSelector((state) => state.catalog.carFilters);

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		dispatch(
			handleFilter({
				field: FilterFieldEnum.brand,
				id: event.target.value,
				name: event.target.name,
			})
		);
	};

	return (
		<StyledFormControl>
			<FormGroup>
				{filters?.brands.map((brand, index) => (
					<StyledFormControlLabel
						control={
							<StyledCheckbox
								checked={defaultCatalog(catalog).brand.values.includes(
									brand.id
								)}
								onChange={handleChange}
								value={brand.id}
							/>
						}
						key={index}
						label={capitalizeFirstLetter(brand.name)}
						name={brand.name}
					/>
				))}
			</FormGroup>
		</StyledFormControl>
	);
};

export default BrandsCar;
