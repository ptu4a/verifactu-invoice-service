import { Request, Response, NextFunction } from 'express';
import { InvoiceService } from '../services/invoice.service';

const invoiceService = new InvoiceService();

export const generateInvoiceHandler = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { invoiceId } = req.body;
    if (!invoiceId) {
      res.status(400).json({ error: 'Missing invoiceId parameter' });
      return;
    }

    await invoiceService.processInvoiceGeneration(invoiceId);
    res.status(200).json({ status: 'success', invoiceId });
  } catch (error) {
    next(error); // Forwarding error to the central middleware
  }
};