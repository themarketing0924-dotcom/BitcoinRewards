import {
  users,
  stores,
  storeCategories,
  transactions,
  dailyStackEntries,
  achievements,
  userAchievements,
  type User,
  type UpsertUser,
  type Store,
  type InsertStore,
  type Transaction,
  type InsertTransaction,
  type DailyStackEntry,
  type InsertDailyStackEntry,
  type StoreCategory,
  type Achievement,
  type UserAchievement,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gte, lte, sql } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createLocalUser(user: { email: string; password: string; firstName?: string; lastName?: string }): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserBalance(userId: string, amount: string): Promise<void>;
  
  // Store operations
  getStores(): Promise<Store[]>;
  getStoresByCategory(categoryId: string): Promise<Store[]>;
  getFeaturedStores(): Promise<Store[]>;
  getStore(id: string): Promise<Store | undefined>;
  createStore(store: InsertStore): Promise<Store>;
  
  // Category operations
  getStoreCategories(): Promise<StoreCategory[]>;
  
  // Transaction operations
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getUserTransactions(userId: string, limit?: number): Promise<Transaction[]>;
  updateTransactionStatus(id: string, status: string): Promise<void>;
  
  // Daily Stack operations
  createDailyStackEntry(entry: InsertDailyStackEntry): Promise<DailyStackEntry>;
  getUserDailyStackEntry(userId: string, date: Date): Promise<DailyStackEntry | undefined>;
  getUserDailyStackEntries(userId: string): Promise<DailyStackEntry[]>;
  
  // Achievement operations
  getAchievements(): Promise<Achievement[]>;
  getUserAchievements(userId: string): Promise<UserAchievement[]>;
  
  // Analytics
  getUserEarningsStats(userId: string): Promise<{
    totalEarnings: string;
    monthlyEarnings: string;
    transactionCount: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createLocalUser(userData: { email: string; password: string; firstName?: string; lastName?: string }): Promise<User> {
    const [user] = await db
      .insert(users)
      .values({
        email: userData.email,
        password: userData.password,
        firstName: userData.firstName,
        lastName: userData.lastName,
      })
      .returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserBalance(userId: string, amount: string): Promise<void> {
    await db
      .update(users)
      .set({
        availableBalance: sql`${users.availableBalance} + ${amount}`,
        totalEarnings: sql`${users.totalEarnings} + ${amount}`,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async getStores(): Promise<Store[]> {
    return await db.select().from(stores).where(eq(stores.isActive, true));
  }

  async getStoresByCategory(categoryId: string): Promise<Store[]> {
    return await db
      .select()
      .from(stores)
      .where(and(eq(stores.categoryId, categoryId), eq(stores.isActive, true)));
  }

  async getFeaturedStores(): Promise<Store[]> {
    return await db
      .select()
      .from(stores)
      .where(and(eq(stores.featured, true), eq(stores.isActive, true)));
  }

  async getStore(id: string): Promise<Store | undefined> {
    const [store] = await db.select().from(stores).where(eq(stores.id, id));
    return store;
  }

  async createStore(storeData: InsertStore): Promise<Store> {
    const [store] = await db.insert(stores).values(storeData).returning();
    return store;
  }

  async getStoreCategories(): Promise<StoreCategory[]> {
    return await db.select().from(storeCategories);
  }

  async createTransaction(transactionData: InsertTransaction): Promise<Transaction> {
    const [transaction] = await db.insert(transactions).values(transactionData).returning();
    return transaction;
  }

  async getUserTransactions(userId: string, limit: number = 50): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.createdAt))
      .limit(limit);
  }

  async updateTransactionStatus(id: string, status: string): Promise<void> {
    await db
      .update(transactions)
      .set({ status })
      .where(eq(transactions.id, id));
  }

  async createDailyStackEntry(entryData: InsertDailyStackEntry): Promise<DailyStackEntry> {
    const [entry] = await db.insert(dailyStackEntries).values(entryData).returning();
    return entry;
  }

  async getUserDailyStackEntry(userId: string, date: Date): Promise<DailyStackEntry | undefined> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const [entry] = await db
      .select()
      .from(dailyStackEntries)
      .where(
        and(
          eq(dailyStackEntries.userId, userId),
          gte(dailyStackEntries.date, startOfDay),
          lte(dailyStackEntries.date, endOfDay)
        )
      );
    return entry;
  }

  async getUserDailyStackEntries(userId: string): Promise<DailyStackEntry[]> {
    return await db
      .select()
      .from(dailyStackEntries)
      .where(eq(dailyStackEntries.userId, userId))
      .orderBy(desc(dailyStackEntries.date));
  }

  async getAchievements(): Promise<Achievement[]> {
    return await db.select().from(achievements);
  }

  async getUserAchievements(userId: string): Promise<UserAchievement[]> {
    return await db
      .select()
      .from(userAchievements)
      .where(eq(userAchievements.userId, userId));
  }

  async getUserEarningsStats(userId: string): Promise<{
    totalEarnings: string;
    monthlyEarnings: string;
    transactionCount: number;
  }> {
    const user = await this.getUser(userId);
    if (!user) {
      return {
        totalEarnings: "0",
        monthlyEarnings: "0",
        transactionCount: 0,
      };
    }

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const monthlyTransactions = await db
      .select()
      .from(transactions)
      .where(
        and(
          eq(transactions.userId, userId),
          gte(transactions.createdAt, thirtyDaysAgo),
          eq(transactions.status, "completed")
        )
      );

    const monthlyEarnings = monthlyTransactions.reduce(
      (sum, transaction) => sum + parseFloat(transaction.cashbackAmount || "0"),
      0
    );

    const totalTransactions = await db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId));

    return {
      totalEarnings: user.totalEarnings || "0",
      monthlyEarnings: monthlyEarnings.toString(),
      transactionCount: totalTransactions.length,
    };
  }
}

export const storage = new DatabaseStorage();
