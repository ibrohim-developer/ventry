"use strict";

/**
 * Resolve the acting end user from the live request context. Strapi v5
 * lifecycles have no request context of their own, so reading
 * `event.params.state.userInfo` never worked — use `requestContext` instead.
 * Returns null for admin-panel / internal / seed / api-token operations, which
 * are allowed to set owner and status freely.
 */
function getEndUser() {
  const ctx = strapi.requestContext.get();
  const user = ctx?.state?.user;
  const strategy = ctx?.state?.auth?.strategy?.name;
  return user && strategy === "users-permissions" ? user : null;
}

module.exports = {
  beforeCreate(event) {
    const { data } = event.params;
    if (!data) return;
    const user = getEndUser();
    if (!user) return;
    // Owners submit venues for review; they cannot self-publish.
    if (!data.owner) data.owner = user.id;
    data.status = "pending_review";
  },

  beforeUpdate(event) {
    const { data } = event.params;
    if (!data) return;
    const user = getEndUser();
    if (!user) return;
    if (data.status && data.status !== "pending_review") {
      data.status = "pending_review";
    }
  },
};
