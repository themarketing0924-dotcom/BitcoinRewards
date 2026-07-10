import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  decimal,
  integer,
  boolean,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  password: varchar("password"),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  language: varchar("language").default("en"),
  currency: varchar("currency").default("USD"),
  bitcoinAddress: varchar("bitcoin_address"),
  totalEarnings: decimal("total_earnings", { precision: 10, scale: 2 }).default("0"),
  availableBalance: decimal("available_balance", { precision: 10, scale: 2 }).default("0"),
  referralCode: varchar("referral_code").unique(),
  referredBy: varchar("referred_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Store categories
export const storeCategories = pgTable("store_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  nameKo: varchar("name_ko"),
  nameEs: varchar("name_es"),
  nameFr: varchar("name_fr"),
  nameDe: varchar("name_de"),
  nameJa: varchar("name_ja"),
  nameZh: varchar("name_zh"),
  namePt: varchar("name_pt"),
  nameRu: varchar("name_ru"),
  nameAr: varchar("name_ar"),
  nameIt: varchar("name_it"),
  nameNl: varchar("name_nl"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Partner stores
export const stores = pgTable("stores", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description"),
  logoUrl: varchar("logo_url"),
  websiteUrl: varchar("website_url").notNull(),
  cashbackRate: decimal("cashback_rate", { precision: 5, scale: 2 }).notNull(),
  maxCashback: decimal("max_cashback", { precision: 10, scale: 2 }),
  categoryId: varchar("category_id").references(() => storeCategories.id),
  isActive: boolean("is_active").default(true),
  featured: boolean("featured").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Transaction types
export const transactionTypeEnum = pgEnum('transaction_type', ['purchase', 'cashback', 'referral', 'daily_stack', 'withdrawal']);

// User transactions
export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  storeId: varchar("store_id").references(() => stores.id),
  type: transactionTypeEnum("type").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  cashbackAmount: decimal("cashback_amount", { precision: 10, scale: 2 }),
  currency: varchar("currency").default("USD"),
  status: varchar("status").default("pending"), // pending, completed, failed
  description: text("description"),
  orderId: varchar("order_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Daily Stack game entries
export const dailyStackEntries = pgTable("daily_stack_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  date: timestamp("date").defaultNow(),
  reward: decimal("reward", { precision: 10, scale: 2 }).notNull(),
  completed: boolean("completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// User achievements
export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description"),
  iconUrl: varchar("icon_url"),
  requirement: text("requirement"),
  reward: decimal("reward", { precision: 10, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// User achievements junction table
export const userAchievements = pgTable("user_achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  achievementId: varchar("achievement_id").references(() => achievements.id).notNull(),
  earnedAt: timestamp("earned_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many, one }) => ({
  transactions: many(transactions),
  dailyStackEntries: many(dailyStackEntries),
  achievements: many(userAchievements),
  referrer: one(users, {
    fields: [users.referredBy],
    references: [users.id],
  }),
  referrals: many(users, {
    relationName: "referrals"
  }),
}));

export const storesRelations = relations(stores, ({ one, many }) => ({
  category: one(storeCategories, {
    fields: [stores.categoryId],
    references: [storeCategories.id],
  }),
  transactions: many(transactions),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  user: one(users, {
    fields: [transactions.userId],
    references: [users.id],
  }),
  store: one(stores, {
    fields: [transactions.storeId],
    references: [stores.id],
  }),
}));

export const dailyStackEntriesRelations = relations(dailyStackEntries, ({ one }) => ({
  user: one(users, {
    fields: [dailyStackEntries.userId],
    references: [users.id],
  }),
}));

export const userAchievementsRelations = relations(userAchievements, ({ one }) => ({
  user: one(users, {
    fields: [userAchievements.userId],
    references: [users.id],
  }),
  achievement: one(achievements, {
    fields: [userAchievements.achievementId],
    references: [achievements.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertStoreSchema = createInsertSchema(stores).omit({
  id: true,
  createdAt: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true,
});

export const insertDailyStackEntrySchema = createInsertSchema(dailyStackEntries).omit({
  id: true,
  createdAt: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type Store = typeof stores.$inferSelect;
export type InsertStore = z.infer<typeof insertStoreSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type DailyStackEntry = typeof dailyStackEntries.$inferSelect;
export type InsertDailyStackEntry = z.infer<typeof insertDailyStackEntrySchema>;
export type StoreCategory = typeof storeCategories.$inferSelect;
export type Achievement = typeof achievements.$inferSelect;
export type UserAchievement = typeof userAchievements.$inferSelect;
