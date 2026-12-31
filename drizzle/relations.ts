import { defineRelations } from "drizzle-orm"
import * as schema from "./schema"

export const relations = defineRelations(schema, (r) => ({
  // ----------------------------------
  // AUTH
  // ----------------------------------

  users: {
    accounts: r.many.accounts(),
    sessions: r.many.sessions(),
    members: r.many.members(),
    invitations: r.many.invitations(),

    orders: r.many.orders(),
    payments: r.many.payments(),
  },

  sessions: {
    user: r.one.users({
      from: r.sessions.userId,
      to: r.users.id,
    }),
  },

  accounts: {
    user: r.one.users({
      from: r.accounts.userId,
      to: r.users.id,
    }),
  },

  // ----------------------------------
  // ORGANIZATIONS
  // ----------------------------------

  organizations: {
    members: r.many.members(),
    invitations: r.many.invitations(),
    organizationRoles: r.many.organizationRoles(),

    menuCategories: r.many.menuCategories(),
    menuItems: r.many.menuItems(),
    restaurantTables: r.many.restaurantTables(),
    orders: r.many.orders(),
  },

  organizationRoles: {
    organization: r.one.organizations({
      from: r.organizationRoles.organizationId,
      to: r.organizations.id,
    }),
  },

  members: {
    organization: r.one.organizations({
      from: r.members.organizationId,
      to: r.organizations.id,
    }),

    user: r.one.users({
      from: r.members.userId,
      to: r.users.id,
    }),
  },

  invitations: {
    organization: r.one.organizations({
      from: r.invitations.organizationId,
      to: r.organizations.id,
    }),

    user: r.one.users({
      from: r.invitations.inviterId,
      to: r.users.id,
    }),
  },

  // ----------------------------------
  // MENU CATEGORIES
  // ----------------------------------

  menuCategories: {
    organization: r.one.organizations({
      from: r.menuCategories.organizationId,
      to: r.organizations.id,
    }),

    menuItems: r.many.menuItems({
      from: r.menuCategories.id.through(
        r.menuCategoriesTomenuItems.menuCategoryId
      ),
      to: r.menuItems.id.through(r.menuCategoriesTomenuItems.menuItemId),
    }),
  },

  // ----------------------------------
  // MENU ITEMS
  // ----------------------------------

  menuItems: {
    organization: r.one.organizations({
      from: r.menuItems.organizationId,
      to: r.organizations.id,
    }),

    menuCategories: r.many.menuCategories(),
  },

  // ----------------------------------
  // RESTAURANT TABLES
  // ----------------------------------

  restaurantTableAreas: {
    organization: r.one.organizations({
      from: r.restaurantTableAreas.organizationId,
      to: r.organizations.id,
    }),

    tables: r.many.restaurantTables({
      from: r.restaurantTableAreas.id,
      to: r.restaurantTables.areaId,
    }),
  },

  restaurantTables: {
    organization: r.one.organizations({
      from: r.restaurantTables.organizationId,
      to: r.organizations.id,
    }),

    area: r.one.restaurantTableAreas({
      from: r.restaurantTables.areaId,
      to: r.restaurantTableAreas.id,
    }),

    orders: r.many.orders(),
  },

  // ----------------------------------
  // ORDERS
  // ----------------------------------

  orders: {
    organization: r.one.organizations({
      from: r.orders.organizationId,
      to: r.organizations.id,
    }),

    table: r.one.restaurantTables({
      from: r.orders.tableId,
      to: r.restaurantTables.id,
    }),

    createdBy: r.one.users({
      from: r.orders.createdById,
      to: r.users.id,
    }),

    items: r.many.orderItems(),

    payments: r.many.payments(),
  },

  // ----------------------------------
  // ORDER ITEMS
  // ----------------------------------

  orderItems: {
    order: r.one.orders({
      from: r.orderItems.orderId,
      to: r.orders.id,
    }),

    menuItem: r.one.menuItems({
      from: r.orderItems.menuItemId,
      to: r.menuItems.id,
    }),
  },

  // ----------------------------------
  // PAYMENTS
  // ----------------------------------

  payments: {
    order: r.one.orders({
      from: r.payments.orderId,
      to: r.orders.id,
    }),

    receivedBy: r.one.users({
      from: r.payments.receivedById,
      to: r.users.id,
    }),
  },
}))
