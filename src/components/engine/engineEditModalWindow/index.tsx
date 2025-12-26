import React, { useState, useEffect, useCallback } from 'react';

import { InputLabel, MenuItem, Select, Modal } from '@mui/material';

import {
	lettersNumbersRegExp,
	numbersDotsRegExp,
} from '@/constants/regularExpressions';
import { carService } from '@/services/CarService';
import { PropEditEngine, Fuels, Fuel } from '@/type/engine';

import {
	ButtonComponent,
	SelectContainer,
	FlexContainer,
	ActionName,
	Container,
	Input,
	Form,
} from './style';

const EditModalWindow: React.FC<PropEditEngine> = ({
	setOpenNotification,
	setOpenEditModal,
	setNotification,
	openEditModal,
	serverRequest,
	data,
}) => {
	const [fuels, setFuels] = useState<Fuels>([
		{ createdAt: '', updatedAt: '', fuelType: '', id: '' },
	]);
	const [editedEngine, setEditedEngine] = useState({
		volume: 0,
		capacity: 0,
		modelName: '',
		wasteCity: 0,
		wasteOutOfCity: 0,
		averageConsumption: 0,
		modelId: data.modelId,
		fuelId: '',
	});

	const [error, setError] = useState({
		volume: '',
		capacity: '',
		modelName: '',
		wasteCity: '',
		wasteOutOfCity: '',
		averageConsumption: '',
	});

	useEffect(() => {
		setEditedEngine((prev) => ({
			...prev,
			volume: data.volume,
			capacity: data.capacity,
			modelName: data.modelName,
			wasteCity: data.wasteCity,
			wasteOutOfCity: data.wasteOutOfCity,
			averageConsumption: data.averageConsumption,
		}));
	}, [data]);

	const serverRequestFuel = useCallback(async () => {
		carService.getAllFuels().then(function (value: any) {
			setFuels(value);
		});
	}, []);

	useEffect(() => {
		serverRequestFuel();
	}, [serverRequestFuel]);

	const handleClose = () => {
		setOpenEditModal(false);
	};

	const textValidate = ({
		target: { value, name },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = lettersNumbersRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			[name]:
				!value || !isValueValid ? 'The field is filled with an error' : '',
		}));

		setEditedEngine((prev) => ({ ...prev, [name]: value }));
	};

	const numberValidate = ({
		target: { value, name },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = numbersDotsRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			[name]:
				!value || !isValueValid ? 'The field is filled with an error' : '',
		}));

		setEditedEngine((prev) => ({ ...prev, [name]: Number(value) }));
	};

	const chandgeValue = ({
		target: { value, name },
	}: React.ChangeEvent<HTMLInputElement>) => {
		setEditedEngine((prev) => ({ ...prev, [name]: value }));
	};

	const requestValidation = () =>
		!error.volume &&
		!error.capacity &&
		!error.modelName &&
		!error.wasteCity &&
		!error.wasteOutOfCity &&
		!error.averageConsumption &&
		editedEngine.volume !== 0 &&
		editedEngine.capacity !== 0 &&
		editedEngine.modelName &&
		editedEngine.wasteCity !== 0 &&
		editedEngine.wasteOutOfCity !== 0 &&
		editedEngine.averageConsumption !== 0;

	const editEngine = async () => {
		const isValid = requestValidation();
		let errorMessage = '';
		if (isValid) {
			await carService
				.editEngine(data.engineId, editedEngine)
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
					? 'Engine changed successfully'
					: errorMessage || 'Required fields are not filled',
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
					<ActionName>Edit engine</ActionName>
					<Input
						error={Boolean(error.volume)}
						helperText={error.volume && error.volume}
						label="Volume"
						name="volume"
						onBlur={numberValidate}
						onChange={chandgeValue}
						onFocus={(event) => {
							event.target.select();
						}}
						value={editedEngine.volume}
					/>
					<Input
						error={Boolean(error.capacity)}
						helperText={error.capacity && error.capacity}
						label="Capacity"
						name="capacity"
						onBlur={numberValidate}
						onChange={chandgeValue}
						onFocus={(event) => {
							event.target.select();
						}}
						value={editedEngine.capacity}
					/>
					<Input
						error={Boolean(error.modelName)}
						helperText={error.modelName && error.modelName}
						label="Model name"
						name="modelName"
						onBlur={textValidate}
						onChange={chandgeValue}
						onFocus={(event) => {
							event.target.select();
						}}
						value={editedEngine.modelName}
					/>
					<Input
						error={Boolean(error.wasteCity)}
						helperText={error.wasteCity && error.wasteCity}
						label="Waste city"
						name="wasteCity"
						onBlur={numberValidate}
						onChange={chandgeValue}
						onFocus={(event) => {
							event.target.select();
						}}
						value={editedEngine.wasteCity}
					/>
					<Input
						error={Boolean(error.wasteOutOfCity)}
						helperText={error.wasteOutOfCity && error.wasteOutOfCity}
						label="Waste out of city"
						name="wasteOutOfCity"
						onBlur={numberValidate}
						onChange={chandgeValue}
						onFocus={(event) => {
							event.target.select();
						}}
						value={editedEngine.wasteOutOfCity}
					/>
					<Input
						error={Boolean(error.averageConsumption)}
						helperText={error.averageConsumption && error.averageConsumption}
						label="Average consumption"
						name="averageConsumption"
						onBlur={numberValidate}
						onChange={chandgeValue}
						onFocus={(event) => {
							event.target.select();
						}}
						value={editedEngine.averageConsumption}
					/>
					<FlexContainer>
						<SelectContainer fullWidth>
							<InputLabel id="demo-simple-select-label">Fuel</InputLabel>
							<Select
								id="demo-simple-select"
								label="Fuel"
								labelId="demo-simple-select-label"
								onChange={(event) =>
									setEditedEngine((prev) => ({
										...prev,
										fuelId: event.target.value,
									}))
								}
								value={editedEngine.fuelId}
							>
								{fuels.map((fuel: Fuel, index: number) => (
									<MenuItem key={index} value={fuel.id}>
										{fuel.fuelType}
									</MenuItem>
								))}
							</Select>
						</SelectContainer>
						<ButtonComponent onClick={editEngine}>Edit</ButtonComponent>
					</FlexContainer>
				</Form>
			</Container>
		</Modal>
	);
};

export default EditModalWindow;
