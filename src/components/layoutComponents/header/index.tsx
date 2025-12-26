import React, { FC, useState } from 'react';

import { Container, Toolbar } from '@mui/material';
import { Link } from 'react-router-dom';

import Pages from '@/constants/pages';
import { useAppSelector } from '@/hooks';
import { authService } from '@/services/AuthService';
import { HeaderItem, Roles } from '@/type';

import BurgerMenu from '../../burgerMenu';
import Logo from '../../logo';

import UserMenu from './UserMenu';
import {
	StyledAppBar,
	StyledAuthorizationBox,
	StyledBox,
	StyledButton,
	StyledButtonTypography,
	StyledLoginButton,
	StyledSingInButton,
} from './style';

const Header: FC = () => {
	const user = useAppSelector((state) => state.user.obj);
	const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);

	const PAGES: HeaderItem[] = [
		{
			path: Pages.CATALOG,
			name: 'КАТАЛОГ',
			isShow: true,
		},
		{
			path: Pages.ADMIN_PANEL,
			name: 'ПАНЕЛЬ АДМІНІСТРАТОРА',
			isShow: !!(user && authService.isLogin() && user.role === Roles.admin),
		},
	];

	const handleCloseNavMenu = () => {
		setAnchorElNav(null);
	};

	return (
		<StyledAppBar position="sticky">
			<Container maxWidth="xl">
				<Toolbar disableGutters>
					<Logo flexGrowValue={0} md="flex" xs="none" />
					<BurgerMenu
						PAGES={PAGES}
						anchorElNav={anchorElNav}
						handleCloseNavMenu={handleCloseNavMenu}
						setAnchorElNav={setAnchorElNav}
					/>
					<Logo flexGrowValue={1} md="none" xs="flex" />
					<StyledBox>
						{PAGES.filter((page) => page.isShow).map((page, index) => (
							<Link key={index} to={page.path}>
								<StyledButton>{page.name}</StyledButton>
							</Link>
						))}
					</StyledBox>

					{user && authService.isLogin() ? (
						<UserMenu />
					) : (
						<StyledAuthorizationBox>
							<Link to={Pages.AUTORIZATION}>
								<StyledLoginButton>
									<StyledButtonTypography>Увійти</StyledButtonTypography>
								</StyledLoginButton>
							</Link>
							<Link to={Pages.REGISTRATION}>
								<StyledSingInButton>
									<StyledButtonTypography>Реєстрація</StyledButtonTypography>
								</StyledSingInButton>
							</Link>
						</StyledAuthorizationBox>
					)}
				</Toolbar>
			</Container>
		</StyledAppBar>
	);
};

export default Header;
