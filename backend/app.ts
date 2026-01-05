import express from 'express';
import paymentsRouter from './routes/payments.ts';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
	res.send('works');
});
app.use('/api/v1', paymentsRouter);

app.listen(8080, () => {
	console.log('Connected');
});
