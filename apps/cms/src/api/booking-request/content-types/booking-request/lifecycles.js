"use strict";

module.exports = {
  async afterCreate(event) {
    const req = event.result;
    if (!req?.id) return;

    try {
      const populated = await strapi.entityService.findOne(
        "api::booking-request.booking-request",
        req.id,
        { populate: { venue: { populate: { owner: true } } } },
      );
      const v = populated?.venue;
      const owner = v?.owner;
      const webUrl = process.env.WEB_URL || "http://localhost:3000";

      if (owner?.email) {
        await strapi.plugins["email"].services.email.send({
          to: owner.email,
          subject: `Yangi band qilish soʻrovi: ${v?.title || "Joy"}`,
          text: [
            "Yangi soʻrov keldi.",
            "",
            `Joy: ${v?.title || ""}`,
            `Sana: ${req.eventDate}`,
            `Mehmonlar: ${req.guestCount}`,
            `Ism: ${req.contactName}`,
            `Telefon: ${req.contactPhone}`,
            req.contactEmail ? `Email: ${req.contactEmail}` : "",
            req.message ? `Izoh: ${req.message}` : "",
            "",
            `Admin: http://localhost:1337/admin`,
          ]
            .filter(Boolean)
            .join("\n"),
        });
      }

      if (req.contactEmail) {
        await strapi.plugins["email"].services.email.send({
          to: req.contactEmail,
          subject: "Ventry — soʻrovingiz qabul qilindi",
          text: `Salom ${req.contactName}!\n\nSizning "${v?.title || "joy"}" uchun ${req.eventDate} sanasidagi soʻrovingiz qabul qilindi. Joy egasi tez orada siz bilan bogʻlanadi.\n\n${webUrl}`,
        });
      }
    } catch (e) {
      strapi.log.error("BookingRequest email send failed", e);
    }
  },

  beforeCreate(event) {
    if (!event.params?.data) return;
    if (!event.params.data.status) event.params.data.status = "new";
  },
};
