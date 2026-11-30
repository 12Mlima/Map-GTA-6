import {
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  doublePrecision,
  boolean,
  jsonb,
  index,
} from 'drizzle-orm/pg-core';

export const locationStatus = pgEnum('location_status', [
  'unverified',
  'community_verified',
  'editor_verified',
]);

export const regions = pgTable('regions', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  description: text('description'),
});

export const categories = pgTable('categories', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  icon: text('icon').notNull(),
  sortOrder: doublePrecision('sort_order').notNull().default(0),
});

export const locations = pgTable(
  'locations',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    regionId: uuid('region_id').references(() => regions.id),
    categoryId: uuid('category_id')
      .references(() => categories.id)
      .notNull(),
    slug: text('slug').notNull().unique(),
    name: text('name').notNull(),
    description: text('description'),
    // Coordenadas do mapa do jogo; não assumir latitude/longitude reais.
    mapX: doublePrecision('map_x').notNull(),
    mapY: doublePrecision('map_y').notNull(),
    status: locationStatus('status').notNull().default('unverified'),
    sourceName: text('source_name'),
    sourceUrl: text('source_url'),
    license: text('license'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().notNull().default({}),
    isSpoiler: boolean('is_spoiler').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index('locations_region_idx').on(table.regionId),
    index('locations_category_idx').on(table.categoryId),
  ],
);
