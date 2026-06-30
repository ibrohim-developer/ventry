module.exports = ({ env }) => ({
  email: {
    config: {
      provider: "nodemailer",
      providerOptions: {
        host: env("SMTP_HOST", "localhost"),
        port: env.int("SMTP_PORT", 1025),
        auth:
          env("SMTP_USERNAME") && env("SMTP_PASSWORD")
            ? { user: env("SMTP_USERNAME"), pass: env("SMTP_PASSWORD") }
            : undefined,
        ignoreTLS: true,
      },
      settings: {
        defaultFrom: env("SMTP_FROM", "no-reply@ventry.uz"),
        defaultReplyTo: env("SMTP_REPLY_TO", "no-reply@ventry.uz"),
      },
    },
  },
  "users-permissions": {
    config: {
      register: {
        allowedFields: ["fullName", "phone", "ownerIntent"],
      },
    },
  },
});
