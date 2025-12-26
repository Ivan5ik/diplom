import React from 'react';

import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { InputAdornment } from '@mui/material';
import IconButton from '@mui/material/IconButton';

import { StatePasswordInput, PropPasswordInput } from '@/type';

import { InputComponent } from './style';

const PasswordInput: React.FC<PropPasswordInput> = ({
	passwordValidate,
	error,
}) => {
	const [values, setValues] = React.useState<StatePasswordInput>({
		password: '',
		showPassword: false,
	});

	const handleClickShowPassword = () => {
		setValues({
			...values,
			showPassword: !values.showPassword,
		});
	};

	const handleMouseDownPassword = (
		event: React.MouseEvent<HTMLButtonElement>
	) => {
		event.preventDefault();
	};

	const handleChange =
		(prop: keyof StatePasswordInput) =>
		(event: React.ChangeEvent<HTMLInputElement>) => {
			setValues({ ...values, [prop]: event.target.value });
		};

	return (
		<InputComponent
			InputProps={{
				endAdornment: (
					<InputAdornment position="end">
						<IconButton
							onClick={handleClickShowPassword}
							onMouseDown={handleMouseDownPassword}
						>
							{values.showPassword ? <Visibility /> : <VisibilityOff />}
						</IconButton>
					</InputAdornment>
				),
			}}
			color="warning"
			error={Boolean(error.passwordError)}
			helperText={error.passwordError && error.passwordError}
			label="Пароль"
			onBlur={passwordValidate}
			onChange={handleChange('password')}
			type={values.showPassword ? 'text' : 'password'}
			value={values.password}
		/>
	);
};

export default PasswordInput;
