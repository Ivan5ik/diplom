import React, { ChangeEvent, FC } from 'react';

import { StyledInput } from './style';

type Props = {
	readOnly: boolean;
	error: string;
	handleUserInformation: (
		event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => void;
	value: string;
	label: string;
	name: string;
};

const TextInput: FC<Props> = ({
	readOnly,
	error,
	handleUserInformation,
	value,
	label,
	name,
}) => {
	return (
		<StyledInput
			InputProps={{
				readOnly: readOnly,
			}}
			error={!!error}
			helperText={error ? 'Невірне ' + error : ''}
			label={label}
			name={name}
			onChange={handleUserInformation}
			placeholder={label || 'не вказано'}
			value={value || ''}
		/>
	);
};

export default TextInput;
