/**
 * Payment Service - Sample service for Brain CI testing
 */

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  createdAt: Date;
}

export interface PaymentResult {
  success: boolean;
  paymentId?: string;
  error?: string;
}

export class PaymentService {
  private payments: Map<string, Payment> = new Map();

  /**
   * Process a payment with proper error handling
   */
  async processPayment(userId: string, amount: number, currency: string): Promise<PaymentResult> {
    // Validate inputs
    if (!userId) {
      return { success: false, error: 'User ID is required' };
    }

    if (amount <= 0) {
      return { success: false, error: 'Amount must be positive' };
    }

    if (!currency || currency.length !== 3) {
      return { success: false, error: 'Valid 3-letter currency code required' };
    }

    try {
      const payment: Payment = {
        id: crypto.randomUUID(),
        userId,
        amount,
        currency: currency.toUpperCase(),
        status: 'pending',
        createdAt: new Date(),
      };

      // Simulate payment processing
      await this.simulatePaymentGateway(payment);
      
      payment.status = 'completed';
      this.payments.set(payment.id, payment);

      return { success: true, paymentId: payment.id };
    } catch (error) {
      // Proper error handling - don't swallow errors
      const message = error instanceof Error ? error.message : 'Unknown error';
      return { success: false, error: message };
    }
  }

  /**
   * Get payment by ID with null safety
   */
  getPayment(id: string): Payment | null {
    return this.payments.get(id) ?? null;
  }

  /**
   * Refund a payment
   */
  async refundPayment(paymentId: string): Promise<PaymentResult> {
    const payment = this.payments.get(paymentId);
    
    if (!payment) {
      return { success: false, error: 'Payment not found' };
    }

    if (payment.status !== 'completed') {
      return { success: false, error: 'Can only refund completed payments' };
    }

    payment.status = 'refunded';
    this.payments.set(paymentId, payment);

    return { success: true, paymentId };
  }

  /**
   * Get user's payment history
   */
  getUserPayments(userId: string): Payment[] {
    return Array.from(this.payments.values())
      .filter(p => p.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  private async simulatePaymentGateway(payment: Payment): Promise<void> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Simulate occasional failures for testing
    if (Math.random() < 0.01) {
      throw new Error('Payment gateway timeout');
    }
  }
}
