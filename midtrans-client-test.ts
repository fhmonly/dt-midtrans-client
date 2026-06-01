import MidtransClient, { Snap } from "midtrans-client";

const snap: MidtransClient.Snap = new MidtransClient.Snap({
  isProduction: false,
  serverKey: "YOUR_SERVER_KEY",
  clientKey: "YOUR_CLIENT_KEY",
});

const newSnap = new Snap({
  serverKey: "YOUR_SERVER_KEY",
});

newSnap
  .createTransaction({
    transaction_details: {
      order_id: "ORDER-ID-" + new Date().getTime(),
      gross_amount: 200000,
    },
  })
  .then((r) => {
    const { fraud_status, order_id } = r;
  });

const parameters: MidtransClient.SnapTransactionParameter = {
  transaction_details: {
    order_id: "ORDER-ID-" + new Date().getTime(),
    gross_amount: 200000,
  },
};

snap.createTransaction(parameters).then((transaction) => {
  const { token, redirect_url } = transaction;
});

const core = new MidtransClient.CoreApi({
  isProduction: false,
  serverKey: "YOUR_SERVER_KEY",
  clientKey: "YOUR_CLIENT_KEY",
});

core
  .charge({
    payment_type: "",
    transaction_details: {
      gross_amount: 200,
      order_id: "1-2-3-4",
    },
  })
  .then((chargeResponse: any) => {
    const response = chargeResponse;
  });

const coreAPI = new MidtransClient.CoreApi({
  isProduction: false,
  serverKey: "YOUR_SERVER_KEY",
  clientKey: "YOUR_CLIENT_KEY",
});

coreAPI.transaction.status("TRANSACTION-ID").then((statusResponse: any) => {});

snap.createTransaction({
  transaction_details: {
    order_id: "ORDER-ID-" + new Date().getTime(),
    gross_amount: 200000,
  },
});
