"use strict";

const { errors } = require("@strapi/utils");

/**
 * Content types that belong to a single tenant, mapped to the relation field
 * that holds their owner. Everything else (city, amenity, uploads, users) is
 * left unscoped.
 *
 * `venue` is scoped so that authenticated end-users can only read/update/delete
 * venues they own — the venue controller separately forces `status=published`
 * for anonymous (public storefront) reads, which bypass this middleware.
 */
const OWNED = {
  "api::venue.venue": "owner",
  "api::location.location": "owner",
  "api::event.event": "owner",
  "api::menu.menu": "owner",
  "api::tech-item.tech-item": "owner",
  "api::decoration.decoration": "owner",
  "api::booking-request.booking-request": "user",
};

/**
 * Document Service middleware that enforces per-owner tenant isolation.
 *
 * Scoping only applies to end-user (`users-permissions`) requests. The Strapi
 * admin panel, internal/seed calls (no request context) and api-token requests
 * bypass it entirely, so admins and the seed script keep full access and the
 * public storefront stays unscoped.
 *
 * NOTE: the v5 document service applies `filters` to findMany/findOne/count/
 * delete, but NOT to `update` (it matches by documentId only) — so update is
 * guarded with an explicit ownership check instead.
 */
function tenantScope(strapi) {
  return async (ctx, next) => {
    const field = OWNED[ctx.uid];
    if (!field) return next();

    const reqCtx = strapi.requestContext.get();
    const user = reqCtx?.state?.user;
    const strategy = reqCtx?.state?.auth?.strategy?.name;
    if (!user || strategy !== "users-permissions") return next();

    switch (ctx.action) {
      case "create": {
        ctx.params.data = ctx.params.data || {};
        ctx.params.data[field] = user.id;
        break;
      }
      case "findMany":
      case "findOne":
      case "count":
      case "delete": {
        const scope = { [field]: user.id };
        ctx.params.filters = ctx.params.filters
          ? { $and: [ctx.params.filters, scope] }
          : scope;
        break;
      }
      case "update": {
        // `filters` are ignored by the document service on update, so verify
        // ownership directly and never let the owner be reassigned.
        const existing = await strapi.db.query(ctx.uid).findOne({
          where: { documentId: ctx.params.documentId },
          populate: [field],
        });
        if (existing && existing[field]?.id !== user.id) {
          throw new errors.ForbiddenError();
        }
        if (ctx.params.data) delete ctx.params.data[field];
        break;
      }
      default:
        break;
    }

    return next();
  };
}

module.exports = { tenantScope, OWNED };
