import type { Request, Response } from 'express';
import { paymentsData } from '../data/paymentsDataTable.ts';

const allowedId = '1';

export const createPayments = async (req: Request, res: Response) => {
	const { userId } = req.query;
	const payload = req.body;
	const payments = paymentsData;
	if (userId !== allowedId) return res.status(403).json({ message: "You can't access this resource" });
	if (!payload) {
		console.log(req.body);
		return res.status(404).json({ message: 'Invalid payload' });
	}
	const { amount, description, date } = payload;

	// validation can be done using zod
	if (!amount || amount < 0 || !description || !date) return res.status(401).json({ message: 'Invalid payload' });

	payments.push({ id: payments.length + 1, amount, description, date });

	return res.status(201).json({
		message: 'Payment added successfully',
		payments
	});
};
