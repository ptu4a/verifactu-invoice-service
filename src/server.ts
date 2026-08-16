import dotenv from 'dotenv';
dotenv.config();
import express, { Application } from 'express';
import { generateInvoiceHandler } from './controllers/invoice.controller';
import { errorHandler } from './middleware/errorHandler';
import { logger } from './utils/logger';

const app: Application = express();
app.use(express.json());

// Routes
app.post('/api/v1/invoices/generate', generateInvoiceHandler);

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  logger.info(`Verifactu-compliant Invoice Service is running on port ${PORT}`);
});

export default app;