import { defineRelations } from "drizzle-orm";
import * as schema from "./app";

export const relations = defineRelations(schema, (r) => ({
  // Better Auth (tên relation theo đúng quy ước adapter dùng khi join)
  user: {
    sessions: r.many.session(),
    accounts: r.many.account(),
  },
  session: {
    user: r.one.user({
      from: r.session.userId,
      to: r.user.id,
      optional: false,
    }),
  },
  account: {
    user: r.one.user({
      from: r.account.userId,
      to: r.user.id,
      optional: false,
    }),
  },

  // App: join theo cặp (id, userId), khớp với composite FK
  application: {
    events: r.many.applicationEvent(),
    aiRuns: r.many.aiRun(),
  },
  applicationEvent: {
    application: r.one.application({
      from: [r.applicationEvent.applicationId, r.applicationEvent.userId],
      to: [r.application.id, r.application.userId],
      optional: false,
    }),
  },
  resume: {
    aiRuns: r.many.aiRun(),
  },
  aiRun: {
    application: r.one.application({
      from: [r.aiRun.applicationId, r.aiRun.userId],
      to: [r.application.id, r.application.userId],
    }),
    resume: r.one.resume({
      from: [r.aiRun.resumeId, r.aiRun.userId],
      to: [r.resume.id, r.resume.userId],
    }),
  },
}));
