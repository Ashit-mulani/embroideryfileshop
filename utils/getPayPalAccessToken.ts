import fetch from "node-fetch";

export async function getPayPalAccessToken(clientId: string, clientSecret: string) {
    try {
        const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
        const url = "https://api-m.sandbox.paypal.com/v1/oauth2/token";
        const params = new URLSearchParams();
        params.append("grant_type", "client_credentials");

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Authorization": `Basic ${basicAuth}`,
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: params.toString(),
        });

        if (!response.ok) {
            throw new Error(`PayPal token request failed: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        if (!data || typeof data !== "object" || !("access_token" in data)) {
            throw new Error(`Failed to get PayPal access token`);
        }

        return (data as { access_token: string }).access_token;

    } catch (error: any) {
        console.log(error);
        throw new Error(`Failed to get PayPal access token: ${error.message || error}`);
    }
}