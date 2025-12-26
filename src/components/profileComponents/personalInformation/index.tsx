import React, { useEffect, useState, ChangeEvent } from 'react';

import { Grid, Stack, AlertColor } from '@mui/material';

import TextInput from '@/components/inputs/textInput';
import { DEFAULT_USER_OBJ } from '@/constants';
import {
	emailRegExp,
	lettersRegExp,
	telephoneNumberRegExp,
} from '@/constants/regularExpressions';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { userService } from '@/services/UserService';
import { addUser } from '@/store/userSlice';
import { DataUserType } from '@/type';

import AlertNotification from '../../alert';

import { StyledButton, StyledCancelButton } from './style';

const PersonalInformation = () => {
	const dispatch = useAppDispatch();
	const user = useAppSelector((state) => state.user.obj);
	const [isAbleEdited, setAbleEdited] = useState(false);
	const [errors, setErrors] = useState<DataUserType>(DEFAULT_USER_OBJ);
	const [openAlert, setOpenAlert] = useState(false);
	const [severity, setSeverity] = useState('success');
	const [alert, setAlert] = useState('');
	const [userData, setUserData] = useState(
		user
			? {
					firstName: user.firstName,
					lastName: user.lastName,
					phone: user.phone,
					email: user.email,
			  }
			: DEFAULT_USER_OBJ
	);

	const handleErrors = (idValid: boolean, field: string, error: string) => {
		setErrors((prev) => ({
			...prev,
			[field]: idValid ? '' : error,
		}));
	};

	const handleEditState = () => {
		setAbleEdited(!isAbleEdited);
	};

	const handleUserInformation = (
		event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		setUserData((prev) => ({
			...prev,
			[event.target.name]: event.target.value,
		}));
		validateFields(event.target.name, event.target.value);
	};

	const handleCancel = () => {
		handleEditState();
		setErrors(DEFAULT_USER_OBJ);
		setUserData(
			user
				? {
						firstName: user.firstName,
						lastName: user.lastName,
						phone: user.phone,
						email: user.email,
				  }
				: DEFAULT_USER_OBJ
		);
	};

	const validateFields = (field: string, value: string): void => {
		switch (field) {
			case 'phone':
				handleErrors(telephoneNumberRegExp.test(value), field, 'phone');
				break;

			case 'firstName':
				handleErrors(lettersRegExp.test(value), field, 'first name');
				break;

			case 'lastName':
				handleErrors(lettersRegExp.test(value), field, 'last name');
				break;

			case 'email':
				handleErrors(emailRegExp.test(value), field, 'email');
				break;

			default:
				break;
		}
	};

	const isValid = (): boolean => !Object.values(errors).some((el) => el !== '');

	const handleSave = async () => {
		if (isValid()) {
			handleEditState();
			await userService
				.updateData(userData)
				.then(() => {
					setSeverity('success');
					setAlert('Інформацію оновлено');
				})
				.catch((err) => {
					setSeverity('error');
					setAlert(err.response.data.message);
				})
				.finally(() => {
					setOpenAlert(true);
				});
			await userService.getMe().then((res) => dispatch(addUser(res)));
		}
	};

	useEffect(() => {
		setUserData(
			user
				? {
						firstName: user.firstName,
						lastName: user.lastName,
						phone: user.phone,
						email: user.email,
				  }
				: DEFAULT_USER_OBJ
		);
	}, [user]);

	return (
		<>
			<AlertNotification
				alert={alert}
				openAlert={openAlert}
				setOpenAlert={setOpenAlert}
				severity={severity as AlertColor}
			/>
			<Grid container spacing={2}>
				<Grid item md={6} sm={6} xs={12}>
					<TextInput
						error={errors.firstName}
						handleUserInformation={handleUserInformation}
						label={'Ім\'я'}
						name={'firstName'}
						readOnly={!isAbleEdited}
						value={userData.firstName}
					/>
				</Grid>
				<Grid item md={6} sm={6} xs={12}>
					<TextInput
						error={errors.lastName}
						handleUserInformation={handleUserInformation}
						label={'Прізвище'}
						name={'lastName'}
						readOnly={!isAbleEdited}
						value={userData.lastName}
					/>
				</Grid>
				<Grid item md={6} sm={6} xs={12}>
					<TextInput
						error={errors.email}
						handleUserInformation={handleUserInformation}
						label={'Email'}
						name={'email'}
						readOnly={!isAbleEdited}
						value={userData.email}
					/>
				</Grid>
				<Grid item md={6} sm={6} xs={12}>
					<TextInput
						error={errors.phone}
						handleUserInformation={handleUserInformation}
						label={'Телефон'}
						name={'phone'}
						readOnly={!isAbleEdited}
						value={userData.phone}
					/>
				</Grid>
			</Grid>
			{!isAbleEdited ? (
				<StyledButton onClick={handleEditState}>Редагувати інформацію</StyledButton>
			) : (
				<Stack direction="row">
					<StyledButton disabled={!isValid()} onClick={handleSave}>
						Зберегти
					</StyledButton>
					<StyledCancelButton onClick={handleCancel}>Скасувати</StyledCancelButton>
				</Stack>
			)}
		</>
	);
};

export default PersonalInformation;
