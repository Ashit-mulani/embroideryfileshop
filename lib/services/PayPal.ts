type PayPalEnv = "sandbox" | "production";

interface CreateOrderParams {
  amount: number;
  currency: string;
  referenceId: string;
}

class PayPalClient {
  private clientId: string;
  private secret: string;
  private baseUrl: string;
  private accessToken?: string;
  private expiresAt = 0;

  constructor(clientId: string, secret: string, env: PayPalEnv = "sandbox") {
    this.clientId = clientId;
    this.secret = secret;
    this.baseUrl =
      env === "production"
        ? "https://api-m.paypal.com"
        : "https://api-m.sandbox.paypal.com";
  }

  private async getAccessToken(): Promise<string | undefined> {
    if (this.accessToken && Date.now() < this.expiresAt) {
      return this.accessToken;
    }

    const res = await fetch(`${this.baseUrl}/v1/oauth2/token`, {
      method: "POST",
      headers: {
        Authorization:
          "Basic " +
          Buffer.from(`${this.clientId}:${this.secret}`).toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials",
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error("Failed to get PayPal access token");
    }

    this.accessToken = data.access_token;
    this.expiresAt = Date.now() + (data.expires_in - 60) * 1000;

    return this.accessToken;
  }

  async createOrder(params: CreateOrderParams) {
    const token = await this.getAccessToken();

    const res = await fetch(`${this.baseUrl}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [
          {
            reference_id: params.referenceId,
            amount: {
              currency_code: params.currency,
              value: params.amount.toFixed(2),
            },
          },
        ],
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "PayPal order creation failed");
    }

    return {
      orderId: data.id,
      approveUrl: data.links.find((l: any) => l.rel === "approve")?.href,
    };
  }

  async captureOrder(paypalOrderId: string) {
    const token = await this.getAccessToken();

    const res = await fetch(
      `${this.baseUrl}/v2/checkout/orders/${paypalOrderId}/capture`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "PayPal capture failed");
    }

    return data;
  }

  async getOrder(paypalOrderId: string) {
    const token = await this.getAccessToken();

    const res = await fetch(
      `${this.baseUrl}/v2/checkout/orders/${paypalOrderId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error("Failed to fetch PayPal order");
    }

    return data;
  }
}

export const payPal = new PayPalClient(
  process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID!,
  process.env.PAYPAL_SECRET!,
  process.env.PAYPAL_ENV as ("sandbox" | "production" | undefined)
);


export function loadPayPalSDK(currency: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if ((window as any).paypal) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = `https://www.paypal.com/sdk/js?client-id=${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}&currency=${currency}&intent=capture`;
    script.async = true;

    script.onload = () => resolve();
    script.onerror = () => reject(new Error("PayPal SDK failed to load"));

    document.body.appendChild(script);
  });
}
