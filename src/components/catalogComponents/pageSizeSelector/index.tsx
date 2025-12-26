import React, { FC, Dispatch, SetStateAction } from 'react';

import { SelectChangeEvent } from '@mui/material';

import Palette from '@/palette';
import { IPagination } from '@/type/catalog';

import FilterSelect from '../../select';

type Props = {
	isEmptyCatalog: boolean;
	paginationRequest: IPagination;
	setPaginationRequest: Dispatch<SetStateAction<IPagination>>;
	options: number[];
};

const Selector: FC<Props> = ({
	isEmptyCatalog,
	paginationRequest,
	setPaginationRequest,
	options,
}) => {
	const handlePageSizeChange = (event: SelectChangeEvent<unknown>) => {
		setPaginationRequest((prev) => ({
			...prev,
			pageSize: Number(event.target.value),
		}));
	};

	return (
		<FilterSelect
			disabled={!isEmptyCatalog}
			focuscolor={Palette.light}
			onChange={handlePageSizeChange}
			options={options}
			text={'на сторінку'}
			value={String(paginationRequest.pageSize)}
		/>
	);
};

export default Selector;
