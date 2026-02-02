import fetch from "node-fetch";

export async function recheckPayPalOrderStatus(orderId: string, accessToken: string) {
    const url = `https://api-m.sandbox.paypal.com/v2/checkout/orders/${orderId}`;

    const response = await fetch(url, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${accessToken}`,
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error(`PayPal API error: ${response.statusText}`);
    }

    const data = await response.json();

    return data;
}
