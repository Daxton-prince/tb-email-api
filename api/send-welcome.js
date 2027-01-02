import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const {
        email,
        shopName,
        systemId,
        dashboardLink,
        location,
        adminName,
        cashierName,
        phone,
        recoveryKey
    } = req.body;

    if (!email || !systemId || !shopName) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    // Build optional rows only if data exists
    const optionalRow = (label, value) => value && value.trim()
        ? `<tr>
            <td style="padding: 8px 0; color: #8aa4c4; font-size: 14px; width: 40%;">${label}</td>
            <td style="padding: 8px 0; color: white; font-size: 14px; font-weight: 600; text-align: right;">${value}</td>
        </tr>`
        : '';

    const html = `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0d1b2a; color: white; border-radius: 14px; overflow: hidden; border: 1px solid #1a5bbf;">
            
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #1a5bbf 0%, #3b82f6 100%); padding: 30px 24px; text-align: center;">
                <h1 style="margin: 0; color: white; font-size: 22px; font-weight: 800; letter-spacing: 0.5px;">
                    🎉 Welcome to Tech By Prince POS
                </h1>
                <p style="margin: 8px 0 0 0; color: rgba(255,255,255,0.85); font-size: 13px;">
                    Your point-of-sale system is ready
                </p>
            </div>

            <!-- Body -->
            <div style="padding: 28px 24px;">
                <p style="margin: 0 0 20px 0; color: #e2e8f0; font-size: 15px; line-height: 1.6;">
                    Hello <strong style="color: white;">${adminName || 'Admin'}</strong>,
                </p>
                <p style="margin: 0 0 24px 0; color: #a0b3d6; font-size: 14px; line-height: 1.6;">
                    Your shop <strong style="color: white;">${shopName}</strong> has been successfully registered. 
                    Below are your system credentials — <strong style="color: #f59e0b;">please save this email</strong> 
                    as you will need your <strong>System ID</strong> to access the online dashboard and to log back in after logout.
                </p>

                <!-- Credentials Card -->
                <div style="background: #152743; border-radius: 12px; padding: 20px; margin-bottom: 20px; border-left: 4px solid #3b82f6;">
                    <h3 style="margin: 0 0 14px 0; color: #3b82f6; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">
                        🔑 Your Credentials
                    </h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        ${optionalRow('Shop Name', shopName)}
                        ${optionalRow('Location', location)}
                        ${optionalRow('Admin', adminName)}
                        ${optionalRow('Cashier', cashierName)}
                        ${optionalRow('Phone', phone)}
                        ${optionalRow('Email', email)}
                    </table>

                    <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.1);">
                        <p style="margin: 0 0 6px 0; color: #8aa4c4; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">System ID (for dashboard login)</p>
                        <p style="margin: 0 0 14px 0; color: white; font-size: 22px; font-weight: 800; letter-spacing: 3px; font-family: 'Courier New', monospace;">
                            ${systemId}
                        </p>
                        ${recoveryKey ? `
                        <p style="margin: 0 0 6px 0; color: #8aa4c4; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Recovery Key (keep private)</p>
                        <p style="margin: 0; color: #f59e0b; font-size: 16px; font-weight: 700; letter-spacing: 2px; font-family: 'Courier New', monospace;">
                            ${recoveryKey}
                        </p>
                        ` : ''}
                    </div>
                </div>

                <!-- Dashboard Link -->
                <div style="text-align: center; margin: 28px 0 24px 0;">
                    <p style="margin: 0 0 14px 0; color: #a0b3d6; font-size: 14px;">
                        View your live sales, stock, and reports from anywhere:
                    </p>
                    <a href="${dashboardLink}" style="display: inline-block; background: #16a34a; color: white; padding: 14px 32px; text-decoration: none; border-radius: 10px; font-weight: 700; font-size: 15px; box-shadow: 0 4px 14px rgba(22,163,74,0.3);">
                        📊 Open Admin Dashboard
                    </a>
                    <p style="margin: 14px 0 0 0; color: #6a8aaa; font-size: 12px;">
                        Or visit: <a href="${dashboardLink}" style="color: #3b82f6; text-decoration: none;">${dashboardLink}</a>
                    </p>
                </div>

                <!-- Security warning -->
                <div style="background: rgba(245,158,11,0.1); border: 1px solid rgba(245,158,11,0.3); border-radius: 10px; padding: 14px 16px; margin-bottom: 20px;">
                    <p style="margin: 0; color: #f59e0b; font-size: 13px; line-height: 1.5;">
                        <strong>🔒 Security tip:</strong> Do not share your System ID or Recovery Key with anyone. 
                        They are the keys to your shop's cloud dashboard.
                    </p>
                </div>

                <!-- Thank you note -->
                <div style="text-align: center; padding: 20px 0 8px 0; border-top: 1px solid rgba(255,255,255,0.08);">
                    <p style="margin: 0 0 8px 0; color: #a0b3d6; font-size: 14px; line-height: 1.6;">
                        Thank you for choosing <strong style="color: #3b82f6;">Tech By Prince Softwares</strong>.<br>
                        We're honored to power your business. 🚀
                    </p>
                    <p style="margin: 16px 0 0 0; color: #6a8aaa; font-size: 12px;">
                        Need help? Reach out anytime on WhatsApp: <strong style="color: #16a34a;">0724 766 164</strong>
                    </p>
                </div>
            </div>

            <!-- Footer -->
            <div style="padding: 16px 24px; text-align: center; background: #0a1622; border-top: 1px solid rgba(255,255,255,0.05);">
                <p style="margin: 0; color: #4b5e7a; font-size: 11px;">
                    © ${new Date().getFullYear()} Tech By Prince Softwares Ltd. All rights reserved.
                </p>
            </div>
        </div>
    `;

    try {
        const data = await resend.emails.send({
            from: 'TechByPrince <onboarding@resend.dev>',
            to: [email],
            subject: `🎉 Welcome to Tech By Prince POS — Your ${shopName} System is Ready!`,
            html: html
        });

        return res.status(200).json({ success: true, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: error.message });
    }
}
