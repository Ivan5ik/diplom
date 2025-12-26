import React, { useState, FocusEvent } from 'react';

import { useNavigate } from 'react-router-dom';

import Pages from '@/constants/pages';
import {
	lettersRegExp,
	emailRegExp,
	passwordRegExp,
} from '@/constants/regularExpressions';
import { authService } from '@/services/AuthService';

import AlertNotification from '../alert';

import InputConfirmation from './inputConfirmation';
import PasswordInput from './inputPassword';
import { ButtonComponent, Form, Input } from './style';

const FormRegistration = () => {
	const navigate = useNavigate();
	const [openAlert, setOpenAlert] = useState(false);
	const [alert, setAlert] = useState('');
	const [isSuccessfully, setIsSuccessfully] = useState(false);
	const [newUser, setNewUser] = useState({
		firstName: '',
		lastName: '',
		email: '',
		password: '',
		adminSecretPassword: '',
	});

	const [error, setError] = useState({
		firstName: '',
		lastName: '',
		email: '',
		password: '',
		confirmationPassword: '',
		adminSecretPassword: '',
	});

	const nameValidate = ({
		target: { value, name },
	}: React.FocusEvent<HTMLInputElement>) => {
		const isValueValid = lettersRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			[name]:
				!value || !isValueValid
					? 'Це поле не може бути порожнім, не повинно містити цифри та зайві символи'
					: '',
		}));

		setNewUser((prev) => ({ ...prev, [name]: value }));
	};

	const passwordValidate = ({
		target: { value },
	}: FocusEvent<HTMLInputElement>) => {
		const isValueValid = passwordRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			password: !isValueValid
				? 'Пароль повинен містити мінімум 8 символів, одну велику літеру, одну цифру. Також не повинен містити зайві символи'
				: '',
		}));
		setNewUser((prev) => ({ ...prev, password: value }));
	};

	const emailValidate = ({
		target: { value },
	}: FocusEvent<HTMLInputElement>) => {
		const isValueValid = emailRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			email: !value || !isValueValid ? 'Невірний email' : '',
		}));
		setNewUser((prev) => ({ ...prev, email: value }));
	};

	const confirmationPasswordValidate = ({
		target: { value },
	}: FocusEvent<HTMLInputElement>) => {
		const isValueValid = value !== newUser.password;

		setError((prev) => ({
			...prev,
			confirmationPassword:
				!value || isValueValid ? 'Паролі повинні співпадати' : '',
		}));
		setNewUser((prev) => ({ ...prev, password: value }));
	};

	const adminSecretPasswordValidate = ({
		target: { value },
	}: FocusEvent<HTMLInputElement>) => {
		setNewUser((prev) => ({ ...prev, adminSecretPassword: value }));
		setError((prev) => ({
			...prev,
			adminSecretPassword: '',
		}));
	};

	const handleRegistration = async () => {
		if (
			error.firstName === '' &&
			error.lastName === '' &&
			error.email === '' &&
			error.password === '' &&
			error.confirmationPassword === '' &&
			newUser.firstName !== '' &&
			newUser.lastName !== '' &&
			newUser.email !== '' &&
			newUser.password !== ''
		) {
			// Створюємо об'єкт для відправки, включаючи adminSecretPassword тільки якщо він введений
			const userToRegister = {
				firstName: newUser.firstName,
				lastName: newUser.lastName,
				email: newUser.email,
				password: newUser.password,
				...(newUser.adminSecretPassword && {
					adminSecretPassword: newUser.adminSecretPassword,
				}),
			};

			await authService
				.registration(userToRegister)
				.then(() => {
					navigate(Pages.AUTORIZATION);
				})
				.catch((err) => {
					setOpenAlert(true);
					setAlert(err.response.data.message);
				});
		} else {
			setIsSuccessfully(false);
			setAlert('Обов\'язкові поля не заповнені');
			setOpenAlert(true);
		}
	};

	return (
		<Form>
			<AlertNotification
				alert={alert}
				openAlert={openAlert}
				setOpenAlert={setOpenAlert}
				severity={isSuccessfully ? 'success' : 'error'}
			/>
			<Input
				error={Boolean(error.firstName)}
				helperText={error.firstName && error.firstName}
				label="Ім'я"
				name="firstName"
				onBlur={nameValidate}
				type="text"
			/>
			<Input
				error={Boolean(error.lastName)}
				helperText={error.lastName && error.lastName}
				label="Прізвище"
				name="lastName"
				onBlur={nameValidate}
				type="text"
			/>
			<Input
				error={Boolean(error.email)}
				helperText={error.email && error.email}
				label="Email"
				name="email"
				onBlur={emailValidate}
				type="text"
			/>
			<PasswordInput error={error} passwordValidate={passwordValidate} />
			<InputConfirmation
				confirmationPasswordValidate={confirmationPasswordValidate}
				error={error}
			/>
			<Input
				error={Boolean(error.adminSecretPassword)}
				helperText={
					error.adminSecretPassword
						? error.adminSecretPassword
						: 'Введіть секретний пароль для реєстрації як адміністратор (необов\'язково)'
				}
				label="Секретний пароль адміністратора (необов'язково)"
				name="adminSecretPassword"
				onBlur={adminSecretPasswordValidate}
				type="password"
			/>
			<ButtonComponent onClick={handleRegistration}>
				Реєстрація
			</ButtonComponent>
		</Form>
	);
};

export default FormRegistration;
