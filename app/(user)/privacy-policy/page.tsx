import { name } from "@/utils/const";

export default function PrivacyPolicy() {

    const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL

    return (
        <div className="flex flex-col gap-8 mx-auto items-start justify-center w-100 p-4">
            <div className="flex flex-col gap-4">
                <h1 className="text-2xl font-semibold">Privacy Policy</h1>
                <p>
                    Welcome to <strong>{name}</strong>. Your privacy is important to us.
                    This Privacy Policy explains how we collect, use, and protect your information.
                </p>
            </div>
            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Information We Collect</h2>
                <p>
                    We may collect basic information such as your name, email address, and payment
                    details when you purchase our digital products.
                </p>
            </div>
            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Digital Products</h2>
                <p>
                    Our website sells <strong>digital files only</strong>. We do not sell or ship
                    physical products, and we do not collect shipping addresses.
                </p>
            </div>
            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">How We Use Your Information</h2>
                <p>
                    Your information is used only to process payments, provide access to digital files,
                    and offer customer support.
                </p>
            </div>
            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Data Sharing</h2>
                <p>
                    We do not sell, rent, or share your personal data with anyone. Your information is
                    only shared with trusted services required to process payments securely.
                </p>
            </div>
            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Payment Security</h2>
                <p>
                    Payments are handled by secure third-party payment providers. We do not store your
                    card or banking information.
                </p>
            </div>
            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Refund Policy</h2>
                <div className="flex flex-col gap-2">
                    <p>
                        We do not offer refunds for any purchases made on our website. All products sold
                        are <strong>digital products</strong>.
                    </p>
                    <p>
                        Once payment is completed and access to the digital file is provided, the product
                        can be downloaded or stored by the user. Because digital files can be accessed,
                        copied, or saved immediately after purchase, we are unable to offer refunds.
                    </p>
                </div>
            </div>
            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Cookies</h2>
                <p>
                    We may use cookies to improve user experience and understand website usage. You can
                    disable cookies in your browser settings.
                </p>
            </div>
            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Data Protection</h2>
                <p>
                    We take reasonable steps to protect your personal information from unauthorized
                    access or misuse.
                </p>
            </div>
            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Contact Us</h2>
                <p>
                    If you have any questions about this Privacy Policy, you can contact us at:
                    <br />
                    <strong>Email:</strong> {SUPPORT_EMAIL}
                </p>
            </div>
        </div>
    );
}
