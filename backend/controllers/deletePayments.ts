import type { Request, Response } from 'express';
import { paymentsData } from '../data/paymentsDataTable.ts';
const allowedId = '1';
export const deletePayments = async (req: Request, res: Response) => {
	const { userId } = req.query;
	const { paymentId } = req.params;
	console.log(paymentId);
	const payments = paymentsData;

	if (userId !== allowedId) return res.status(403).json({ message: "You can't access this resource" });

	payments.filter((item) => item.id !== Number(paymentId));

	return res.status(201).json({ message: 'delete successful', payments });
};
