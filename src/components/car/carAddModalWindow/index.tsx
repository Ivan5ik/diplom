import React, { useState, useEffect } from 'react';

import { InputLabel, MenuItem, Select, Modal } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { CURRENCY } from '@/constants';
import {
	positiveNumbersRegExp,
	lettersNumbersRegExp,
} from '@/constants/regularExpressions';
import { carService } from '@/services/CarService';
import { CarSelectedValue, INewCar, PropCarAdd, CarData } from '@/type/car';

import CarAddSelect from '../carAddSelect';

import {
	SelectComponent,
	ButtonComponent,
	FlexContainer,
	DateComponent,
	BoxComponent,
	ActionName,
	Container,
	Input,
	Form,
} from './style';

const CarAddModalWindow: React.FC<PropCarAdd> = ({
	setOpenNotification,
	setNotification,
	serverRequest,
	handleClose,
	open,
}) => {
	const defaultDate = new Date();
	const [selectedDate, setSelectedDate] = useState<Date | null>(defaultDate);
	const [data, setData] = useState<CarData>({
		brands: [{ name: '', id: '' }],
		models: [{ name: '', id: '' }],
		engines: [
			{
				modelName: '',
			},
		],
		fuels: [{ id: '', fuelType: '' }],
		bodyTypes: [{ body: '', id: '' }],
		drives: [{ typeOfDrive: '', id: '' }],
		colors: [{ color: '', id: '' }],
		transmissions: [{ transmission: '', id: '' }],
	});
	const [selectedValue, setSelectedValue] = useState<CarSelectedValue>({
		brandId: '',
		modelId: '',
		engineId: '',
		fuelId: '',
		volume: undefined,
		bodyTypeId: '',
		driveId: '',
		colorId: '',
		transmissionId: '',
		currencyId: '',
	});
	const [newCar, setNewCar] = useState<INewCar>({
		price: 0,
		currency: selectedValue.currencyId,
		race: 0,
		createYear: defaultDate,
		name: '',
		availableCar: 0,
		seats: 0,
		brandId: selectedValue.brandId,
		modelId: selectedValue.modelId,
		bodyTypeId: selectedValue.bodyTypeId,
		driveId: selectedValue.driveId,
		colorId: selectedValue.colorId,
		transmissionId: selectedValue.transmissionId,
		engineId: selectedValue.engineId,
	});

	useEffect(() => {
		setNewCar((prev) => ({
			...prev,
			currency: selectedValue.currencyId,
			brandId: selectedValue.brandId,
			modelId: selectedValue.modelId,
			bodyTypeId: selectedValue.bodyTypeId,
			driveId: selectedValue.driveId,
			colorId: selectedValue.colorId,
			transmissionId: selectedValue.transmissionId,
			engineId: selectedValue.engineId,
		}));
	}, [selectedValue]);

	const [error, setError] = useState({
		price: '',
		currency: '',
		race: '',
		name: '',
		availableCar: '',
		seats: '',
	});

	useEffect(() => {
		setNewCar((prev) => ({
			...prev,
			createYear: selectedDate,
		}));
	}, [selectedDate]);

	const textValidate = ({
		target: { value, name },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = lettersNumbersRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			[name]:
				!value || !isValueValid ? 'The field is filled with an error' : '',
		}));

		setNewCar((prev) => ({ ...prev, [name]: value }));
	};

	const numberValidate = ({
		target: { value, name },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = positiveNumbersRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			[name]:
				!value || !isValueValid ? 'The field is filled with an error' : '',
		}));

		setNewCar((prev) => ({ ...prev, [name]: Number(value) }));
	};

	const requestValidation = () =>
		!error.price &&
		!error.currency &&
		!error.race &&
		!error.name &&
		!error.availableCar &&
		!error.seats &&
		newCar.price !== 0 &&
		newCar.currency &&
		newCar.race !== 0 &&
		newCar.name !== '' &&
		newCar.availableCar !== 0 &&
		newCar.seats !== 0;

	const addNewCar = async () => {
		const isValid = requestValidation();
		let errorMessage = '';
		if (isValid) {
			// Перевіряємо, чи вибрано двигун (engineId має бути встановлений при виборі об'єму або електро)
			if (!newCar.engineId) {
				errorMessage = 'Двигун не вибрано';
			}
			
			if (newCar.engineId && !errorMessage) {
				await carService
					.addNewCar(newCar)
					.then(() => {
						serverRequest();
						setNewCar((prev) => ({
							...prev,
							price: 0,
							race: 0,
							createYear: defaultDate,
							name: '',
							availableCar: 0,
							seats: 0,
						}));
						setSelectedValue((prev) => ({
							...prev,
							brandId: '',
							modelId: '',
							engineId: '',
							fuelId: '',
							volume: undefined,
							bodyTypeId: '',
							driveId: '',
							colorId: '',
							transmissionId: '',
							currencyId: '',
						}));
						setSelectedDate(defaultDate);
						handleClose();
					})
					.catch((err) => {
						errorMessage = err.response?.data?.message || 'Помилка при створенні автомобіля';
						setNotification((prev) => ({
							...prev,
							severity: 'error',
							text: errorMessage,
						}));
						setOpenNotification(true);
					});
			}
		}
		setNotification((prev) => ({
			...prev,
			severity: isValid && !errorMessage ? 'success' : 'error',
			text:
				isValid && !errorMessage
					? 'Автомобіль успішно додано'
					: errorMessage || 'Обов\'язкові поля не заповнені',
		}));
		setOpenNotification(true);
	};

	return (
		<Modal
			aria-describedby="modal-modal-description"
			aria-labelledby="modal-modal-title"
			onClose={handleClose}
			open={open}
		>
			<Container>
				<Form>
					<ActionName>Додати автомобіль до бази даних</ActionName>
					<Input
						error={Boolean(error.name)}
						helperText={error.name && error.name}
						label="Назва"
						name="name"
						onBlur={textValidate}
						type="text"
					/>
					<Input
						error={Boolean(error.availableCar)}
						helperText={error.availableCar && error.availableCar}
						label="Доступно автомобілів"
						name="availableCar"
						onBlur={numberValidate}
						type="text"
					/>
					<FlexContainer>
						<Input
							error={Boolean(error.price)}
							helperText={error.price && error.price}
							label="Ціна"
							name="price"
							onBlur={numberValidate}
							type="text"
						/>
						<BoxComponent>
							<SelectComponent fullWidth>
								<InputLabel id="demo-simple-select-label">Валюта</InputLabel>
								<Select
									id="demo-simple-select"
									label="Валюта"
									labelId="demo-simple-select-label"
									onChange={(event) =>
										setSelectedValue((prev: CarSelectedValue) => ({
											...prev,
											currencyId: event.target.value,
										}))
									}
									value={selectedValue.currencyId}
								>
									{CURRENCY.map((value, index) => (
										<MenuItem key={index} value={value}>
											{value}
										</MenuItem>
									))}
								</Select>
							</SelectComponent>
						</BoxComponent>
					</FlexContainer>
					<FlexContainer>
						<Input
							error={Boolean(error.race)}
							helperText={error.race && error.race}
							label="Пробіг"
							name="race"
							onBlur={numberValidate}
							type="text"
						/>
						<DatePicker
							label="Рік випуску"
							onChange={(newValue: Date | null) => {
								setSelectedDate(newValue);
							}}
							renderInput={(params) => <DateComponent {...params} />}
							value={selectedDate}
							views={['year']}
						/>
					</FlexContainer>
					<FlexContainer>
						<Input
							error={Boolean(error.seats)}
							helperText={error.seats && error.seats}
							label="Кількість місць"
							name="seats"
							onBlur={numberValidate}
							type="text"
						/>
						<BoxComponent>
							<SelectComponent fullWidth>
								<InputLabel id="demo-simple-select-label">Тип кузова</InputLabel>
								<Select
									id="demo-simple-select"
									label="Тип кузова"
									labelId="demo-simple-select-label"
									onChange={(event) =>
										setSelectedValue((prev: CarSelectedValue) => ({
											...prev,
											bodyTypeId: event.target.value,
										}))
									}
									value={selectedValue.bodyTypeId}
								>
									{data.bodyTypes.map((bodyType: any, index: number) => (
										<MenuItem key={index} value={bodyType.id}>
											{bodyType.body}
										</MenuItem>
									))}
								</Select>
							</SelectComponent>
						</BoxComponent>
					</FlexContainer>
					<CarAddSelect
						data={data}
						selectedValue={selectedValue}
						setData={setData}
						setSelectedValue={setSelectedValue}
					/>
					<ButtonComponent onClick={addNewCar}>Додати автомобіль</ButtonComponent>
				</Form>
			</Container>
		</Modal>
	);
};

export default CarAddModalWindow;
