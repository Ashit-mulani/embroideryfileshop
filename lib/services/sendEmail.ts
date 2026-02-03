import { OrderSlice } from "@/types/slice-type";
import { name } from "@/utils/const";
import logger from "@/utils/logger";
import nodemailer from "nodemailer";

const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "-"

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GOOGLE_EMAIL, 
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});

export const sendOtp = async (to: string, userName: string, otp: string) => {
  const fromAddress = `${name} <${process.env.GOOGLE_EMAIL}>`;

  const subject = `Your ${name} Verification Code`;

  const body = `
  <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f6f7fb; padding: 40px 20px;">
    <div style="max-width: 600px; background: #ffffff; margin: auto; border-radius: 14px; padding: 32px; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);">
  
      <!-- Header / Logo -->
      <div style="text-align: center; margin-bottom: 24px;">
        <h1 style="margin: 18px 0 0; color: #1a1a1a; font-size: 28px; font-weight: 700;">
          ${name}
        </h1>
      </div>
  
      <!-- Greeting -->
      <p style="font-size: 16px; color: #333; line-height: 1.6;">
        Hi <strong style="color: #4a63f3;">${userName}</strong>,
      </p>
  
      <!-- Message -->
      <p style="font-size: 16px; color: #555; line-height: 1.6; margin-top: 10px;">
        Use the verification code below to securely sign in to your ${name} account.
      </p>
  
      <!-- OTP Box -->
      <div style="
        margin: 32px 0;
        padding: 22px;
        text-align: center;
        background: linear-gradient(135deg, #e6ecff, #f2f6ff);
        border-radius: 10px;
        border: 1px solid #e0e6fa;">
        <span style="font-size: 38px; font-weight: 800; color: #3d55f7; letter-spacing: 3px;">
          ${otp}
        </span>
      </div>
  
      <!-- Note -->
      <p style="font-size: 14px; color: #666; line-height: 1.6;">
        ⚠️ This code is valid for <strong>5 minutes</strong>.  
        If you didn't request this, you can safely ignore this email.
      </p>
  
      <hr style="border: none; border-top: 1px solid #ececec; margin: 32px 0;" />
  
      <!-- Footer -->
      <p style="font-size: 13px; color: #8a8a8a; text-align: center; line-height: 1.6;">
        Thanks,<br />
        <strong style="color: #4a63f3;">The ${name} Team</strong><br />
        <small style="color: #bdbdbd;">© 2025 ${name}. All Rights Reserved.</small>
      </p>
  
    </div>
  </div>
`;

  try {
    const mailOptions = {
      from: fromAddress,
      to: to,
      subject: subject,
      html: body,
    };
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error: any) {
    logger.error({ error }, "Failed to send OTP email with nodemailer");
    return false;
  }
};

export const sendPurchaseSuccessInfo = async (to: string, userName: string, order: OrderSlice) => {
  const fromAddress = `${name} <${process.env.GOOGLE_EMAIL}>`;

  const subject = "Thank you for your purchase!";

  const body = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f6f7fb; padding: 40px 20px;">
        <div style="max-width: 640px; background: #ffffff; margin: auto; border-radius: 14px; padding: 32px; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);">
      
          <!-- Header -->
          <div style="text-align: center; margin-bottom: 28px;">
            <h1 style="margin: 0; color: #1a1a1a; font-size: 28px; font-weight: 700;">
              ${name}
            </h1>
            <p style="margin-top: 6px; color: #6b7280; font-size: 14px;">
              Payment Successful 🎉
            </p>
          </div>
      
          <!-- Greeting -->
          <p style="font-size: 16px; color: #333; line-height: 1.6;">
            Hi <strong style="color: #4a63f3;">${userName}</strong>,
          </p>
      
          <p style="font-size: 16px; color: #555; line-height: 1.6;">
            Thank you for your purchase! Your payment was successful and your digital product is now available.
          </p>
      
          <!-- Order Summary -->
          <div style="margin: 28px 0; padding: 20px; background: #f9fafb; border-radius: 10px; border: 1px solid #e5e7eb;">
            <h3 style="margin: 0 0 12px; font-size: 18px; color: #111;">
              Order Summary
            </h3>
      
            <p style="margin: 6px 0; font-size: 14px; color: #555;">
              <strong>Order ID:</strong> ${order._id}
            </p>
            <p style="margin: 6px 0; font-size: 14px; color: #555;">
              <strong>Transaction ID:</strong> ${order.transactionId || "N/A"}
            </p>
            <p style="margin: 6px 0; font-size: 14px; color: #555;">
              <strong>Payment Method:</strong> ${order.paymentProvider || "Online Payment"}
            </p>
            <p style="margin: 6px 0; font-size: 14px; color: #555;">
              <strong>Status:</strong> <span style="color: #16a34a; font-weight: 600;">SUCCESS</span>
            </p>
          </div>
      
          <!-- Products -->
          <div style="margin-bottom: 28px;">
            <h3 style="font-size: 18px; margin-bottom: 12px; color: #111;">
              Purchased Products
            </h3>
      
            ${order.productIds
      .map(
        (product) => `
              <div style="padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
                <p style="margin: 0; font-size: 15px; color: #333;">
                  📁 <strong>${product.title}</strong>
                </p>
              </div>
            `
      )
      .join("")}
          </div>
      
          <!-- Pricing -->
          <div style="margin-bottom: 28px;">
            <h3 style="font-size: 18px; margin-bottom: 12px; color: #111;">
              Payment Details
            </h3>
      
            <p style="margin: 4px 0; font-size: 14px; color: #555;">
              Subtotal: ${order.currency} ${order.subtotal}
            </p>
      
            ${order.discount
      ? `<p style="margin: 4px 0; font-size: 14px; color: #16a34a;">
                     Discount: -${order.currency} ${order.discount}
                   </p>`
      : ""
    }
      
            <p style="margin: 8px 0; font-size: 16px; color: #111; font-weight: 700;">
              Total Paid: ${order.currency} ${order.total}
            </p>
          </div>
      
          <!-- Digital Product Notice -->
          <div style="padding: 16px; background: #eef2ff; border-radius: 10px; border: 1px solid #e0e7ff;">
            <p style="margin: 0; font-size: 14px; color: #3730a3; line-height: 1.6;">
              📌 This is a <strong>digital product</strong>. You can download and store the files securely.
              Once access is granted, refunds are not available.
            </p>
          </div>
      
          <hr style="border: none; border-top: 1px solid #ececec; margin: 32px 0;" />
      
          <!-- Footer -->
          <p style="font-size: 13px; color: #8a8a8a; text-align: center; line-height: 1.6;">
            If you have any questions, contact us at<br />
            <strong>${SUPPORT_EMAIL}</strong><br /><br />
            Thanks,<br />
            <strong style="color: #4a63f3;">${name} Team</strong><br />
            <small style="color: #bdbdbd;">© 2025 ${name}. All Rights Reserved.</small>
          </p>
      
        </div>
      </div>
  `;

  try {
    const mailOptions = {
      from: fromAddress,
      to: to,
      subject: subject,
      html: body,
    };
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error: any) {
    logger.error({ error }, "Failed to send purchase success email with nodemailer");
    return false;
  }
};

//TODO - change on env email 


// export const sendOtp = async (to: string, userName: string, otp: string) => {
//   const fromAddress = `${name} <no-reply@mail.cloud.fluoce.com>`;

//   const subject = `Your ${name} Verification Code`;

//   const body = `
//   <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f6f7fb; padding: 40px 20px;">
//     <div style="max-width: 600px; background: #ffffff; margin: auto; border-radius: 14px; padding: 32px; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);">
  
//       <!-- Header / Logo -->
//       <div style="text-align: center; margin-bottom: 24px;">
//         <h1 style="margin: 18px 0 0; color: #1a1a1a; font-size: 28px; font-weight: 700;">
//           ${name}
//         </h1>
//       </div>
  
//       <!-- Greeting -->
//       <p style="font-size: 16px; color: #333; line-height: 1.6;">
//         Hi <strong style="color: #4a63f3;">${userName}</strong>,
//       </p>
  
//       <!-- Message -->
//       <p style="font-size: 16px; color: #555; line-height: 1.6; margin-top: 10px;">
//         Use the verification code below to securely sign in to your ${name} account.
//       </p>
  
//       <!-- OTP Box -->
//       <div style="
//         margin: 32px 0;
//         padding: 22px;
//         text-align: center;
//         background: linear-gradient(135deg, #e6ecff, #f2f6ff);
//         border-radius: 10px;
//         border: 1px solid #e0e6fa;">
//         <span style="font-size: 38px; font-weight: 800; color: #3d55f7; letter-spacing: 3px;">
//           ${otp}
//         </span>
//       </div>
  
//       <!-- Note -->
//       <p style="font-size: 14px; color: #666; line-height: 1.6;">
//         ⚠️ This code is valid for <strong>5 minutes</strong>.  
//         If you didn't request this, you can safely ignore this email.
//       </p>
  
//       <hr style="border: none; border-top: 1px solid #ececec; margin: 32px 0;" />
  
//       <!-- Footer -->
//       <p style="font-size: 13px; color: #8a8a8a; text-align: center; line-height: 1.6;">
//         Thanks,<br />
//         <strong style="color: #4a63f3;">The ${name} Team</strong><br />
//         <small style="color: #bdbdbd;">© 2025 ${name}. All Rights Reserved.</small>
//       </p>
  
//     </div>
//   </div>

// `;

//   try {
//     const { data, error } = await resend.emails.send({
//       from: fromAddress,
//       to: [to],
//       subject: subject,
//       html: body,
//     });
//     if (!data) {
//       logger.error({ error }, "Failed to send email with resend");
//       return false;
//     }
//     return true;
//   } catch (error) {
//     logger.error({ error }, "Failed to send email with resend");
//     return false;
//   }
// };

// export const sendPurchaseSuccessInfo = async (to: string, userName: string, order: OrderSlice) => {
//   const fromAddress = `${name} <no-reply@mail.cloud.fluoce.com>`;

//   const subject = "Thank you for your purchase!";

//   const body = `
//       <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f6f7fb; padding: 40px 20px;">
//         <div style="max-width: 640px; background: #ffffff; margin: auto; border-radius: 14px; padding: 32px; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);">
      
//           <!-- Header -->
//           <div style="text-align: center; margin-bottom: 28px;">
//             <h1 style="margin: 0; color: #1a1a1a; font-size: 28px; font-weight: 700;">
//               ${name}
//             </h1>
//             <p style="margin-top: 6px; color: #6b7280; font-size: 14px;">
//               Payment Successful 🎉
//             </p>
//           </div>
      
//           <!-- Greeting -->
//           <p style="font-size: 16px; color: #333; line-height: 1.6;">
//             Hi <strong style="color: #4a63f3;">${userName}</strong>,
//           </p>
      
//           <p style="font-size: 16px; color: #555; line-height: 1.6;">
//             Thank you for your purchase! Your payment was successful and your digital product is now available.
//           </p>
      
//           <!-- Order Summary -->
//           <div style="margin: 28px 0; padding: 20px; background: #f9fafb; border-radius: 10px; border: 1px solid #e5e7eb;">
//             <h3 style="margin: 0 0 12px; font-size: 18px; color: #111;">
//               Order Summary
//             </h3>
      
//             <p style="margin: 6px 0; font-size: 14px; color: #555;">
//               <strong>Order ID:</strong> ${order._id}
//             </p>
//             <p style="margin: 6px 0; font-size: 14px; color: #555;">
//               <strong>Transaction ID:</strong> ${order.transactionId || "N/A"}
//             </p>
//             <p style="margin: 6px 0; font-size: 14px; color: #555;">
//               <strong>Payment Method:</strong> ${order.paymentProvider || "Online Payment"}
//             </p>
//             <p style="margin: 6px 0; font-size: 14px; color: #555;">
//               <strong>Status:</strong> <span style="color: #16a34a; font-weight: 600;">SUCCESS</span>
//             </p>
//           </div>
      
//           <!-- Products -->
//           <div style="margin-bottom: 28px;">
//             <h3 style="font-size: 18px; margin-bottom: 12px; color: #111;">
//               Purchased Products
//             </h3>
      
//             ${order.productIds
//       .map(
//         (product) => `
//               <div style="padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
//                 <p style="margin: 0; font-size: 15px; color: #333;">
//                   📁 <strong>${product.title}</strong>
//                 </p>
//               </div>
//             `
//       )
//       .join("")}
//           </div>
      
//           <!-- Pricing -->
//           <div style="margin-bottom: 28px;">
//             <h3 style="font-size: 18px; margin-bottom: 12px; color: #111;">
//               Payment Details
//             </h3>
      
//             <p style="margin: 4px 0; font-size: 14px; color: #555;">
//               Subtotal: ${order.currency} ${order.subtotal}
//             </p>
      
//             ${order.discount
//       ? `<p style="margin: 4px 0; font-size: 14px; color: #16a34a;">
//                      Discount: -${order.currency} ${order.discount}
//                    </p>`
//       : ""
//     }
      
//             <p style="margin: 8px 0; font-size: 16px; color: #111; font-weight: 700;">
//               Total Paid: ${order.currency} ${order.total}
//             </p>
//           </div>
      
//           <!-- Digital Product Notice -->
//           <div style="padding: 16px; background: #eef2ff; border-radius: 10px; border: 1px solid #e0e7ff;">
//             <p style="margin: 0; font-size: 14px; color: #3730a3; line-height: 1.6;">
//               📌 This is a <strong>digital product</strong>. You can download and store the files securely.
//               Once access is granted, refunds are not available.
//             </p>
//           </div>
      
//           <hr style="border: none; border-top: 1px solid #ececec; margin: 32px 0;" />
      
//           <!-- Footer -->
//           <p style="font-size: 13px; color: #8a8a8a; text-align: center; line-height: 1.6;">
//             If you have any questions, contact us at<br />
//             <strong>support@yourdomain.com</strong><br /><br />
//             Thanks,<br />
//             <strong style="color: #4a63f3;">${name} Team</strong><br />
//             <small style="color: #bdbdbd;">© 2025 ${name}. All Rights Reserved.</small>
//           </p>
      
//         </div>
//       </div>
//   `;


//   try {
//     const { data, error } = await resend.emails.send({
//       from: fromAddress,
//       to: [to],
//       subject: subject,
//       html: body,
//     });
//     if (!data) {
//       logger.error({ error }, "Failed to send email with resend");
//       return false;
//     }
//     return true;
//   } catch (error) {
//     logger.error({ error }, "Failed to send email with resend");
//     return false;
//   }
// };
