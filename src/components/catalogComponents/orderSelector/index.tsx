import React, { FC, Dispatch, SetStateAction } from 'react';

import { SelectChangeEvent } from '@mui/material';

import { ORDERING_OPTIONS } from '@/constants';
import Palette from '@/palette';
import { IPagination, Ordering } from '@/type/catalog';

import FilterSelect from '../../select';

type Props = {
	isEmptyCatalog: boolean;
	paginationRequest: IPagination;
	setPaginationRequest: Dispatch<SetStateAction<IPagination>>;
};

const OrderSelector: FC<Props> = ({
	isEmptyCatalog,
	paginationRequest,
	setPaginationRequest,
}) => {
	const handleOrder = (event: SelectChangeEvent<unknown>) => {
		setPaginationRequest((prev) => ({
			...prev,
			ordering: event.target.value as Ordering,
		}));
	};

	return (
		<FilterSelect
			disabled={!isEmptyCatalog}
			focuscolor={Palette.orange}
			onChange={handleOrder}
			options={ORDERING_OPTIONS}
			value={paginationRequest.ordering}
		/>
	);
};

export default OrderSelector;
