import React, { FC, useEffect, useMemo, useState } from 'react';

import { DEFAULT_FILTERS } from '@/constants/filters';
import { getYear } from '@/helpers';
import { useAppSelector } from '@/hooks';
import { FilterFieldEnum, CatalogType } from '@/type/catalog';

import RangePicker from '../rangePicker';

import BrandsCar from './BrandsCar';
import CarColors from './CarColors';
import CarTypes from './CarTypes';
import Currency from './Currency';
import EngineTypes from './EngineTypes';
import TransmissionsCar from './Transmissions';
import {
	StyledAccordion,
	StyledAccordionDetails,
	StyledAccordionSummary,
	StyledBox,
	StyledExpandMoreIcon,
	StyledTypography,
} from './style';

const SideFilters: FC = () => {
	const filters = useAppSelector((state) => state.filter.filters);
	const catalogFromStore = useAppSelector((state) => state.catalog.carFilters);
	const currentCurrency = useAppSelector((state) => state.filter.currency);
	const catalog = (() => {
		return Object.values(catalogFromStore).length
			? catalogFromStore
			: DEFAULT_FILTERS;
	})();
	const [expanded, setExpanded] = React.useState<string | false>(false);
	const [priceSliderControl, setPriceSliderControl] = useState<number[]>([
		catalog.price.from
			? catalog.price.from
			: filters
			? Math.floor(filters.minPrice)
			: 0,
		catalog.price.to
			? catalog.price.to
			: filters
			? Math.ceil(filters.maxPrice)
			: 0,
	]);
	const [raceSliderControl, setRaceSliderControl] = useState<number[]>([
		catalog.race.from ? catalog.race.from : filters ? filters.minRace : 0,
		catalog.race.to ? catalog.race.to : filters ? filters.maxRace : 0,
	]);

	const handleExpansion =
		(panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
			setExpanded(isExpanded ? panel : false);
		};

	const minYear = useMemo(
		() =>
			catalog.createYear.from
				? getYear(String(catalog.createYear.from))
				: filters
				? getYear(filters.minYear)
				: 0,
		// eslint-disable-next-line
		[filters?.minYear, catalog.createYear.from]
	);

	const maxYear = useMemo(
		() =>
			catalog.createYear.to
				? getYear(String(catalog.createYear.to))
				: filters
				? getYear(filters.maxYear)
				: 0,
		// eslint-disable-next-line
		[filters?.maxYear, catalog.createYear.to]
	);

	const [yearSliderControl, setYearSliderControl] = useState<number[]>([
		minYear,
		maxYear,
	]);

	const filterItems: CatalogType[] = [
		{
			name: 'ВАЛЮТА',
			element: <Currency />,
			panel: 'panel1',
		},
		{
			name: 'МАРКИ АВТОМОБІЛІВ',
			element: <BrandsCar />,
			panel: 'panel2',
		},
		{
			name: 'ТИП КУЗОВА',
			element: <CarTypes />,
			panel: 'panel3',
		},
		{
			name: 'ТИП ПАЛИВА',
			element: <EngineTypes />,
			panel: 'panel4',
		},
		{
			name: 'КОРОБКА ПЕРЕДАЧ',
			element: <TransmissionsCar />,
			panel: 'panel5',
		},
		{
			name: 'КОЛІР',
			element: <CarColors />,
			panel: 'panel6',
		},
		{
			name: 'ЦІНА',
			element: (
				<RangePicker
					field={FilterFieldEnum.price}
					filters={filters}
					maxSlider={filters ? Math.ceil(filters.maxPrice) : 0}
					minDistance={filters ? Math.floor((filters.maxPrice / 100) * 5) : 0}
					minSlider={filters ? Math.floor(filters.minPrice) : 0}
					setSliderControl={setPriceSliderControl}
					sliderControl={priceSliderControl}
				/>
			),
			panel: 'panel7',
		},
		{
			name: 'РІК',
			element: (
				<RangePicker
					field={FilterFieldEnum.createYear}
					filters={filters}
					maxSlider={filters ? getYear(filters.maxYear) : 0}
					minDistance={0}
					minSlider={filters ? getYear(filters.minYear) : 0}
					setSliderControl={setYearSliderControl}
					sliderControl={yearSliderControl}
				/>
			),
			panel: 'panel8',
		},
		{
			name: 'ПРОБІГ',
			element: (
				<RangePicker
					field={FilterFieldEnum.race}
					filters={filters}
					maxSlider={filters ? filters.maxRace : 0}
					minDistance={filters ? Math.floor((filters.maxRace / 100) * 5) : 0}
					minSlider={filters ? filters.minRace : 0}
					setSliderControl={setRaceSliderControl}
					sliderControl={raceSliderControl}
				/>
			),
			panel: 'panel9',
		},
	];

	useEffect(() => {
		setPriceSliderControl([
			catalog.price.from
				? catalog.price.from
				: filters
				? Math.floor(filters.minPrice)
				: 0,
			catalog.price.to
				? catalog.price.to
				: filters
				? Math.ceil(filters.maxPrice)
				: 0,
		]);
		setYearSliderControl([minYear, maxYear]);
		setRaceSliderControl([
			catalog.race.from ? catalog.race.from : filters ? filters.minRace : 0,
			catalog.race.to ? catalog.race.to : filters ? filters.maxRace : 0,
		]);
		// eslint-disable-next-line
	}, [
		filters?.minPrice,
		filters?.maxPrice,
		minYear,
		maxYear,
		catalog.price.from,
		catalog.price.to,
		catalog.race.from,
		catalog.race.to,
		currentCurrency,
	]);

	return (
		<StyledBox>
			{filterItems.map((el, index) => (
				<StyledAccordion
					expanded={expanded === el.panel}
					key={index}
					onChange={handleExpansion(el.panel)}
				>
					<StyledAccordionSummary expandIcon={<StyledExpandMoreIcon />}>
						<StyledTypography>{el.name}</StyledTypography>
					</StyledAccordionSummary>
					<StyledAccordionDetails>{el.element}</StyledAccordionDetails>
				</StyledAccordion>
			))}
		</StyledBox>
	);
};

export default SideFilters;
