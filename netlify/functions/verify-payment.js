
exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json"
  };

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  try {
    const secretKey = process.env.PAYSTACK_SECRET_KEY;

    if (!secretKey || !secretKey.startsWith("sk_test_")) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({
          error: "Paystack test key is not configured."
        })
      };
    }

    const data = JSON.parse(event.body || "{}");
    const reference = String(data.reference || "").trim();

    if (!reference || !/^LISTO-[a-f0-9-]+$/i.test(reference)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Invalid payment reference." })
      };
    }

    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${secretKey}`
        }
      }
    );

    const result = await response.json();

    if (!response.ok || !result.status) {
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({
          error: "Unable to verify payment."
        })
      };
    }

    const payment = result.data;

    const verified =
      payment.status === "success" &&
      payment.reference === reference &&
      payment.currency === "GHS" &&
      payment.amount === 100;

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        verified,
        message: verified
          ? "Test payment verified successfully."
          : "Payment has not been verified.",
        reference: payment.reference,
        status: payment.status,
        currency: payment.currency,
        amount: payment.amount
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "Payment verification failed."
      })
    };
  }
};
