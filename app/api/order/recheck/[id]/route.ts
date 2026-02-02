import { db } from "@/lib/db/db";
import Order from "@/models/order-model";
import { funcHandler } from "@/utils/funcHandler";
import { getPayPalAccessToken } from "@/utils/getPayPalAccessToken";
import { recheckPayPalOrderStatus } from "@/utils/recheckPayPalOrderStatus";
import { getIdFromRequest } from "@/utils/request";
import { errorRes, successRes } from "@/utils/response";

export const GET = funcHandler(async (req: Request): Promise<Response> => {

    const id = getIdFromRequest(req)

    if (!id) {
        return errorRes('orderId is required', 400)
    }

    await db()

    const order = await Order.findById(id)

    if (!order) {
        return errorRes('order not found', 404)
    }

    const paypalOrderId = order.paypal.orderId

    if (!paypalOrderId) {
        return errorRes("paypal's orderId not found", 404)
    }

    const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID!
    const clientSecret = process.env.PAYPAL_SECRET!


    let paypalOrderData;

    try {
        const paypalAccessToken = await getPayPalAccessToken(clientId, clientSecret)
        paypalOrderData = await recheckPayPalOrderStatus(paypalOrderId, paypalAccessToken)
    } catch (error) {
        return errorRes(`Failed to recheck order status, try later`, 500)
    }

    const finalOrderData = simplifyPayPalOrder(paypalOrderData)

    switch (finalOrderData.captureStatus) {
        case "COMPLETED":
            order.status = "SUCCESS";
            break;
        case "PENDING":
            order.status = "PENDING";
            break;
        case "DENIED":
        case "FAILED":
            order.status = "FAILED";
            break;
        default:
            order.status = "PENDING";
    }

    await order.save()

    return successRes({
        paypalOrder:
            { orderId: order._id, ...finalOrderData }
        ,
        order
    }, "recheck done !", 200)

})

function simplifyPayPalOrder(data: any) {
    const pu = data.purchase_units[0];
    const capture = pu.payments?.captures?.[0] || {};

    return {
        paypalOrderId: data.id,
        status: data.status,
        amount: pu.amount,
        captureId: capture.id,
        captureStatus: capture.status,
        payer: {
            name: `${data.payer.name.given_name} ${data.payer.name.surname}`,
            email: data.payer.email_address,
            payerId: data.payer.payer_id,
            country: data.payer.address?.country_code || null,
        },
        purchaseReferenceId: pu.reference_id,
        createTime: data.create_time,
        updateTime: data.update_time,
    };
}
