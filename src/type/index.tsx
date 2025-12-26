import { ReactNode, Dispatch, SetStateAction } from 'react';

export type Routes = RouteModel[];

export type RouteModel = {
	path: string;
	element: ReactNode;
	isPrivate?: boolean;
};

export type Question = {
	question: string;
	answer: string;
	id: number;
	isHidden: boolean;
};

export type Questions = Question[];

export type PropQuestions = {
	question: Question[];
	setQuestion: Dispatch<SetStateAction<Question[]>>;
};

export type HeaderItem = {
	path: string;
	name: string;
	isShow: boolean;
};

export type DataUserType = {
	firstName: string;
	lastName: string;
	phone: string;
	email: string;
};

export interface IPassword {
	confirmPassword: string;
	currentPassword: string;
	newPassword: string;
}

export type NotificationType = {
	severity: string;
	text: string;
};

export type UserType = {
	id: string;
	createdAt: string;
	updatedAt: string;
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	avatar: string;
	role: Roles;
};

export interface INewUser {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	role?: string;
	adminSecretPassword?: string;
}

export interface ILogin {
	email: string;
	password: string;
}
export interface IFeedback {
	phone: string;
	comment: string;
	name: string;
}

export interface INewBodyType {
	body: string;
	icon: string;
}

export interface INewDriveType {
	typeOfDrive: string;
}

export interface INewTransmissionType {
	transmission: string;
}

export type FilePropTypes = {
	setFile: Dispatch<React.SetStateAction<any>>;
	setNotification: Dispatch<React.SetStateAction<NotificationType>>;
	setOpenNotification: Dispatch<React.SetStateAction<boolean>>;
};

export type User = {
	avatar: null | string;
	createdAt: string;
	email: string;
	firstName: string;
	id: string;
	lastName: string;
	phone: null | string;
	role: string;
	updatedAt: string;
};

export type Users = {
	users: Array<User>;
	total?: number;
};

export type UserData = {
	page: number;
	rowsPerPage: number;
	searchTerm: string;
};

export type FeedbackData = UserData;

export type Feedback = {
	comment: string;
	createdAt: string;
	id: string;
	isCall: boolean;
	name: string;
	phone: string;
	updatedAt: string;
};

export type Feedbacks = {
	feedbacks: Array<Feedback>;
	total?: number;
};

export enum Roles {
	guest = 'guest',
	admin = 'admin',
}

export interface TabPanelProps {
	children?: React.ReactNode;
	index: number;
	value: number;
}

export type RequestSuccessful = {
	success: boolean;
};

export type Error = {
	emailError?: string;
	passwordError?: string;
	firstName?: string;
	lastName?: string;
	email?: string;
	password?: string;
	confirmationPassword?: string;
	role?: string;
};

export type PropPasswordInput = {
	passwordValidate:
		| React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>
		| undefined;
	error: Error;
};

export type PropInputConfirmation = {
	confirmationPasswordValidate:
		| React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>
		| undefined;
	error: Error;
};

export interface StatePasswordInput {
	password: string;
	showPassword: boolean;
}

export type ImageCard = {
	width: string;
	margin: string;
};

export type DefaultErrorsFeedbackType = {
	name: string;
	phone: string;
	isAgreedPolicy: boolean;
};

export type DefaultFeedbackType = {
	phone: string;
	comment: string;
	name: string;
};
