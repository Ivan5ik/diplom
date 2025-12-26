import React, { useState, useEffect } from 'react';

import { Modal } from '@mui/material';

import { lettersRegExp, hexRegExp } from '@/constants/regularExpressions';
import { carService } from '@/services/CarService';
import { PropEditColor } from '@/type/color';

import { ButtonComponent, ActionName, Container, Input, Form } from './style';

const EditModalWindow: React.FC<PropEditColor> = ({
	setOpenNotification,
	setOpenEditModal,
	setNotification,
	openEditModal,
	serverRequest,
	data,
}) => {
	const [editedColor, setEditedColor] = useState({
		color: '',
		hex: '',
	});

	const [error, setError] = useState({
		color: '',
		hex: '',
	});

	const handleClose = () => {
		setOpenEditModal(false);
	};

	useEffect(() => {
		setEditedColor((prev) => ({ ...prev, color: data.color, hex: data.hex }));
	}, [data]);

	const colorValidate = ({
		target: { value },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = lettersRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			color: !value || !isValueValid ? 'Incorrect color' : '',
		}));
		setEditedColor((prev) => ({ ...prev, color: value }));
	};

	const hexValidate = ({
		target: { value },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = hexRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			hex: !value || !isValueValid ? 'Incorrect hex' : '',
		}));
		setEditedColor((prev) => ({ ...prev, hex: value }));
	};

	const chandgeValue = ({
		target: { value, name },
	}: React.ChangeEvent<HTMLInputElement>) => {
		setEditedColor((prev) => ({ ...prev, [name]: value }));
	};

	const requestValidation = () =>
		!error.color && !error.hex && editedColor.color && editedColor.hex;

	const editColor = async () => {
		const isValid = requestValidation();
		if (isValid) {
			await carService.editСolor(data.id, editedColor);
			serverRequest();
			handleClose();
		}
		setNotification((prev) => ({
			...prev,
			severity: isValid ? 'success' : 'error',
			text: isValid
				? 'Color changed successfully'
				: 'Required fields are not filled',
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
					<ActionName>Edit color</ActionName>
					<Input
						error={Boolean(error.color)}
						helperText={error.color && error.color}
						label="Color name"
						name="color"
						onBlur={colorValidate}
						onChange={chandgeValue}
						type="text"
						value={editedColor.color}
					/>
					<Input
						error={Boolean(error.hex)}
						helperText={error.hex && error.hex}
						label="Color hex"
						name="hex"
						onBlur={hexValidate}
						onChange={chandgeValue}
						type="text"
						value={editedColor.hex}
					/>
					<ButtonComponent onClick={editColor}>Edit</ButtonComponent>
				</Form>
			</Container>
		</Modal>
	);
};

export default EditModalWindow;
