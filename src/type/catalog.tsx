import { ReactNode } from 'react';

export interface IFilter {
	field: string;
	type: string;
	from: number | null;
	to: number | null;
	disabled: boolean;
	values: string[];
}
export interface IPagination {
	page: number;
	pageSize: number;
	searchTerm: string;
	dir: Dir;
	ordering: Ordering;
}

export enum Dir {
	ascend = 'ascend',
	descend = 'descend',
}

export enum Ordering {
	createdAt = 'createdAt',
	price = 'price',
	createYear = 'createYear',
	race = 'race',
}

export enum BodyTypeEnum {
	sedan = 'sedan',
	suv = 'suv',
	hatchback = 'hatchback',
	wagon = 'wagon',
	coupe = 'coupe',
	cabriolet = 'cabriolet',
	limousine = 'limousine',
	van = 'van',
}

export enum FilterFieldEnum {
	price = 'price',
	race = 'race',
	createYear = 'createYear',
	brand = 'brand',
	drive = 'drive',
	bodyType = 'bodyType',
	color = 'color',
	fuelType = 'fuelType',
	transmission = 'transmission',
}

export enum FieldTypeEnum {
	array = 'array',
	range = 'range',
	date_range = 'date_range',
}

export enum CurrencyEnum {
	USD = 'USD',
	EUR = 'EUR',
	UAH = 'UAH',
}

export type CarType = {
	id: string;
	createdAt: string;
	updatedAt: string;
	price: number;
	currency: CurrencyEnum;
	name: string;
	race: number;
	createYear: string;
	availableCar: number;
	inStock: boolean;
	images: string[];
	mainImage: number;
	seats: number;
	brand: BrandType;
	model: ModelType;
	drive: DriveType;
	bodyType: BodyType;
	engine: EngineType;
	color: ColorType;
	transmission: TransmissionType;
};

export type BrandType = {
	id: string;
	createdAt: string;
	updatedAt: string;
	phone: string;
	name: string;
	logo: string;
	car?: CarType[];
};

export type ModelType = {
	id: string;
	createdAt: string;
	updatedAt: string;
	name: string;
	brandId: string;
	cars?: CarType[];
};

export type DriveType = {
	id: string;
	createdAt: string;
	updatedAt: string;
	typeOfDrive: string;
	cars?: CarType[];
};

export type BodyType = {
	id: string;
	createdAt: string;
	updatedAt: string;
	body: BodyTypeEnum;
	icon: string | null;
	car?: CarType;
};

export type EngineType = {
	id: string;
	createdAt: string;
	updatedAt: string;
	volume: number;
	capacity: number;
	modelName: string;
	isElectro: boolean;
	wasteCity: number;
	wasteOutOfCity: number;
	averageConsumption: number;
	fuel: FuelType;
	cars?: CarType[];
};

export type ColorType = {
	id: string;
	createdAt: string;
	updatedAt: string;
	color: string;
	hex: string;
	cars?: CarType[];
};

export type TransmissionType = {
	id: string;
	createdAt: string;
	updatedAt: string;
	transmission: string;
	cars?: CarType[];
};

export type FiltersType = {
	brands: BrandType[];
	drives: DriveType[];
	engines: EngineFilter[];
	fuels: FuelType[];
	bodyTypes: BodyType[];
	transmissions: TransmissionType[];
	years: number[];
	colors: ColorType[];
	price: number[];
	maxPrice: number;
	minPrice: number;
	maxYear: string;
	minYear: string;
	maxRace: number;
	minRace: number;
};

export type FuelType = {
	id: string;
	createdAt: string;
	updatedAt: string;
	fuelType: string;
	engines?: string[];
};

export interface FilterType {
	field: FilterFieldEnum;
	type: FieldTypeEnum;
	from: number | null;
	to: number | null;
	disabled: boolean;
	values: string[];
	labels: LabelsType[];
}

export type EngineFilter = {
	id: string;
	createdAt: string;
	updatedAt: string;
	fuelType: any;
	engines?: EngineType[];
};

export type DefaultFilterType = {
	[key: string]: FilterType;
};

export type CarIconsType = {
	[key in BodyTypeEnum]: ReactNode;
};

export type LabelsType = {
	id?: string;
	label: string | number[];
	field: FilterFieldEnum;
};

export type CurrencyType = {
	currentCurrency: CurrencyEnum;
};

export type paginationData = {
	cars: CarType[];
	totalAmount: number;
};

export type CurrencyIconsType = {
	[key in CurrencyEnum]: ReactNode;
};

export type CarIconType = {
	icon: ReactNode;
};

export type CatalogType = {
	name: string;
	element: ReactNode;
	panel: string;
};

export type OrderingOptionsType = {
	name: string;
	value: Ordering;
};
