import React, { useEffect, useCallback, useMemo } from 'react';

import { InputLabel, MenuItem, Select } from '@mui/material';

import { carService } from '@/services/CarService';
import { CarSelectedValue, PropCarSelect, CarData } from '@/type/car';

import { FlexContainer, FormControlBox, Container } from './style';

const CarAddSelect: React.FC<PropCarSelect> = ({
	setSelectedValue,
	selectedValue,
	setData,
	data,
}) => {
	const serverRequest = useCallback(async () => {
		await carService.getAllTransmissions().then(function (value: any) {
			setData((prev: CarData) => ({ ...prev, transmissions: value }));
		});
		await carService.getAllColors().then(function (value: any) {
			setData((prev: CarData) => ({ ...prev, colors: value }));
		});
		await carService.getAllBodyTypes().then(function (value: any) {
			setData((prev: CarData) => ({ ...prev, bodyTypes: value }));
		});
		await carService.getAllDriveTypes().then(function (value: any) {
			setData((prev: CarData) => ({ ...prev, drives: value }));
		});
		await carService.getAllBrands().then(function (value: any) {
			setData((prev: CarData) => ({ ...prev, brands: value }));
		});
		await carService.getAllFuels().then(function (value: any) {
			setData((prev: CarData) => ({ ...prev, fuels: value }));
		});

		if (selectedValue.brandId) {
			carService
				.getAllModels(selectedValue.brandId)
				.then(function (value: any) {
					setData((prev: CarData) => ({ ...prev, models: value }));
				});
		}
		if (selectedValue.modelId) {
			carService
				.getAllEngines(selectedValue.modelId)
				.then(function (value: any) {
					setData((prev: CarData) => ({ ...prev, engines: value }));
				});
		}
	}, [selectedValue.brandId, selectedValue.modelId, setData]);

	useEffect(() => {
		serverRequest();
	}, [serverRequest]);

	// Функція для отримання назви типу палива по ID
	const getFuelTypeName = (fuelId: string) => {
		const fuel = data.fuels.find((f: any) => f.id === fuelId);
		return fuel ? fuel.fuelType : '';
	};

	// Перевірка, чи вибраний тип палива є електро
	const isElectro = () => {
		if (!selectedValue.fuelId) return false;
		const fuel = data.fuels.find((f: any) => f.id === selectedValue.fuelId);
		return fuel ? fuel.fuelType.toLowerCase() === 'electro' || fuel.fuelType.toLowerCase() === 'електро' : false;
	};

	// Фільтруємо двигуни по вибраному типу палива
	const filteredEngines = useMemo(() => {
		if (!selectedValue.fuelId) return data.engines;
		return data.engines.filter((engine: any) => {
			// Можливо fuelId як окреме поле або через fuel.id
			return engine.fuelId === selectedValue.fuelId || engine.fuel?.id === selectedValue.fuelId;
		});
	}, [selectedValue.fuelId, data.engines]);

	// Автоматично вибираємо перший електро двигун при виборі електро
	useEffect(() => {
		if (selectedValue.fuelId && isElectro() && filteredEngines.length > 0 && !selectedValue.engineId) {
			const firstElectroEngine = filteredEngines[0] as any;
			if (firstElectroEngine && (firstElectroEngine.id || firstElectroEngine.engineId)) {
				setSelectedValue((prev) => ({
					...prev,
					engineId: firstElectroEngine.id || firstElectroEngine.engineId,
					volume: undefined,
				}));
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedValue.fuelId, filteredEngines]);

	// Отримуємо список унікальних об'ємів для вибраної моделі + типу палива з бази даних
	const availableVolumes = useMemo(() => {
		if (isElectro()) return [];
		if (!selectedValue.fuelId || !selectedValue.modelId || filteredEngines.length === 0) return [];
		
		// Отримуємо унікальні об'єми з двигунів для вибраної моделі + типу палива
		const volumes = filteredEngines
			.map((engine: any) => engine.volume)
			.filter((volume: number | undefined) => volume !== undefined && volume !== null && !isNaN(volume) && volume > 0)
			.filter((volume: number, index: number, self: number[]) => self.indexOf(volume) === index)
			.sort((a: number, b: number) => a - b);
		
		return volumes;
	}, [selectedValue.fuelId, selectedValue.modelId, filteredEngines]);

	// Знаходимо двигун по об'єму
	const findEngineByVolume = (volume: number | string): any => {
		const volumeNum = typeof volume === 'string' ? parseFloat(volume) : volume;
		// filteredEngines вже містить двигуни для вибраної моделі + типу палива
		return filteredEngines.find((engine: any) => {
			if (!engine.volume) return false;
			return Math.abs(engine.volume - volumeNum) < 0.01;
		});
	};


	return (
		<>
			<FlexContainer>
				<Container>
					<FormControlBox color="warning" fullWidth size="small">
						<InputLabel id="demo-simple-select-label">Марка</InputLabel>
						<Select
							id="demo-simple-select"
							label="Марка"
							labelId="demo-simple-select-label"
							onChange={(event) =>
								setSelectedValue((prev: CarSelectedValue) => ({
									...prev,
									brandId: event.target.value,
									modelId: '', // Скидаємо модель при зміні марки
									engineId: '', // Скидаємо двигун при зміні марки
									fuelId: '', // Скидаємо тип палива при зміні марки
									volume: undefined, // Скидаємо об'єм при зміні марки
								}))
							}
							value={selectedValue.brandId}
						>
							{data.brands.map((brand: any, index: number) => (
								<MenuItem key={index} value={brand.id}>
									{brand.name}
								</MenuItem>
							))}
						</Select>
					</FormControlBox>
				</Container>
				<Container>
					<FormControlBox color="warning" fullWidth size="small">
						<InputLabel id="demo-simple-select-label">Модель</InputLabel>
						<Select
							id="demo-simple-select"
							label="Модель"
							labelId="demo-simple-select-label"
							onChange={(event) =>
								setSelectedValue((prev: CarSelectedValue) => ({
									...prev,
									modelId: event.target.value,
									engineId: '', // Скидаємо двигун при зміні моделі
									fuelId: '', // Скидаємо тип палива при зміні моделі
									volume: undefined, // Скидаємо об'єм при зміні моделі
								}))
							}
							value={selectedValue.modelId}
						>
							{data.models.map((model: any, index: number) => (
								<MenuItem key={index} value={model.id}>
									{model.name}
								</MenuItem>
							))}
						</Select>
					</FormControlBox>
				</Container>
			</FlexContainer>
			<FlexContainer>
				<Container>
					<FormControlBox color="warning" fullWidth size="small">
						<InputLabel id="demo-simple-select-label">Тип палива</InputLabel>
						<Select
							id="demo-simple-select"
							label="Тип палива"
							labelId="demo-simple-select-label"
							onChange={(event) => {
								const newFuelId = event.target.value;
								setSelectedValue((prev: CarSelectedValue) => ({
									...prev,
									fuelId: newFuelId,
									engineId: '', // Скидаємо двигун при зміні типу палива
									volume: undefined, // Скидаємо об'єм при зміні типу палива
								}));
							}}
							value={selectedValue.fuelId}
							disabled={!selectedValue.modelId}
						>
							{data.fuels.map((fuel: any, index: number) => (
								<MenuItem key={index} value={fuel.id}>
									{fuel.fuelType}
								</MenuItem>
							))}
						</Select>
					</FormControlBox>
				</Container>
				{!isElectro() && selectedValue.fuelId ? (
					<Container>
						<FormControlBox color="warning" fullWidth size="small">
							<InputLabel id="demo-simple-select-label">Об&apos;єм двигуна</InputLabel>
							<Select
								id="demo-simple-select"
								label="Об'єм двигуна"
								labelId="demo-simple-select-label"
								onChange={(event) => {
									const volumeStr = event.target.value as string;
									const volume = parseFloat(volumeStr);
									if (!isNaN(volume)) {
										const engine = findEngineByVolume(volume);
										setSelectedValue((prev: CarSelectedValue) => ({
											...prev,
											volume: volume,
											engineId: engine ? ((engine as any).id || (engine as any).engineId) : prev.engineId,
										}));
									}
								}}
								value={selectedValue.volume !== undefined && selectedValue.volume !== null ? (typeof selectedValue.volume === 'number' ? selectedValue.volume.toFixed(1) : selectedValue.volume.toString()) : ''}
								disabled={!selectedValue.fuelId || !selectedValue.modelId}
							>
								{availableVolumes.map((volume: number, index: number) => (
									<MenuItem key={index} value={volume.toFixed(1)}>
										{volume.toFixed(1)} л
									</MenuItem>
								))}
							</Select>
						</FormControlBox>
					</Container>
				) : null}
			</FlexContainer>
			<FlexContainer>
				<Container>
					<FormControlBox color="warning" fullWidth size="small">
						<InputLabel id="demo-simple-select-label">Колір</InputLabel>
						<Select
							id="demo-simple-select"
							label="Колір"
							labelId="demo-simple-select-label"
							onChange={(event) =>
								setSelectedValue((prev: CarSelectedValue) => ({
									...prev,
									colorId: event.target.value,
								}))
							}
							value={selectedValue.colorId}
						>
							{data.colors.map((color: any, index: number) => (
								<MenuItem key={index} value={color.id}>
									{color.color}
								</MenuItem>
							))}
						</Select>
					</FormControlBox>
				</Container>
				<Container>
					<FormControlBox color="warning" fullWidth size="small">
						<InputLabel id="demo-simple-select-label">Коробка передач</InputLabel>
						<Select
							id="demo-simple-select"
							label="Коробка передач"
							labelId="demo-simple-select-label"
							onChange={(event) =>
								setSelectedValue((prev: CarSelectedValue) => ({
									...prev,
									transmissionId: event.target.value,
								}))
							}
							value={selectedValue.transmissionId}
						>
							{data.transmissions.map((transmission: any, index: number) => (
								<MenuItem key={index} value={transmission.id}>
									{transmission.transmission}
								</MenuItem>
							))}
						</Select>
					</FormControlBox>
				</Container>
				<Container>
					<FormControlBox color="warning" fullWidth size="small">
						<InputLabel id="demo-simple-select-label">Привід</InputLabel>
						<Select
							id="demo-simple-select"
							label="Привід"
							labelId="demo-simple-select-label"
							onChange={(event) =>
								setSelectedValue((prev: CarSelectedValue) => ({
									...prev,
									driveId: event.target.value,
								}))
							}
							value={selectedValue.driveId}
						>
							{data.drives.map((drive: any, index: number) => (
								<MenuItem key={index} value={drive.id}>
									{drive.typeOfDrive}
								</MenuItem>
							))}
						</Select>
					</FormControlBox>
				</Container>
			</FlexContainer>
		</>
	);
};
export default CarAddSelect;
