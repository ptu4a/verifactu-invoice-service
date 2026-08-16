import db from '../config/database';
import { logger } from '../utils/logger';

export class InvoiceRepository {
  async findById(id: string): Promise<any> {
    const { rows } = await db.query('SELECT * FROM invoices WHERE id = $1', [id]);
    return rows[0];
  }

  /**
   * Updates the status and receipt reference for an invoice in the database.
   * Uses a parameterized query to prevent SQL injection.
   */
  async updateStatus(id: string, status: string, receiptId: string): Promise<void> {
    const query = `
      UPDATE invoices 
      SET status = $1, 
          receipt_id = $2, 
          updated_at = CURRENT_TIMESTAMP 
      WHERE id = $3
    `;
    
    try {
      await db.query(query, [status, receiptId, id]);
      logger.info(`Successfully updated invoice ${id} to status: ${status}`);
    } catch (error: any) {
      logger.error(`Database update failed for invoice ${id}: ${error.message}`);
      throw new Error(`Failed to update invoice status: ${error.message}`);
    }
  }
}