const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

module.exports = async function handler(req, res) {

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { email, shopName, systemId, dashboardLink } = req.body;

    if (!email || !systemId || !shopName) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
        const data = await resend.emails.send({
            from: 'TechByPrince <onboarding@resend.dev>',
            to: [email],
            subject: `Welcome to Tech By Prince - Your System ID is Ready!`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #0d1b2a; color: white; border-radius: 10px;">
                    <h1 style="color: #3b82f6;">Welcome to Tech By Prince POS</h1>
                    <p style="color: #8aa4c4; font-size: 16px;">Hello <strong>${shopName}</strong>,</p>
                    <p style="color: #8aa4c4;">Your system account has been successfully created. You can now view live sales, stock, and reports from your phone.</p>
                    
                    <div style="background: #152743; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #3b82f6;">
                        <p style="margin: 0; color: #8aa4c4; font-size: 14px;">Your System ID (Keep this safe):</p>
                        <h2 style="margin: 5px 0; color: white; letter-spacing: 2px;">${systemId}</h2>
                    </div>

                    <p style="color: #8aa4c4;">To access your dashboard, click the button below:</p>
                    
                    <a href="${dashboardLink}" style="display: inline-block; background: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; margin-top: 10px;">
                        View Live Dashboard
                    </a>

                    <p style="color: #6a8aaa; font-size: 12px; margin-top: 30px;">If you didn't request this, please ignore this email.</p>
                </div>
            `
        });

        res.status(200).json({ success: true, data });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
}