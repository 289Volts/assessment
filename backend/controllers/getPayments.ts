import type { Request, Response } from 'express';
import { paymentsData } from '../data/paymentsDataTable.ts';

export const getPayments = async (req: Request, res: Response) => {
	// mocking the case where the user id would need to be passed either in form of a token or through the middleware.
	// this case i'm passing it as a query to mock the behavior
	const allowedUser = '1';
	const { userId } = req.query;

	if (userId !== allowedUser)
		return res.status(403).json({
			message: "You're not allowed to view this"
		});

	const payments = paymentsData;

	return res.status(200).json({ message: 'Success', data: payments });
};
