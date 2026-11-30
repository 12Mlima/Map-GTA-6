import {
  pgTable,
  uuid,
  timestamp,
  boolean,
  text,
  jsonb,
  uniqueIndex,
  index,
  doublePrecision,
} from 'drizzle-orm/pg-core';
import { locations } from './locations';

// users/auth será integrado ao provider escolhido (JWT/OAuth) na próxima etapa.
export const userProfiles = pgTable('user_profiles', {
  id: uuid('id').primaryKey(), // mesmo ID do usuário no serviço de autenticação
  displayName: text('display_name'),
  avatarUrl: text('avatar_url'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const userLocationProgress = pgTable(
  'user_location_progress',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => userProfiles.id, { onDelete: 'cascade' }),
    locationId: uuid('location_id')
      .notNull()
      .references(() => locations.id, { onDelete: 'cascade' }),
    isFound: boolean('is_found').notNull().default(false),
    note: text('note'),
    foundAt: timestamp('found_at', { withTimezone: true }),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex('user_location_progress_unique').on(table.userId, table.locationId),
    index('user_progress_user_idx').on(table.userId),
  ],
);

export const userFavorites = pgTable(
  'user_favorites',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => userProfiles.id, { onDelete: 'cascade' }),
    locationId: uuid('location_id')
      .notNull()
      .references(() => locations.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex('user_favorite_unique').on(table.userId, table.locationId)],
);

export const personalPins = pgTable(
  'personal_pins',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => userProfiles.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    description: text('description'),
    mapX: doublePrecision('map_x').notNull(),
    mapY: doublePrecision('map_y').notNull(),
    color: text('color').notNull().default('#F4B942'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('personal_pins_user_idx').on(table.userId)],
);

export const savedFilterSets = pgTable(
  'saved_filter_sets',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => userProfiles.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    filters: jsonb('filters').$type<Record<string, unknown>>().notNull().default({}),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('saved_filter_user_idx').on(table.userId)],
);
