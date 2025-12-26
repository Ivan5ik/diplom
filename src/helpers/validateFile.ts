import { VALID_IMAGE_EXTENSIONS } from '@/constants';

export const validateFile = (files: FileList): boolean => {
	const fileExtension = files[0].type.split('/')[1];
	return files.length > 0 && VALID_IMAGE_EXTENSIONS.includes(fileExtension);
};
