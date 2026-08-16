import { InvoiceRepository } from '../repositories/invoice.repository';
import { ExternalTaxClient } from './externalTaxClient';
import { logger } from '../utils/logger';

export class InvoiceService {
  private invoiceRepo = new InvoiceRepository();
  private taxClient = new ExternalTaxClient();

  async processInvoiceGeneration(invoiceId: string): Promise<void> {
    logger.info(`Starting generation pipeline for invoice ID: ${invoiceId}`);

    // 1. Fetching data from the database
    const invoice = await this.invoiceRepo.findById(invoiceId);
    if (!invoice) {
      throw new Error(`Invoice ${invoiceId} not found in database`);
    }

    // 2. Synchronous/heavy call to the external tax authority (potential bottleneck)
    const taxResponse = await this.taxClient.submitInvoice(invoice);

    // 3. Saving the response status
    await this.invoiceRepo.updateStatus(invoiceId, 'SUBMITTED', taxResponse.receiptId);
    logger.info(`Invoice ${invoiceId} successfully processed and synced.`);
  }
}