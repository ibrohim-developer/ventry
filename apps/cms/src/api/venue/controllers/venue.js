"use strict";

const { factories } = require("@strapi/strapi");

/**
 * True for real end-user (users-permissions) requests. Anonymous storefront
 * traffic and api-token requests return false and are limited to published
 * venues; authenticated end-users are additionally ownership-scoped by the
 * tenant-scope document middleware.
 */
function isEndUser(ctx) {
  const user = ctx.state?.user;
  const strategy = ctx.state?.auth?.strategy?.name;
  return Boolean(user && strategy === "users-permissions");
}

module.exports = factories.createCoreController("api::venue.venue", () => ({
  async find(ctx) {
    if (!isEndUser(ctx)) {
      const scope = { status: "published" };
      ctx.query = {
        ...ctx.query,
        filters: ctx.query?.filters
          ? { $and: [ctx.query.filters, scope] }
          : scope,
      };
    }
    return super.find(ctx);
  },

  async findOne(ctx) {
    const response = await super.findOne(ctx);
    // Authenticated end-users are already ownership-scoped by tenant-scope, so
    // anything they can fetch here is theirs to see. Everyone else may only
    // read published venues.
    if (isEndUser(ctx)) return response;

    const data = response?.data;
    if (!data) return response;
    const status = data.status ?? data.attributes?.status;
    if (status !== "published") return ctx.notFound();
    return response;
  },
}));
