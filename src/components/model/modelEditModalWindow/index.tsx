import React, { useState, useEffect } from 'react';

import { Modal } from '@mui/material';

import { lettersNumbersRegExp } from '@/constants/regularExpressions';
import { carService } from '@/services/CarService';
import { PropEditModel } from '@/type/model';

import { ButtonComponent, ActionName, Container, Input, Form } from './style';

const EditModalWindow: React.FC<PropEditModel> = ({
	setOpenNotification,
	setOpenEditModal,
	setNotification,
	openEditModal,
	serverRequest,
	name,
	id,
}) => {
	const [editedModel, setEditedModel] = useState({
		name: '',
	});
	const [error, setError] = useState({
		name: '',
	});

	const handleClose = () => {
		setOpenEditModal(false);
	};

	useEffect(() => {
		setEditedModel({ name: name });
	}, [name]);

	const nameValidate = ({
		target: { value },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = lettersNumbersRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			name: !value || !isValueValid ? 'Incorrect name' : '',
		}));
		setEditedModel((prev) => ({ ...prev, name: value }));
	};

	const chandgeValue = ({
		target: { value },
	}: React.ChangeEvent<HTMLInputElement>) => {
		setEditedModel((prev) => ({ ...prev, name: value }));
	};

	const requestValidation = () => !error.name && editedModel.name;

	const editModel = async () => {
		const isValid = requestValidation();
		let errorMessage = '';
		if (isValid) {
			await carService
				.editModel(id, editedModel)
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
					? 'Model changed successfully'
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
					<ActionName>Edit model</ActionName>
					<Input
						error={Boolean(error.name)}
						helperText={error.name && error.name}
						label="Model name"
						name="name"
						onBlur={nameValidate}
						onChange={chandgeValue}
						type="text"
						value={editedModel.name}
					/>
					<ButtonComponent onClick={editModel}>Edit</ButtonComponent>
				</Form>
			</Container>
		</Modal>
	);
};

export default EditModalWindow;
