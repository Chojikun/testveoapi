import { integer, pgTable, varchar, text, timestamp } from "drizzle-orm/pg-core";

export const videoCategoryTable = pgTable("video_categories", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  description: text(),
  userId: varchar({ length: 255 }).notNull(), // Clerk user ID
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
});

export const videoThumbnailTable = pgTable("video_thumbnails", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: varchar({ length: 255 }).notNull(),
  thumbnailUrl: varchar({ length: 500 }).notNull(),
  videoCategoryId: integer().notNull().references(() => videoCategoryTable.id, { onDelete: "cascade" }),
  userId: varchar({ length: 255 }).notNull(), // Clerk user ID
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
});

export type VideoCategory = typeof videoCategoryTable.$inferSelect;
export type VideoThumbnail = typeof videoThumbnailTable.$inferSelect;

