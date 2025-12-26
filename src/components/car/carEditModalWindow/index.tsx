import React, { useState, useEffect } from 'react';

import { Modal } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import {
	lettersNumbersRegExp,
	positiveNumbersRegExp,
} from '@/constants/regularExpressions';
import Palette from '@/palette';
import { carService } from '@/services/CarService';
import { PropCarEdit } from '@/type/car';

import { DateComponent } from '../carAddModalWindow/style';

import { ButtonComponent, ActionName, Container, Input, Form, FlexContainer, BoxComponent } from './style';

const EditModalWindow: React.FC<PropCarEdit> = ({
	setOpenNotification,
	setOpenEditModal,
	setNotification,
	openEditModal,
	serverRequest,
	data,
}) => {
	const [editedCar, setEditedCar] = useState({
		price: 0,
		currency: '',
		race: 0,
		createYear: '',
		name: '',
		availableCar: 0,
		seats: 0,
	});

	const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

	const [error, setError] = useState({
		price: '',
		currency: '',
		race: '',
		createYear: '',
		name: '',
		availableCar: '',
		seats: '',
	});

	const handleClose = () => {
		setOpenEditModal(false);
	};

	useEffect(() => {
		const yearDate = data.createYear ? new Date(data.createYear) : new Date();
		setSelectedDate(yearDate);
		setEditedCar((prev) => ({
			...prev,
			price: data.price,
			currency: data.currency,
			race: data.race,
			createYear: data.createYear,
			name: data.name,
			availableCar: data.availableCar,
			seats: data.seats,
		}));
	}, [data]);

	const textValidate = ({
		target: { value, name },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = lettersNumbersRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			[name]:
				!value || !isValueValid ? 'The field is filled with an error' : '',
		}));

		setEditedCar((prev) => ({ ...prev, [name]: value }));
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

		setEditedCar((prev) => ({ ...prev, [name]: Number(value) }));
	};

	const chandgeValue = ({
		target: { value, name },
	}: React.ChangeEvent<HTMLInputElement>) => {
		setEditedCar((prev) => ({ ...prev, [name]: value }));
	};

	const requestValidation = () =>
		!error.price &&
		!error.currency &&
		!error.race &&
		!error.name &&
		!error.availableCar &&
		!error.seats &&
		!error.createYear &&
		editedCar.price !== 0 &&
		editedCar.currency &&
		editedCar.race !== 0 &&
		editedCar.name !== '' &&
		editedCar.availableCar !== 0 &&
		editedCar.seats !== 0 &&
		editedCar.createYear !== '';

	const editCar = async () => {
		const isValid = requestValidation();
		let errorMessage = '';
		if (isValid) {
			const carToEdit = {
				...editedCar,
				createYear: selectedDate ? selectedDate.toISOString() : editedCar.createYear,
			};
			await carService
				.editCar(data.id, carToEdit)
				.then(() => {
					serverRequest();
					handleClose();
				})
				.catch((err) => {
					errorMessage = err.response.data.message;
				});
		}
		setNotification((prev) => ({
			...prev,
			severity: isValid && !errorMessage ? 'success' : 'error',
			text:
				isValid && !errorMessage
					? 'Автомобіль успішно відредаговано'
					: errorMessage || 'Обов\'язкові поля не заповнені',
		}));
		setOpenNotification(true);
	};

	return (
		<Modal
			aria-describedby="modal-modal-description"
			aria-labelledby="modal-modal-title"
			onClose={handleClose}
			open={openEditModal}
		>
			<Container>
				<Form>
					<ActionName>Редагувати автомобіль</ActionName>
					<Input
						error={Boolean(error.name)}
						helperText={error.name && error.name}
						label="Назва"
						name="name"
						onBlur={textValidate}
						onChange={chandgeValue}
						type="text"
						value={editedCar.name}
					/>
					<Input
						error={Boolean(error.availableCar)}
						helperText={error.availableCar && error.availableCar}
						label="Доступно автомобілів"
						name="availableCar"
						onBlur={numberValidate}
						onChange={chandgeValue}
						type="text"
						value={editedCar.availableCar}
					/>
					<Input
						error={Boolean(error.price)}
						helperText={error.price && error.price}
						label="Ціна"
						name="price"
						onBlur={numberValidate}
						onChange={chandgeValue}
						type="text"
						value={editedCar.price}
					/>
					<Input
						error={Boolean(error.race)}
						helperText={error.race && error.race}
						label="Пробіг"
						name="race"
						onBlur={numberValidate}
						onChange={chandgeValue}
						type="text"
						value={editedCar.race}
					/>
					<BoxComponent>
						<DatePicker
							label="Рік випуску"
							onChange={(newValue: Date | null) => {
								setSelectedDate(newValue);
								if (newValue) {
									setEditedCar((prev) => ({
										...prev,
										createYear: newValue.toISOString(),
									}));
								}
							}}
							renderInput={(params) => (
								<DateComponent
									{...params}
									error={Boolean(error.createYear)}
									helperText={error.createYear || ''}
								/>
							)}
							value={selectedDate}
							views={['year']}
						/>
					</BoxComponent>
					<Input
						error={Boolean(error.seats)}
						helperText={error.seats && error.seats}
						label="Кількість місць"
						name="seats"
						onBlur={numberValidate}
						onChange={chandgeValue}
						type="text"
						value={editedCar.seats}
					/>
					<ButtonComponent color="inherit" onClick={editCar}>
						Редагувати
					</ButtonComponent>
				</Form>
			</Container>
		</Modal>
	);
};

export default EditModalWindow;
