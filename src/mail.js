const Mailjet = require('node-mailjet')

const mailjet = Mailjet.apiConnect(
    process.env.MJ_APIKEY_PUBLIC,
    process.env.MJ_APIKEY_PRIVATE
)

async function sendVerificationEmail(to, name, token) {
    const link = `${process.env.APP_URL}/api/verify/${token}`

    await mailjet.post('send', { version: 'v3.1' }).request({
        Messages: [
            {
                From: { Email: process.env.MAIL_FROM, Name: 'User Management' },
                To: [{ Email: to, Name: name }],
                Subject: 'Confirm your e-mail',
                HTMLPart: `<p>Hello, ${name}!</p>
                    <p>Click the link to confirm your e-mail:</p>
                    <p><a href="${link}">${link}</a></p>`,
            },
        ],
    })
}

module.exports = { sendVerificationEmail }
