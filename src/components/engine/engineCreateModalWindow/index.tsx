import React, { useState, useCallback, useEffect } from 'react';

import { InputLabel, MenuItem, Select, Modal } from '@mui/material';

import {
	lettersNumbersRegExp,
	numbersDotsRegExp,
} from '@/constants/regularExpressions';
import { carService } from '@/services/CarService';
import { Fuels, PropEngineCreate, NewEngine } from '@/type/engine';

import {
	SelectContainer,
	ButtonComponent,
	FlexContainer,
	ActionName,
	Container,
	Input,
	Form,
} from './style';

const CreateEngineModalWindow: React.FC<PropEngineCreate> = ({
	setOpenNotification,
	setOpenCreateModal,
	setNotification,
	openCreateModal,
	serverRequest,
	data,
}) => {
	const [fuels, setFuels] = useState<Fuels>([
		{ createdAt: '', updatedAt: '', fuelType: '', id: '' },
	]);
	const [newEngine, setNewEngine] = useState<NewEngine>({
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

	const serverRequestFuel = useCallback(async () => {
		carService.getAllFuels().then(function (value: any) {
			setFuels(value);
		});
	}, []);

	useEffect(() => {
		serverRequestFuel();
	}, [serverRequestFuel]);

	const textValidate = ({
		target: { value, name },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = lettersNumbersRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			[name]:
				!value || !isValueValid ? 'The field is filled with an error' : '',
		}));

		setNewEngine((prev) => ({ ...prev, [name]: value }));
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

		setNewEngine((prev) => ({ ...prev, [name]: Number(value) }));
	};

	const chandgeValue = ({
		target: { value, name },
	}: React.ChangeEvent<HTMLInputElement>) => {
		setNewEngine((prev) => ({ ...prev, [name]: value }));
	};
	const handleClose = () => {
		setOpenCreateModal(false);
	};

	const requestValidation = () =>
		!error.volume &&
		!error.capacity &&
		!error.modelName &&
		!error.wasteCity &&
		!error.wasteOutOfCity &&
		!error.averageConsumption &&
		newEngine.volume !== 0 &&
		newEngine.capacity !== 0 &&
		newEngine.modelName &&
		newEngine.wasteCity !== 0 &&
		newEngine.wasteOutOfCity !== 0 &&
		newEngine.averageConsumption !== 0;

	const addNewEngine = async () => {
		const isValid = requestValidation();
		let errorMessage = '';
		if (isValid) {
			await carService
				.addEngine(newEngine)
				.then(() => {
					serverRequest();
					handleClose();
					setNewEngine({
						volume: 0,
						capacity: 0,
						modelName: '',
						wasteCity: 0,
						wasteOutOfCity: 0,
						averageConsumption: 0,
						modelId: data.modelId,
						fuelId: '',
					});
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
					? 'Engine added successfully'
					: errorMessage || 'Required fields are not filled',
		}));
		setOpenNotification(true);
	};

	return (
		<Modal
			aria-describedby="modal-modal-description"
			aria-labelledby="modal-modal-title"
			onClose={handleClose}
			open={openCreateModal}
		>
			<Container>
				<Form>
					<ActionName>Add engine to database</ActionName>
					<Input
						autoComplete="off"
						error={Boolean(error.volume)}
						helperText={error.volume && error.volume}
						label="Volume"
						name="volume"
						onBlur={numberValidate}
						onChange={chandgeValue}
						onFocus={(event) => {
							event.target.select();
						}}
					/>
					<Input
						autoComplete="off"
						error={Boolean(error.capacity)}
						helperText={error.capacity && error.capacity}
						label="Capacity"
						name="capacity"
						onBlur={numberValidate}
						onChange={chandgeValue}
						onFocus={(event) => {
							event.target.select();
						}}
					/>
					<Input
						autoComplete="off"
						error={Boolean(error.modelName)}
						helperText={error.modelName && error.modelName}
						label="Model name"
						name="modelName"
						onBlur={textValidate}
						onChange={chandgeValue}
					/>
					<Input
						autoComplete="off"
						error={Boolean(error.wasteCity)}
						helperText={error.wasteCity && error.wasteCity}
						label="Waste city"
						name="wasteCity"
						onBlur={numberValidate}
						onChange={chandgeValue}
						onFocus={(event) => {
							event.target.select();
						}}
					/>
					<Input
						autoComplete="off"
						error={Boolean(error.wasteOutOfCity)}
						helperText={error.wasteOutOfCity && error.wasteOutOfCity}
						label="Waste out of city"
						name="wasteOutOfCity"
						onBlur={numberValidate}
						onChange={chandgeValue}
						onFocus={(event) => {
							event.target.select();
						}}
					/>
					<Input
						autoComplete="off"
						error={Boolean(error.averageConsumption)}
						helperText={error.averageConsumption && error.averageConsumption}
						label="Average consumption"
						name="averageConsumption"
						onBlur={numberValidate}
						onChange={chandgeValue}
						onFocus={(event) => {
							event.target.select();
						}}
					/>
					<FlexContainer>
						<SelectContainer fullWidth>
							<InputLabel id="demo-simple-select-label">Fuel</InputLabel>
							<Select
								id="demo-simple-select"
								label="Fuel"
								labelId="demo-simple-select-label"
								onChange={(event) =>
									setNewEngine((prev) => ({
										...prev,
										fuelId: event.target.value,
									}))
								}
								value={newEngine.fuelId}
							>
								{fuels.map((fuel: any, index: number) => (
									<MenuItem key={index} value={fuel.id}>
										{fuel.fuelType}
									</MenuItem>
								))}
							</Select>
						</SelectContainer>
						<ButtonComponent onClick={addNewEngine}>Add engine</ButtonComponent>
					</FlexContainer>
				</Form>
			</Container>
		</Modal>
	);
};

export default CreateEngineModalWindow;
