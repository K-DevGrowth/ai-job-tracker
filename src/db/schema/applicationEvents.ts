import { pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { applications } from "./applications";

export const eventTypeEnum = pgEnum("eventType", [
  "applied",
  "phone_screen",
  "technical_interview",
  "offered",
  "rejected",
  "withdrawn",
]);

export const applicationEvents = pgTable("applicationEvents", {
  id: uuid("id").primaryKey().defaultRandom(),
  applicationId: uuid("applicationId")
    .notNull()
    .references(() => applications.id),
  eventType: eventTypeEnum("eventType").notNull(),
  occuratedAt: timestamp("occuratedAt", { withTimezone: true }).notNull(),
  createdAt: timestamp("createdAt", { withTimezone: true }).notNull(),
});
