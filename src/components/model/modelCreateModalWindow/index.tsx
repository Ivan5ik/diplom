import React, { useState } from 'react';

import { Modal } from '@mui/material';

import { lettersRegExp } from '@/constants/regularExpressions';
import { carService } from '@/services/CarService';
import { PropCreateModel } from '@/type/model';

import { ButtonComponent, ActionName, Container, Input, Form } from './style';

const CreateModelModalWindow: React.FC<PropCreateModel> = ({
	setOpenNotification,
	setOpenCreateModal,
	openCreateModal,
	setNotification,
	serverRequest,
	id,
}) => {
	const [newModel, setNewModel] = useState({
		name: '',
	});
	const [error, setError] = useState({
		name: '',
	});

	const nameValidate = ({
		target: { value },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = lettersRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			color: !value || !isValueValid ? 'Incorrect model' : '',
		}));
		setNewModel((prev) => ({ ...prev, name: value }));
	};

	const chandgeName = ({
		target: { value },
	}: React.ChangeEvent<HTMLInputElement>) => {
		setNewModel((prev) => ({ ...prev, name: value }));
	};

	const handleClose = () => {
		setOpenCreateModal(false);
	};

	const requestValidation = () => !error.name && newModel.name;

	const addModel = async () => {
		const isValid = requestValidation();
		if (isValid) {
			await carService.addModel(id, newModel);
			serverRequest();
			handleClose();
			setNewModel({ name: '' });
		}
		setNotification((prev) => ({
			...prev,
			severity: isValid ? 'success' : 'error',
			text: isValid
				? 'Model added successfully'
				: 'Required fields are not filled',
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
					<ActionName>Create model</ActionName>
					<Input
						error={Boolean(error.name)}
						helperText={error.name && error.name}
						label="Model name"
						name="model"
						onBlur={nameValidate}
						onChange={chandgeName}
						type="text"
						value={newModel.name}
					/>
					<ButtonComponent onClick={addModel}>Create</ButtonComponent>
				</Form>
			</Container>
		</Modal>
	);
};

export default CreateModelModalWindow;
