import {
	DataUserType,
	DefaultErrorsFeedbackType,
	DefaultFeedbackType,
	IPassword,
	NotificationType,
} from '@/type';
import {
	Ordering,
	Dir,
	IPagination,
	OrderingOptionsType,
} from '@/type/catalog';

import { PAGE_SIZES } from './filters';

export const CURRENCY: string[] = ['USD', 'EUR', 'UAH', 'BTC'];

export const CAR_TABLE = [
	{ id: 'name', label: 'Назва автомобіля', minWidth: 140 },
	{ id: 'createYear', label: 'Рік випуску', minWidth: 140 },
	{ id: 'model', label: 'Модель', minWidth: 140 },
	{ id: 'bodyType', label: 'Тип кузова', minWidth: 140 },
	{ id: 'color', label: 'Колір', minWidth: 140 },
	{ id: 'transmission', label: 'Коробка передач', minWidth: 140 },
	{ id: 'availableCar', label: 'Доступно', minWidth: 140 },
];

export const COLOR_TABLE = [
	{ id: 'hex', label: 'Колір', minWidth: 80 },
	{ id: 'color', label: 'Назва кольору', minWidth: 130 },
	{ id: 'createdAt', label: 'Створено', minWidth: 100 },
	{ id: 'actions', label: '', minWidth: 100 },
];

export const USER_TABLE = [
	{ id: 'firstName', label: 'Ім\'я', minWidth: 100 },
	{ id: 'lastName', label: 'Прізвище', minWidth: 100 },
	{ id: 'email', label: 'Email', minWidth: 90 },
	{ id: 'createdAt', label: 'Створено', minWidth: 80 },
	{ id: 'phone', label: 'Телефон', minWidth: 50 },
];

export const BRAND_TABLE = [
	{ id: 'name', label: 'Назва марки', minWidth: 130 },
	{ id: 'phone', label: 'Телефон', minWidth: 100 },
	{
		id: 'createdAt',
		label: 'Створено',
		minWidth: 90,
	},
	{ id: 'actions', label: '', minWidth: 100 },
];

export const DEFAULT_USER_OBJ: DataUserType = {
	firstName: '',
	lastName: '',
	phone: '',
	email: '',
};

export const DEFAULT_PASSWORDS_STATE: IPassword = {
	currentPassword: '',
	newPassword: '',
	confirmPassword: '',
};

export const DEFAULT_NOTIFICATION_STATE: NotificationType = {
	severity: 'error',
	text: '',
};
export const FEEDBACK_TABLE = [
	{ id: 'name', label: 'Ім\'я', minWidth: 50 },
	{ id: 'phone', label: 'Телефон', minWidth: 50 },
	{ id: 'comment', label: 'Коментар', minWidth: 250 },
	{ id: 'createdAt', label: 'Створено', minWidth: 80 },
	{ id: 'isCall', label: 'Статус', minWidth: 50 },
	{ id: 'actions', label: '', minWidth: 100 },
];

export const VALID_IMAGE_EXTENSIONS: string[] = [
	'png',
	'jpeg',
	'jpg',
	'webp',
	'jfif',
	'pjpeg',
	'pjp',
];

export const DEFAULT_FEEDBACK_FORM: DefaultFeedbackType = {
	phone: '',
	comment: '',
	name: '',
};

export const DEFAULT_ERRORS_FEEDBACK: DefaultErrorsFeedbackType = {
	name: '',
	phone: '',
	isAgreedPolicy: false,
};

export const ORDERING_OPTIONS: OrderingOptionsType[] = [
	{ name: 'Дата створення', value: Ordering.createdAt },
	{ name: 'Ціна', value: Ordering.price },
	{ name: 'Рік', value: Ordering.createYear },
	{ name: 'Пробіг', value: Ordering.race },
];
export const DEFAULT_PAGINATION_REQUEST: IPagination = {
	page: 1,
	pageSize: PAGE_SIZES[0],
	searchTerm: '',
	dir: Dir.ascend,
	ordering: Ordering.createdAt,
};
