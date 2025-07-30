import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Store routes
  app.get('/api/stores', async (req, res) => {
    try {
      const stores = await storage.getStores();
      res.json(stores);
    } catch (error) {
      console.error("Error fetching stores:", error);
      res.status(500).json({ message: "Failed to fetch stores" });
    }
  });

  app.get('/api/stores/featured', async (req, res) => {
    try {
      const stores = await storage.getFeaturedStores();
      res.json(stores);
    } catch (error) {
      console.error("Error fetching featured stores:", error);
      res.status(500).json({ message: "Failed to fetch featured stores" });
    }
  });

  app.get('/api/stores/:id', async (req, res) => {
    try {
      const store = await storage.getStore(req.params.id);
      if (!store) {
        return res.status(404).json({ message: "Store not found" });
      }
      res.json(store);
    } catch (error) {
      console.error("Error fetching store:", error);
      res.status(500).json({ message: "Failed to fetch store" });
    }
  });

  app.get('/api/categories', async (req, res) => {
    try {
      const categories = await storage.getStoreCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  // Transaction routes
  app.get('/api/transactions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const transactions = await storage.getUserTransactions(userId);
      res.json(transactions);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      res.status(500).json({ message: "Failed to fetch transactions" });
    }
  });

  app.post('/api/transactions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const transactionData = {
        ...req.body,
        userId,
      };
      const transaction = await storage.createTransaction(transactionData);
      
      // Update user balance if it's a cashback transaction
      if (transaction.cashbackAmount && parseFloat(transaction.cashbackAmount) > 0) {
        await storage.updateUserBalance(userId, transaction.cashbackAmount);
      }
      
      res.json(transaction);
    } catch (error) {
      console.error("Error creating transaction:", error);
      res.status(500).json({ message: "Failed to create transaction" });
    }
  });

  // Daily Stack routes
  app.get('/api/daily-stack', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const today = new Date();
      const entry = await storage.getUserDailyStackEntry(userId, today);
      res.json(entry);
    } catch (error) {
      console.error("Error fetching daily stack:", error);
      res.status(500).json({ message: "Failed to fetch daily stack" });
    }
  });

  app.post('/api/daily-stack/play', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const today = new Date();
      
      // Check if user already played today
      const existingEntry = await storage.getUserDailyStackEntry(userId, today);
      if (existingEntry) {
        return res.status(400).json({ message: "Already played today" });
      }

      // Generate random reward between $0.01 and $100
      const reward = (Math.random() * 99.99 + 0.01).toFixed(2);
      
      const entry = await storage.createDailyStackEntry({
        userId,
        date: today,
        reward,
        completed: true,
      });

      // Update user balance
      await storage.updateUserBalance(userId, reward);

      res.json(entry);
    } catch (error) {
      console.error("Error playing daily stack:", error);
      res.status(500).json({ message: "Failed to play daily stack" });
    }
  });

  // User stats routes
  app.get('/api/user/stats', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const stats = await storage.getUserEarningsStats(userId);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching user stats:", error);
      res.status(500).json({ message: "Failed to fetch user stats" });
    }
  });

  // Update user preferences
  app.patch('/api/user/preferences', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { language, currency } = req.body;
      
      await storage.upsertUser({
        id: userId,
        language,
        currency,
      });
      
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error updating user preferences:", error);
      res.status(500).json({ message: "Failed to update preferences" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
