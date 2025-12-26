import React, { FC } from 'react';

import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { List, ListItem } from '@mui/material';

import { CarType } from '@/type/catalog';

import {
	StyledCharacteristicsBox,
	StyledListItemText,
	StyledListItemTextValue,
	StyledListItemIcon,
} from './style';

type Props = {
	car: CarType | null;
};

const CarCharacteristics: FC<Props> = ({ car }) => {
	// Формуємо значення типу палива з об'ємом двигуна
	const fuelTypeWithVolume = (() => {
		if (!car?.engine) return undefined;
		const fuelType = car.engine.fuel?.fuelType || '';
		const volume = car.engine.volume;
		if (volume && volume > 0) {
			return `${fuelType}, ${volume.toFixed(1)} л`;
		}
		return fuelType;
	})();

	const CHARACTERICTICS = [
		{
			label: 'коробка передач',
			value: car?.transmission.transmission,
		},
		{
			label: 'тип палива',
			value: fuelTypeWithVolume,
		},
		{
			label: 'тип кузова',
			value: car?.bodyType.body,
		},
		{
			label: 'привід',
			value: car?.drive.typeOfDrive,
		},
		{
			label: 'модель двигуна',
			value: car?.engine.modelName,
		},
		{
			label: 'кількість місць',
			value: car?.seats,
		},
		{
			label: 'пробіг',
			value: car?.race,
		},
		{
			label: 'рік',
			value: car && new Date(car.createYear).getFullYear(),
		},
	];

	return (
		<StyledCharacteristicsBox>
			<List>
				{CHARACTERICTICS.map((el, index) => (
					<ListItem key={index}>
						<StyledListItemIcon>
							<FiberManualRecordIcon />
						</StyledListItemIcon>
						<StyledListItemText primary={el.label + ':'} />
					</ListItem>
				))}
			</List>
			<List>
				{CHARACTERICTICS.map((el, index) => (
					<ListItem key={index}>
						<StyledListItemTextValue primary={el.value} />
					</ListItem>
				))}
			</List>
		</StyledCharacteristicsBox>
	);
};

export default CarCharacteristics;
