import axios from 'axios';

const TAX_SERVICE_URL = process.env.TAX_SERVICE_URL || 'https://api.tax-authority.example.com';

export class ExternalTaxClient {
  async submitInvoice(invoiceData: any): Promise<any> {
    try {
      const response = await axios.post(TAX_SERVICE_URL, invoiceData);
      return response.data;
    } catch (error: any) {
      throw new Error(`Tax Authority API communication error: ${error.message}`);
    }
  }
}