declare module "midtrans-client" {
  /**
   * Midtrans Client - Node JS
   * TypeScript Type Definitions
   * Official Midtrans Payment API Client for Node JS
   */

  /**
   * API Configuration Options
   */
  interface ApiConfigOptions {
    isProduction?: boolean;
    serverKey: string;
    clientKey?: string;
  }

  /**
   * ApiConfig class for managing Midtrans API configuration
   */
  class ApiConfig {
    isProduction: boolean;
    serverKey: string;
    clientKey: string;

    constructor(options?: ApiConfigOptions);

    /**
     * Get current API configuration
     */
    get(): Required<ApiConfigOptions>;

    /**
     * Set API configuration
     */
    set(options: Partial<ApiConfigOptions>): void;

    /**
     * Get Core API base URL based on environment
     */
    getCoreApiBaseUrl(): string;

    /**
     * Get Snap API base URL based on environment
     */
    getSnapApiBaseUrl(): string;

    /**
     * Get Iris API base URL based on environment
     */
    getIrisApiBaseUrl(): string;
  }

  /**
   * Transaction Details for Snap and Core API
   */
  interface TransactionDetails {
    order_id: string;
    gross_amount: number;
  }

  /**
   * Credit Card details
   */
  interface CreditCardDetails {
    token_id?: string;
    secure?: boolean;
    authentication?: boolean;
  }

  /**
   * Customer Details for transactions
   */
  interface CustomerDetails {
    first_name?: string;
    last_name?: string;
    email?: string;
    phone?: string;
    [key: string]: any;
  }

  /**
   * Snap Transaction Parameter
   */
  export type SnapTransactionParameter =
    import("./snap-parameter").SnapTransactionParameters;
  // interface SnapTransactionParameter {
  //   transaction_details: TransactionDetails;
  //   credit_card?: CreditCardDetails;
  //   customer_details?: CustomerDetails;
  //   [key: string]: any;
  // }

  /**
   * Core API Charge Parameter
   */
  interface CoreApiChargeParameter {
    payment_type: string;
    transaction_details: TransactionDetails;
    credit_card?: CreditCardDetails;
    customer_details?: CustomerDetails;
    [key: string]: any;
  }

  /**
   * API Response from Midtrans
   */
  export interface MidtransApiResponse {
    token?: string;
    redirect_url?: string;
    transaction_id?: string;
    order_id?: string;
    status_code?: string;
    transaction_status?: string;
    fraud_status?: string;
    [key: string]: any;
  }

  /**
   * Transaction Status Response
   */
  export interface TransactionStatusResponse {
    transaction_id: string;
    order_id: string;
    gross_amount: number;
    payment_type: string;
    currency?: string;
    status_code: string;
    transaction_status: string;
    fraud_status?: string;
    masked_card?: string;
    bank?: string;
    card_type?: string;
    approval_code?: string;
    channel_response_code?: string;
    channel_response_message?: string;
    eci?: string;
    [key: string]: any;
  }

  /**
   * Notification Object from Midtrans webhook
   */
  interface NotificationObject {
    transaction_time: string;
    transaction_status: string;
    transaction_id: string;
    status_message: string;
    status_code: string;
    signature_key: string;
    payment_type: string;
    order_id: string;
    fraud_status?: string;
    masked_card?: string;
    gross_amount: string;
    [key: string]: any;
  }

  /**
   * Subscription Schedule
   */
  interface SubscriptionSchedule {
    interval: number;
    interval_unit: "day" | "week" | "month" | "year";
    max_interval?: number;
    start_time: string;
  }

  /**
   * Create Subscription Parameter
   */
  interface CreateSubscriptionParameter {
    name: string;
    amount: string | number;
    currency: string;
    payment_type: string;
    token: string;
    schedule: SubscriptionSchedule;
    metadata?: Record<string, any>;
    customer_details?: CustomerDetails;
    [key: string]: any;
  }

  /**
   * Update Subscription Parameter
   */
  interface UpdateSubscriptionParameter {
    name?: string;
    amount?: string | number;
    currency?: string;
    token?: string;
    schedule?: Partial<SubscriptionSchedule>;
    [key: string]: any;
  }

  /**
   * Beneficiary Data
   */
  interface BeneficiaryData {
    alias_name: string;
    [key: string]: any;
  }

  /**
   * Payout Data
   */
  interface PayoutData {
    reference_no?: string;
    [key: string]: any;
  }

  /**
   * Tokenization Parameter for Gopay
   */
  interface TokenizationParameter {
    payment_type: string;
    gopay_partner?: {
      phone_number: string;
      country_code: string;
      redirect_url: string;
    };
    [key: string]: any;
  }

  /**
   * Transaction class - shared by Snap and CoreApi
   */
  class Transaction {
    constructor(parentObj?: Snap | CoreApi | Iris);

    /**
     * Get transaction status
     */
    status(transactionId: string): Promise<TransactionStatusResponse>;

    /**
     * Get transaction status B2B
     */
    statusb2b(transactionId: string): Promise<TransactionStatusResponse>;

    /**
     * Approve transaction
     */
    approve(transactionId: string): Promise<MidtransApiResponse>;

    /**
     * Deny transaction
     */
    deny(transactionId: string): Promise<MidtransApiResponse>;

    /**
     * Cancel transaction
     */
    cancel(transactionId: string): Promise<MidtransApiResponse>;

    /**
     * Expire transaction
     */
    expire(transactionId: string): Promise<MidtransApiResponse>;

    /**
     * Refund transaction
     */
    refund(
      transactionId: string,
      parameter?: Record<string, any>,
    ): Promise<MidtransApiResponse>;

    /**
     * Direct refund transaction
     */
    refundDirect(
      transactionId: string,
      parameter?: Record<string, any>,
    ): Promise<MidtransApiResponse>;

    /**
     * Process notification from Midtrans webhook
     */
    notification(
      notificationObj: NotificationObject | string,
    ): Promise<TransactionStatusResponse>;
  }

  /**
   * HttpClient class - internal HTTP client for API requests
   */
  class HttpClient {
    constructor(parentObj?: Snap | CoreApi | Iris);
    request(
      method: string,
      serverKey: string,
      apiUrl: string,
      parameter?: Record<string, any> | null,
      extraParameter?: Record<string, any>,
    ): Promise<MidtransApiResponse>;
  }

  /**
   * Core API class - for Core API payment integration
   */
  class CoreApi {
    apiConfig: ApiConfig;
    httpClient: HttpClient;
    transaction: Transaction;

    constructor(options?: ApiConfigOptions);

    /**
     * Charge a transaction
     * @param parameter Charge parameter
     * @returns Promise containing charge response
     */
    charge(parameter?: CoreApiChargeParameter): Promise<MidtransApiResponse>;

    /**
     * Capture a pre-authorized transaction
     * @param parameter Capture parameter
     * @returns Promise containing capture response
     */
    capture(parameter?: Record<string, any>): Promise<MidtransApiResponse>;

    /**
     * Register a credit card
     * @param parameter Register parameter
     * @returns Promise containing register response
     */
    cardRegister(parameter?: Record<string, any>): Promise<MidtransApiResponse>;

    /**
     * Get credit card token
     * @param parameter Token parameter
     * @returns Promise containing token response
     */
    cardToken(parameter?: Record<string, any>): Promise<MidtransApiResponse>;

    /**
     * Inquiry point balance
     * @param tokenId Credit card token ID
     * @returns Promise containing point balance
     */
    cardPointInquiry(tokenId: string): Promise<MidtransApiResponse>;

    /**
     * Link payment account for tokenization
     * @param parameter Tokenization parameter
     * @returns Promise containing linked account response
     */
    linkPaymentAccount(
      parameter?: TokenizationParameter,
    ): Promise<MidtransApiResponse>;

    /**
     * Get payment account details
     * @param accountId Account ID
     * @returns Promise containing account details
     */
    getPaymentAccount(accountId: string): Promise<MidtransApiResponse>;

    /**
     * Unlink payment account
     * @param accountId Account ID
     * @returns Promise containing unlink response
     */
    unlinkPaymentAccount(accountId: string): Promise<MidtransApiResponse>;

    /**
     * Create a subscription
     * @param parameter Subscription parameter
     * @returns Promise containing subscription response
     */
    createSubscription(
      parameter?: CreateSubscriptionParameter,
    ): Promise<MidtransApiResponse>;

    /**
     * Get subscription details
     * @param subscriptionId Subscription ID
     * @returns Promise containing subscription details
     */
    getSubscription(subscriptionId: string): Promise<MidtransApiResponse>;

    /**
     * Disable a subscription
     * @param subscriptionId Subscription ID
     * @returns Promise containing response
     */
    disableSubscription(subscriptionId: string): Promise<MidtransApiResponse>;

    /**
     * Enable a subscription
     * @param subscriptionId Subscription ID
     * @returns Promise containing response
     */
    enableSubscription(subscriptionId: string): Promise<MidtransApiResponse>;

    /**
     * Update a subscription
     * @param subscriptionId Subscription ID
     * @param parameter Update parameter
     * @returns Promise containing update response
     */
    updateSubscription(
      subscriptionId: string,
      parameter?: UpdateSubscriptionParameter,
    ): Promise<MidtransApiResponse>;
  }

  /**
   * Iris class - for Iris API (payout and account management)
   */
  class Iris {
    apiConfig: ApiConfig;
    httpClient: HttpClient;
    transaction: Transaction;

    constructor(options?: ApiConfigOptions);

    /**
     * Ping Iris API
     * @returns Promise containing ping response
     */
    ping(): Promise<MidtransApiResponse>;

    /**
     * Create beneficiary
     * @param parameter Beneficiary data
     * @returns Promise containing created beneficiary
     */
    createBeneficiaries(
      parameter?: BeneficiaryData,
    ): Promise<MidtransApiResponse>;

    /**
     * Update beneficiary
     * @param aliasName Alias name of beneficiary
     * @param parameter Updated beneficiary data
     * @returns Promise containing updated beneficiary
     */
    updateBeneficiaries(
      aliasName: string,
      parameter?: BeneficiaryData,
    ): Promise<MidtransApiResponse>;

    /**
     * Get list of beneficiaries
     * @returns Promise containing beneficiary list
     */
    getBeneficiaries(): Promise<MidtransApiResponse>;

    /**
     * Create payout
     * @param parameter Payout data
     * @returns Promise containing created payout
     */
    createPayouts(parameter?: PayoutData): Promise<MidtransApiResponse>;

    /**
     * Approve payout
     * @param parameter Payout approval data
     * @returns Promise containing approval response
     */
    approvePayouts(parameter?: PayoutData): Promise<MidtransApiResponse>;

    /**
     * Reject payout
     * @param parameter Payout rejection data
     * @returns Promise containing rejection response
     */
    rejectPayouts(parameter?: PayoutData): Promise<MidtransApiResponse>;

    /**
     * Get payout details
     * @param referenceNo Payout reference number
     * @returns Promise containing payout details
     */
    getPayoutDetails(referenceNo: string): Promise<MidtransApiResponse>;

    /**
     * Get transaction history
     * @param parameter Query parameter for history
     * @returns Promise containing transaction history
     */
    getTransactionHistory(
      parameter?: Record<string, any>,
    ): Promise<MidtransApiResponse>;

    /**
     * Get top up channels
     * @returns Promise containing channels list
     */
    getTopupChannels(): Promise<MidtransApiResponse>;

    /**
     * Get Iris balance
     * @returns Promise containing balance
     */
    getBalance(): Promise<MidtransApiResponse>;

    /**
     * Get facilitator bank accounts
     * @returns Promise containing bank accounts
     */
    getFacilitatorBankAccounts(): Promise<MidtransApiResponse>;

    /**
     * Get facilitator bank account balance
     * @param bankAccountId Bank account ID
     * @returns Promise containing balance
     */
    getFacilitatorBalance(bankAccountId: string): Promise<MidtransApiResponse>;

    /**
     * Get list of supported beneficiary banks
     * @returns Promise containing bank list
     */
    getBeneficiaryBanks(): Promise<MidtransApiResponse>;

    /**
     * Validate bank account
     * @param parameter Validation parameter
     * @returns Promise containing validation response
     */
    validateBankAccount(
      parameter?: Record<string, any>,
    ): Promise<MidtransApiResponse>;
  }

  /**
   * Custom Midtrans Error
   */
  class MidtransError extends Error {
    name: string;
    httpStatusCode: number | null;
    ApiResponse: Record<string, any> | null;
    rawHttpClientData: any;

    constructor(
      message: string,
      httpStatusCode?: number | null,
      ApiResponse?: Record<string, any> | null,
      rawHttpClientData?: any,
    );
  }

  /**
   * Snap class - for Snap API payment integration
   */
  class Snap {
    apiConfig: ApiConfig;
    httpClient: HttpClient;
    transaction: Transaction;

    constructor(options?: ApiConfigOptions);

    /**
     * Create a transaction with Snap API
     * @param parameter Transaction parameter
     * @returns Promise containing transaction response
     */
    createTransaction(
      parameter?: SnapTransactionParameter,
    ): Promise<MidtransApiResponse>;

    /**
     * Create transaction token only (without redirect_url)
     * @param parameter Transaction parameter
     * @returns Promise containing transaction token
     */
    createTransactionToken(
      parameter?: SnapTransactionParameter,
    ): Promise<string>;

    /**
     * Create transaction redirect URL only
     * @param parameter Transaction parameter
     * @returns Promise containing redirect URL
     */
    createTransactionRedirectUrl(
      parameter?: SnapTransactionParameter,
    ): Promise<string>;
  }

  /**
   * SnapBiConfig class - for Snap BI Configuration
   */
  class SnapBiConfig {
    constructor(options?: ApiConfigOptions);
    set(options: Partial<ApiConfigOptions>): void;
    get(): Required<ApiConfigOptions>;
  }

  /**
   * SnapBi class - for Snap BI payment integration
   */
  class SnapBi {
    constructor(options?: ApiConfigOptions);
    // SnapBi specific methods would go here
  }

  // const MidtransClient: {
  //   CoreApi: typeof CoreApi;
  //   Iris: typeof Iris;
  //   MidtransError: typeof MidtransError;
  //   Snap: typeof Snap;
  //   SnapBi: typeof SnapBi;
  //   SnapBiConfig: typeof SnapBiConfig;
  // };

  // export = MidtransClient;

  export { CoreApi, Iris, MidtransError, Snap, SnapBi, SnapBiConfig };
}
