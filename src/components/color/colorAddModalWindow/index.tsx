import React, { useState } from 'react';

import { Modal } from '@mui/material';

import { lettersRegExp, hexRegExp } from '@/constants/regularExpressions';
import { carService } from '@/services/CarService';
import { PropAddColorModal } from '@/type/color';

import { ButtonComponent, ActionName, Container, Input, Form } from './style';

const ColorModalWindow: React.FC<PropAddColorModal> = ({
	setOpenNotification,
	setNotification,
	serverRequest,
	handleClose,
	open,
}) => {
	const [newColor, setNewColor] = useState({
		color: '',
		hex: '',
	});

	const [error, setError] = useState({
		color: '',
		hex: '',
	});

	const colorValidate = ({
		target: { value },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = lettersRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			color: !value || !isValueValid ? 'Incorrect color' : '',
		}));
		setNewColor((prev) => ({ ...prev, color: value }));
	};

	const hexValidate = ({
		target: { value },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = hexRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			hex: !value || !isValueValid ? 'Incorrect hex' : '',
		}));
		setNewColor((prev) => ({ ...prev, hex: value }));
	};

	const chandgeValue = ({
		target: { value, name },
	}: React.ChangeEvent<HTMLInputElement>) => {
		setNewColor((prev) => ({ ...prev, [name]: value }));
	};

	const requestValidation = () =>
		!error.color && !error.hex && newColor.color && newColor.hex;

	const addNewColor = async () => {
		const isValid = requestValidation();
		if (isValid) {
			await carService.addColor(newColor);
			serverRequest();
			handleClose();
			setNewColor((prev) => ({ ...prev, color: '', hex: '' }));
		}
		setNotification((prev) => ({
			...prev,
			severity: isValid ? 'success' : 'error',
			text: isValid
				? 'Color added successfully'
				: 'Required fields are not filled',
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
					<ActionName>Add color to database</ActionName>
					<Input
						error={Boolean(error.color)}
						helperText={error.color && error.color}
						label="Color name"
						name="color"
						onBlur={colorValidate}
						onChange={chandgeValue}
						type="text"
						value={newColor.color}
					/>
					<Input
						error={Boolean(error.hex)}
						helperText={error.hex && error.hex}
						label="Color hex"
						name="hex"
						onBlur={hexValidate}
						onChange={chandgeValue}
						type="text"
						value={newColor.hex}
					/>
					<ButtonComponent onClick={addNewColor}>Add</ButtonComponent>
				</Form>
			</Container>
		</Modal>
	);
};

export default ColorModalWindow;
