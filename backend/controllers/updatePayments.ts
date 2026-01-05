import type { Request, Response } from 'express';
import { paymentsData } from '../data/paymentsDataTable.ts';

const allowedId = '1';
export const updatePayments = async (req: Request, res: Response) => {
	const { userId } = req.query;
	const { paymentId } = req.params;
	console.log(paymentId);
	const payload = req.body;
	const payments = paymentsData;

	if (userId !== allowedId) return res.status(403).json({ message: "You can't access this resource" });

	if (!payload) {
		console.log(req.body);
		return res.status(404).json({ message: 'Invalid payload' });
	}

	const { amount, description } = payload;

	if (!amount || amount < 0 || !description) return res.status(401).json({ message: 'Invalid payload' });

	payments.map((item) => {
		item.id === Number(paymentId)
			? {
					...item,
					amount,
					description
			  }
			: item;
	});

	return res.status(201).json({ message: 'update successful', payments });
};
