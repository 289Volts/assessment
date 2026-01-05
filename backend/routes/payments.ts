import { Router } from 'express';
import { createPayments } from '../controllers/createPayments.ts';
import { deletePayments } from '../controllers/deletePayments.ts';
import { getPayments } from '../controllers/getPayments.ts';
import { updatePayments } from '../controllers/updatePayments.ts';

const paymentsRouter = Router();

paymentsRouter.patch('/payments/:id', updatePayments);
paymentsRouter.get('/payments', getPayments);
paymentsRouter.post('/payments', createPayments);
paymentsRouter.delete('/payments/:id', deletePayments);

export default paymentsRouter;
