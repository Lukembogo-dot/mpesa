import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";

dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(cors());

const PORT = process.env.PORT || 5000;

const {
  CONSUMER_KEY,
  CONSUMER_SECRET,
  SHORTCODE,
  PASSKEY,
  CALLBACK_URL
} = process.env;

// 🔐 Generate Access Token
const getAccessToken = async () => {
  const auth = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString("base64");

  try {
    const res = await axios.get(
      "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
      {
        headers: {
          Authorization: `Basic ${auth}`
        }
      }
    );

    return res.data.access_token;
  } catch (error) {
    console.error("❌ Token Error:", error.response?.data || error.message);
    throw error;
  }
};

// 📲 STK Push Function
const stkPush = async (phone, amount) => {
  const token = await getAccessToken();

  const timestamp = new Date()
    .toISOString()
    .replace(/[-:TZ.]/g, "")
    .slice(0, 14);

  const password = Buffer.from(
    `${SHORTCODE}${PASSKEY}${timestamp}`
  ).toString("base64");

  try {
    const res = await axios.post(
      "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
      {
        BusinessShortCode: SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: amount,
        PartyA: phone,
        PartyB: SHORTCODE,
        PhoneNumber: phone,
        CallBackURL: CALLBACK_URL,
        AccountReference: "HouseHunt",
        TransactionDesc: "Payment Demo"
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    return res.data;
  } catch (error) {
    console.error("❌ STK Error:", error.response?.data || error.message);
    throw error;
  }
};

// 💳 Trigger Payment
app.post("/pay", async (req, res) => {
  let { phone, amount } = req.body;

  if (!phone || !amount) {
    return res.status(400).json({ error: "Phone and amount required" });
  }

  // Normalize phone number to 254XXXXXXXXX format
  // Remove any non-digit characters
  phone = phone.replace(/\D/g, "");
  
  // If starts with 0, replace with 254
  if (phone.startsWith("0")) {
    phone = "254" + phone.slice(1);
  }
  // If starts with +254, remove the +
  else if (phone.startsWith("+254")) {
    phone = phone.replace("+", "");
  }
  // If doesn't start with 254, assume it's missing country code
  else if (!phone.startsWith("254")) {
    phone = "254" + phone;
  }

  console.log("📱 Normalized Phone:", phone);

  try {
    const response = await stkPush(phone, amount);
    res.json(response);
  } catch (error) {
    res.status(500).json({
      error: "Payment failed",
      details: error.response?.data || error.message
    });
  }
});

// 🔁 Callback URL
app.post("/callback", (req, res) => {
  console.log("📩 CALLBACK RECEIVED:");
  console.log(JSON.stringify(req.body, null, 2));

  res.sendStatus(200);
});

// 🟢 Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});