const { Resend } = require('resend');

module.exports = async function handler(req, res) {
    // 1. Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'OPTIONS,POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    // 2. Check API Key
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ 
            success: false, 
            error: "CRITICAL: RESEND_API_KEY is missing in Vercel Environment Variables." 
        });
    }

    const resend = new Resend(apiKey);
    const { email, shopName, systemId, dashboardLink } = req.body;

    if (!email || !systemId) {
        return res.status(400).json({ success: false, error: "Missing email or systemId in request" });
    }

    try {
        // 3. Attempt to send
        const { data, error } = await resend.emails.send({
            from: 'TechByPrince <onboarding@resend.dev>',
            to: [email],
            subject: `Welcome to Tech By Prince - System ID: ${systemId}`,
            html: `<h1>Welcome ${shopName}</h1><p>Your System ID: <b>${systemId}</b></p><a href="${dashboardLink}">Go to Dashboard</a>`
        });

        if (error) {
            // This catches Resend API errors (like bad domain, unverified email)
            return res.status(400).json({ success: false, error: error.message, details: error });
        }

        // SUCCESS!
        return res.status(200).json({ success: true, data });

    } catch (err) {
        // This catches code crashes
        return res.status(500).json({ success: false, error: err.message, stack: err.stack });
    }
};
