import React, { useState, useEffect, useCallback, ChangeEvent } from 'react';

import { Search } from '@mui/icons-material';
import {
	CircularProgress,
	TablePagination,
	TableContainer,
	AlertColor,
	InputBase,
	TableBody,
	TableCell,
	TableHead,
	TableRow,
	Backdrop,
	Tooltip,
	Paper,
	Table,
} from '@mui/material';

import AlertNotification from '@/components/alert';
import { DEFAULT_NOTIFICATION_STATE, FEEDBACK_TABLE } from '@/constants';
import Palette from '@/palette';
import { feedbackService } from '@/services/FeedbackService';
import { Feedback, Feedbacks } from '@/type';

import {
	IconChangesStatus,
	SearchComponent,
	IconDelete,
	ActionCell,
	CommentTh,
	Comment,
	Th,
} from './style';

const FeedbacksTable = () => {
	const [openNotification, setOpenNotification] = useState(false);
	const [notification, setNotification] = useState(DEFAULT_NOTIFICATION_STATE);
	const [isLoading, setIsLoading] = useState(true);
	const [feedbackData, setFeedbackData] = useState({
		feedbacks: [
			{
				comment: '',
				createdAt: '',
				id: '',
				isCall: false,
				name: '',
				phone: '',
				updatedAt: '',
			},
		],
	});
	const [requestData, setRequestData] = useState({
		searchTerm: '',
		page: 0,
		rowsPerPage: 10,
	});
	const columns = FEEDBACK_TABLE.map((column) => ({
		id: column.id,
		label: column.label,
		minWidth: column.minWidth,
	}));

	const serverRequest = useCallback(() => {
		feedbackService
			.getAllFeedback(requestData)
			.then(function (value: Feedbacks) {
				setFeedbackData(value);
				setIsLoading(false);
			});
	}, [requestData]);

	useEffect(() => {
		serverRequest();
	}, [serverRequest]);

	const handleChangePage = (event: unknown, newPage: number) => {
		setRequestData((prev) => ({
			...prev,
			page: newPage,
		}));
	};

	const handleChangeRowsPerPage = (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		setRequestData((prev) => ({
			...prev,
			page: 0,
			rowsPerPage: +event.target.value,
		}));
	};

	const changeFormatdate = (string: string) => {
		const date = new Date(string);
		const dateString = date.toLocaleDateString();
		return dateString;
	};

	const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
		setRequestData((prev) => ({
			...prev,
			searchTerm: event.target.value,
		}));
	};

	const changeStatus = async (id: string, isCall: boolean) => {
		await feedbackService.changeStatusFeedback(id, !isCall);
		serverRequest();
		setNotification((prev) => ({
			...prev,
			severity: 'success',
			text: 'Status changed successfully',
		}));
		setOpenNotification(true);
	};

	const deleteFeedback = async (id: string) => {
		await feedbackService.deleteFeedback(id);
		serverRequest();
		setNotification((prev) => ({
			...prev,
			severity: 'success',
			text: 'Feedback deleted successfully',
		}));
		setOpenNotification(true);
	};

	return (
		<>
			<AlertNotification
				alert={notification.text}
				openAlert={openNotification}
				setOpenAlert={setOpenNotification}
				severity={notification.severity as AlertColor}
			/>
			<SearchComponent>
				<Search />
				<InputBase
					onChange={handleSearch}
					placeholder="Пошук"
					sx={{ ml: 1, flex: 1 }}
					value={requestData.searchTerm}
				/>
			</SearchComponent>
			{isLoading ? (
				<Backdrop
					open={true}
					sx={{
						color: Palette.orange,
						zIndex: (theme) => theme.zIndex.drawer + 1,
					}}
				>
					<CircularProgress color="inherit" />
				</Backdrop>
			) : (
				<Paper sx={{ width: '100%', overflow: 'hidden' }}>
					<TableContainer sx={{ maxHeight: 500 }}>
						<Table aria-label="sticky table" stickyHeader>
							<TableHead>
								<TableRow>
									{columns.map((column) => (
										<TableCell
											key={column.id}
											style={{
												textAlign: 'left',
												minWidth: column.minWidth,
											}}
										>
											{column.label}
										</TableCell>
									))}
								</TableRow>
							</TableHead>
							<TableBody>
								{feedbackData.feedbacks
									.slice(
										requestData.page * requestData.rowsPerPage,
										requestData.page * requestData.rowsPerPage +
											requestData.rowsPerPage
									)
									.map((feedback: Feedback) => {
										return (
											<TableRow
												hover
												key={feedback.id}
												role="checkbox"
												tabIndex={-1}
											>
												<Th>{feedback.name}</Th>
												<Th>{feedback.phone}</Th>
												<CommentTh>
													<Comment>
														{feedback.comment ? feedback.comment : 'немає коментаря'}
													</Comment>
												</CommentTh>
												<Th>{changeFormatdate(feedback.createdAt)}</Th>
												<Th>{feedback.isCall ? 'виконано' : 'очікується'}</Th>
												<ActionCell>
													<Tooltip title="Змінити статус">
														<IconChangesStatus
															onClick={() =>
																changeStatus(feedback.id, feedback.isCall)
															}
														/>
													</Tooltip>
													{feedback.isCall && (
														<Tooltip title="Видалити">
															<IconDelete
																onClick={() => deleteFeedback(feedback.id)}
															/>
														</Tooltip>
													)}
												</ActionCell>
											</TableRow>
										);
									})}
							</TableBody>
						</Table>
					</TableContainer>
					<TablePagination
						component="div"
						count={feedbackData.feedbacks.length}
						onPageChange={handleChangePage}
						onRowsPerPageChange={handleChangeRowsPerPage}
						page={requestData.page}
						rowsPerPage={requestData.rowsPerPage}
						rowsPerPageOptions={[10, 25, 100]}
					/>
				</Paper>
			)}
		</>
	);
};

export default FeedbacksTable;
