import React, { useState, FocusEvent } from 'react';

import { useNavigate } from 'react-router-dom';

import { emailRegExp } from '@/constants/regularExpressions';
import { userService } from '@/services/UserService';

import Pages from '../../constants/pages';
import { useAppDispatch } from '../../hooks';
import { authService } from '../../services/AuthService';
import { storageService } from '../../services/StorageService';
import { addUser } from '../../store/userSlice';
import AlertNotification from '../alert';

import PasswordInput from './inputPassword';
import { ButtonComponent, InputComponent, Form } from './style';

const FormAuthorization = () => {
	const navigate = useNavigate();
	const dispatch = useAppDispatch();
	const [userData, setUserData] = useState({ email: '', password: '' });
	const [error, setError] = useState({ emailError: '', passwordError: '' });
	const [alert, setAlert] = useState('');
	const [openAlert, setOpenAlert] = useState(false);

	const handleOpenAlert = () => {
		setOpenAlert(true);
	};

	const passwordValidate = ({
		target: { value },
	}: FocusEvent<HTMLInputElement>) => {
		setError((prev) => ({
			...prev,
			passwordError: !value ? 'Поле пароля не може бути порожнім' : '',
		}));
		setUserData((prev) => ({ ...prev, password: value }));
	};

	const emailValidate = ({
		target: { value },
	}: FocusEvent<HTMLInputElement>) => {
		const isValueValid = emailRegExp.test(String(value));

		setError((prev) => ({
			...prev,
			emailError: !value || !isValueValid ? 'Невірний email' : '',
		}));
		setUserData((prev) => ({ ...prev, email: value }));
	};

	const handleLogin = async () => {
		if (
			error.emailError === '' &&
			error.passwordError === '' &&
			userData.email !== '' &&
			userData.password !== ''
		) {
			await authService
				.login(userData)
				.then((response) => {
					userService.getMe().then((res) => dispatch(addUser(res)));
					const obj = Object.values(response).toString();
					storageService.set('access_token', obj);
					navigate(Pages.CATALOG);
				})
				.catch((err) => {
					handleOpenAlert();
					setAlert(err.response.data.message);
				});
		} else {
			setAlert('Обов\'язкові поля не заповнені');
			handleOpenAlert();
		}
	};

	return (
		<Form>
			<AlertNotification
				alert={alert}
				openAlert={openAlert}
				setOpenAlert={setOpenAlert}
				severity="error"
			/>
			<InputComponent
				error={Boolean(error.emailError)}
				helperText={error.emailError && error.emailError}
				label="Email"
				name="email"
				onBlur={emailValidate}
				type="text"
			/>
			<PasswordInput error={error} passwordValidate={passwordValidate} />
			<ButtonComponent onClick={handleLogin}>Увійти</ButtonComponent>
		</Form>
	);
};

export default FormAuthorization;
