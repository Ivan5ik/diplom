import React from 'react';

import { Navigate } from 'react-router-dom';

import { useAppSelector } from '@/hooks';
import { authService } from '@/services/AuthService';
import { Roles } from '@/type';

const PrivateRoute = ({ children }: any) => {
	const user = useAppSelector((state) => state.user.obj);

	if (!user || !authService.isLogin()) {
		return <Navigate to="/authorization" />;
	}

	switch (children.type.name) {
		case 'AdminPanel':
			if (user.role === Roles.admin) {
				return children;
			}
			return <Navigate to="/catalog" />;
		case 'Profile':
			return children;
		default:
			return <Navigate to="/authorization" />;
	}
};

export default PrivateRoute;
