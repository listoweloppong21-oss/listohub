
const crypto = require("node:crypto");

exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json"
  };

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({
        error: "Method not allowed. Use POST."
      })
    };
  }

  try {
    const secretKey = process.env.PAYSTACK_SECRET_KEY;

    // Only allow a Paystack test key in this test function.
    if (!secretKey || !secretKey.startsWith("sk_test_")) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({
          error: "Paystack test secret key is not configured."
        })
      };
    }

    const data = JSON.parse(event.body || "{}");
    const email = String(data.email || "").trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          error: "Enter a valid email address."
        })
      };
    }

    // Fixed test amount: GH₵1.00 = 100 pesewas.
    // This is not the final customer pricing system.
    const reference = `LISTO-${crypto.randomUUID()}`;

    const response = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          amount: 100,
          currency: "GHS",
          reference,
          channels: ["mobile_money", "card"]
        })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.status) {
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({
          error: result.message || "Unable to initialize test payment."
        })
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        authorization_url: result.data.authorization_url,
        reference: result.data.reference,
        message: "Test checkout created successfully."
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "Unable to initialize test payment."
      })
    };
  }
};
