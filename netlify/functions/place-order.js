
exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  try {
    const apiKey = process.env.MTN_SOURCE_API_KEY;

    if (!apiKey) {
      throw new Error("Supplier API key is not configured");
    }

    const data = JSON.parse(event.body || "{}");

    const { network, recipient, package_size, order_id } = data;

    if (!["mtn", "telecel", "ishare"].includes(network)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Invalid network" })
      };
    }

    if (!/^\d{10}$/.test(recipient || "")) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Enter a valid 10-digit phone number" })
      };
    }

    if (
      typeof package_size !== "number" ||
      !Number.isFinite(package_size) ||
      package_size <= 0
    ) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Invalid package size" })
      };
    }

    const response = await fetch(
      "https://svrtfleyreqbimpotzon.supabase.co/functions/v1/developer-api",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey
        },
        body: JSON.stringify({
          action: "place_order",
          network,
          recipient,
          package_size,
          ...(order_id ? { order_id } : {})
        })
      }
    );

    const result = await response.json();

    return {
      statusCode: response.status,
      headers,
      body: JSON.stringify(result)
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "Unable to process order"
      })
    };
  }
};
