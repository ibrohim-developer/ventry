"use strict";

const { tenantScope } = require("./tenant-scope");

const AUTHENTICATED_PERMISSIONS = [
  "api::event.event.find",
  "api::event.event.findOne",
  "api::event.event.create",
  "api::event.event.update",
  "api::event.event.delete",
  "api::location.location.find",
  "api::location.location.findOne",
  "api::location.location.create",
  "api::location.location.update",
  "api::location.location.delete",
  "api::menu.menu.find",
  "api::menu.menu.findOne",
  "api::menu.menu.create",
  "api::menu.menu.update",
  "api::menu.menu.delete",
  "api::tech-item.tech-item.find",
  "api::tech-item.tech-item.findOne",
  "api::tech-item.tech-item.create",
  "api::tech-item.tech-item.update",
  "api::tech-item.tech-item.delete",
  "api::decoration.decoration.find",
  "api::decoration.decoration.findOne",
  "api::decoration.decoration.create",
  "api::decoration.decoration.update",
  "api::decoration.decoration.delete",
  "api::booking-request.booking-request.find",
  "api::booking-request.booking-request.findOne",
  "api::booking-request.booking-request.create",
  "plugin::upload.content-api.upload",
];

async function ensureRole({ strapi, type, name, description }) {
  const existing = await strapi.db
    .query("plugin::users-permissions.role")
    .findOne({ where: { type } });
  if (existing) return existing;
  const roleService = strapi.plugin("users-permissions").service("role");
  await roleService.createRole({ name, description, type, permissions: {} });
  strapi.log.info(`[ventry] Created '${name}' role`);
  return strapi.db
    .query("plugin::users-permissions.role")
    .findOne({ where: { type } });
}

async function grantPermissions({ strapi, roleId, actions }) {
  for (const action of actions) {
    const existing = await strapi.db
      .query("plugin::users-permissions.permission")
      .findOne({ where: { action, role: roleId } });
    if (existing) continue;
    await strapi.db
      .query("plugin::users-permissions.permission")
      .create({ data: { action, role: roleId } });
    strapi.log.info(`[ventry] Granted ${action} to role ${roleId}`);
  }
}

module.exports = {
  register() {},
  async bootstrap({ strapi }) {
    strapi.documents.use(tenantScope(strapi));

    await ensureRole({
      strapi,
      type: "owner",
      name: "Owner",
      description: "Venue owner who can manage their own venues",
    });

    const authenticated = await strapi.db
      .query("plugin::users-permissions.role")
      .findOne({ where: { type: "authenticated" } });
    if (authenticated) {
      await grantPermissions({
        strapi,
        roleId: authenticated.id,
        actions: AUTHENTICATED_PERMISSIONS,
      });
    }
  },
};
