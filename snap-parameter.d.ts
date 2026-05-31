export interface MandatoryTransactionDetails {
  order_id: string;
  gross_amount: number;
}

export interface OptionalTransactionDetails extends DeepPartial<{
  item_details: Itemdetail[];
  customer_details: Customerdetails;
  enabled_payments: string[];
  credit_card: Creditcard;
  bca_va: Bcava;
  bni_va: Bniva;
  bri_va: Bniva;
  cimb_va: Bniva;
  permata_va: Permatava;
  shopeepay: Shopeepay;
  gopay: Gopay;
  callbacks: Callbacks;
  uob_ezpay: Shopeepay;
  expiry: Expiry;
  page_expiry: PageExpiry;
  recurring: Recurring;
  custom_field1: string;
  custom_field2: string;
  custom_field3: string;
}> {}

export interface SnapTransactionParameters extends OptionalTransactionDetails {
  transaction_details: MandatoryTransactionDetails;
}

interface Recurring {
  required: boolean;
  start_time: string;
  interval_unit: string;
}

interface PageExpiry {
  duration: number;
  unit: string;
}

interface Expiry {
  start_time: string;
  unit: string;
  duration: number;
}

interface Callbacks {
  finish: string;
}

interface Gopay {
  enable_callback: boolean;
  callback_url: string;
}

interface Shopeepay {
  callback_url: string;
}

interface Permatava {
  va_number: string;
  recipient_name: string;
}

interface Bniva {
  va_number: string;
}

interface Bcava {
  va_number: string;
  sub_company_code: string;
  free_text: Freetext;
}

interface Freetext {
  inquiry: Inquiry[];
  payment: Inquiry[];
}

interface Inquiry {
  en: string;
  id: string;
}

interface Creditcard {
  secure: boolean;
  channel: string;
  bank: string;
  installment: Installment;
  whitelist_bins: string[];
  dynamic_descriptor: Dynamicdescriptor;
}

interface Dynamicdescriptor {
  merchant_name: string;
  city_name: string;
  country_code: string;
}

interface Installment {
  required: boolean;
  terms: Terms;
}

interface Terms {
  bni: number[];
  mandiri: number[];
  cimb: number[];
  bca: number[];
  offline: number[];
}

interface Customerdetails {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  billing_address: Billingaddress;
  shipping_address: Billingaddress;
}

interface Billingaddress {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postal_code: string;
  country_code: string;
}

interface Itemdetail {
  id: string;
  price: number;
  quantity: number;
  name: string;
  brand: string;
  category: string;
  merchant_name: string;
  url: string;
}

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
