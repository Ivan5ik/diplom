import React from 'react';

import {
	DialogContentText,
	DialogActions,
	DialogTitle,
	Dialog,
} from '@mui/material';

import { carService } from '@/services/CarService';
import { PropCarDelete } from '@/type/car';

import { ButtonComponent } from './style';

const DeleteModalWindow: React.FC<PropCarDelete> = ({
	setOpenNotification,
	setOpenDeleteModal,
	setNotification,
	openDeleteModal,
	serverRequest,
	id,
}) => {
	const handleCloseAlert = () => {
		setOpenDeleteModal(false);
	};
	const confirmDeletion = async () => {
		await carService.deleteCar(id);
		serverRequest();
		setOpenDeleteModal(false);
		setNotification((prev) => ({
			...prev,
			severity: 'success',
			text: 'Автомобіль успішно видалено',
		}));
		setOpenNotification(true);
	};

	return (
		<Dialog
			aria-describedby="alert-dialog-description"
			aria-labelledby="alert-dialog-title"
			onClose={handleCloseAlert}
			open={openDeleteModal}
		>
			<DialogTitle id="alert-dialog-title" sx={{ paddingBottom: '0' }}>
				Видалити
			</DialogTitle>
			<DialogContentText
				id="alert-dialog-description"
				sx={{ padding: '10px 10px 10px 24px' }}
			>
				Ви впевнені, що хочете видалити цей автомобіль?
			</DialogContentText>
			<DialogActions sx={{ justifyContent: 'flex-end' }}>
				<ButtonComponent onClick={handleCloseAlert}>Скасувати</ButtonComponent>
				<ButtonComponent onClick={confirmDeletion}>Видалити</ButtonComponent>
			</DialogActions>
		</Dialog>
	);
};

export default DeleteModalWindow;
