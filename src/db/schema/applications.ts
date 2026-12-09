import { pgTable, text, uuid } from "drizzle-orm/pg-core";
import { user } from "./auth-schema";
import { jobs } from "./jobs";

export const applications = pgTable("applications", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  jobId: uuid("job_id")
    .notNull()
    .references(() => jobs.id),
});
