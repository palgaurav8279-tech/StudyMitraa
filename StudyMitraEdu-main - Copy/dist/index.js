// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  users;
  chapters;
  quizzes;
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    this.chapters = /* @__PURE__ */ new Map();
    this.quizzes = /* @__PURE__ */ new Map();
    this.createUser({ username: "admin", password: "admin123" });
    this.initializeSampleData();
  }
  async initializeSampleData() {
    const class6Chapters = [
      {
        classNumber: 6,
        subject: "Science",
        title: "Food: Where Does It Come From?",
        content: `This chapter explores the various sources of our food. We learn about plant and animal sources, and understand how food reaches our table.

Key Topics:

1. Plant Sources of Food
- Cereals: Rice, wheat, maize provide us with carbohydrates
- Pulses: Lentils, beans provide proteins
- Fruits and Vegetables: Provide vitamins and minerals

2. Animal Sources of Food
- Milk and dairy products
- Eggs and meat
- Honey from bees

3. Food Variety
Different regions have different food habits based on climate and availability. India has rich food diversity from Kashmir to Kerala.

Remember: A balanced diet includes food from both plant and animal sources in right proportions.`,
        order: 1
      },
      {
        classNumber: 6,
        subject: "Math",
        title: "Knowing Our Numbers",
        content: `Understanding large numbers and their place values is essential in mathematics. This chapter helps us read, write and compare large numbers.

Key Concepts:

1. Place Value System
- Ones, Tens, Hundreds, Thousands
- Lakhs and Crores in Indian system
- Understanding place value helps in arithmetic

2. Comparing Numbers
- Use of symbols: >, <, =
- Arranging numbers in ascending/descending order

3. Large Numbers in Real Life
- Population of cities and countries
- Distances between planets
- National budget figures

Practice: Try writing numbers in words and comparing them to build confidence.`,
        order: 1
      }
    ];
    const class7Chapters = [
      {
        classNumber: 7,
        subject: "Science",
        title: "Nutrition in Plants",
        content: `Plants make their own food through photosynthesis. This chapter explains how plants are self-sufficient in their nutrition.

Key Concepts:

1. Photosynthesis
- Process by which plants make food using sunlight
- Equation: CO\u2082 + H\u2082O + Sunlight \u2192 Glucose + O\u2082
- Chlorophyll captures sunlight energy

2. Nutrients Required by Plants
- Macronutrients: Nitrogen, Phosphorus, Potassium
- Micronutrients: Iron, Zinc, Copper

3. Other Modes of Nutrition
- Parasitic plants (Cuscuta)
- Insectivorous plants (Venus flytrap, Pitcher plant)
- Symbiotic relationship (Lichens)

Conclusion: Plants are primary producers in food chain and support all life on Earth.`,
        order: 1
      },
      {
        classNumber: 7,
        subject: "English",
        title: "The Squirrel",
        content: `"The Squirrel" is a beautiful poem that describes the playful nature and appearance of a squirrel.

Poem Summary:
The poem describes a grey squirrel with a question mark-like tail. The squirrel sits upright to eat nuts and loves to tease people by running up and down trees.

Literary Devices:
- Simile: Tail like a question mark
- Imagery: Visual description of the squirrel
- Personification: Squirrel's playful behavior

Key Themes:
1. Nature and wildlife
2. Observation of small creatures
3. Joy in simple things

Activity: Observe animals around you and write a short description using similar literary devices.`,
        order: 1
      }
    ];
    for (const chapterData of [...class6Chapters, ...class7Chapters]) {
      await this.createChapter(chapterData);
    }
    const sampleQuizzes = [
      {
        classNumber: 6,
        subject: "Science",
        title: "Food Sources Quiz",
        featured: true,
        questions: [
          {
            question: "Which of the following is a plant source of protein?",
            options: ["Milk", "Pulses", "Eggs", "Fish"],
            correctAnswer: 1
          },
          {
            question: "What do cereals mainly provide in our diet?",
            options: ["Proteins", "Carbohydrates", "Fats", "Vitamins"],
            correctAnswer: 1
          },
          {
            question: "Which food item comes from animals?",
            options: ["Rice", "Honey", "Wheat", "Vegetables"],
            correctAnswer: 1
          }
        ]
      },
      {
        classNumber: 6,
        subject: "Math",
        title: "Place Value Quiz",
        featured: false,
        questions: [
          {
            question: "What is the place value of 5 in 45,632?",
            options: ["5", "50", "500", "5000"],
            correctAnswer: 3
          },
          {
            question: "Which is the largest number?",
            options: ["89,456", "98,456", "89,564", "98,645"],
            correctAnswer: 3
          },
          {
            question: "1 lakh = ?",
            options: ["10,000", "100,000", "1,000,000", "10,000,000"],
            correctAnswer: 1
          }
        ]
      },
      {
        classNumber: 7,
        subject: "Science",
        title: "Photosynthesis Quiz",
        featured: true,
        questions: [
          {
            question: "Which gas is released during photosynthesis?",
            options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
            correctAnswer: 1
          },
          {
            question: "What gives plants their green color?",
            options: ["Chlorophyll", "Carotene", "Xanthophyll", "Anthocyanin"],
            correctAnswer: 0
          },
          {
            question: "Which of these is an insectivorous plant?",
            options: ["Cuscuta", "Mango", "Pitcher plant", "Banyan"],
            correctAnswer: 2
          }
        ]
      }
    ];
    for (const quizData of sampleQuizzes) {
      await this.createQuiz(quizData);
    }
  }
  // User methods
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByUsername(username) {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }
  async createUser(insertUser) {
    const id = randomUUID();
    const user = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  // Chapter methods
  async getAllChapters() {
    return Array.from(this.chapters.values()).sort((a, b) => {
      if (a.classNumber !== b.classNumber) return a.classNumber - b.classNumber;
      if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
      return a.order - b.order;
    });
  }
  async getChaptersByClass(classNumber) {
    return Array.from(this.chapters.values()).filter((ch) => ch.classNumber === classNumber).sort((a, b) => {
      if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
      return a.order - b.order;
    });
  }
  async getChapter(id) {
    return this.chapters.get(id);
  }
  async getRecentChapters(limit = 6) {
    return Array.from(this.chapters.values()).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).slice(0, limit);
  }
  async createChapter(insertChapter) {
    const id = randomUUID();
    const chapter = {
      ...insertChapter,
      id,
      updatedAt: /* @__PURE__ */ new Date(),
      order: insertChapter.order ?? 0
      // Ensure 'order' is always a number
    };
    this.chapters.set(id, chapter);
    return chapter;
  }
  async deleteChapter(id) {
    return this.chapters.delete(id);
  }
  // Quiz methods
  async getAllQuizzes() {
    return Array.from(this.quizzes.values()).sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }
  async getQuiz(id) {
    return this.quizzes.get(id);
  }
  async createQuiz(insertQuiz) {
    const id = randomUUID();
    const quiz = {
      ...insertQuiz,
      id,
      createdAt: /* @__PURE__ */ new Date(),
      questions: insertQuiz.questions,
      featured: insertQuiz.featured ?? false
      // Ensure 'featured' is always a boolean
    };
    this.quizzes.set(id, quiz);
    return quiz;
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull()
});
var insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true
});
var chapters = pgTable("chapters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  classNumber: integer("class_number").notNull(),
  // 6, 7, 8, or 9
  subject: text("subject").notNull(),
  // Science, Math, English, Social Science
  title: text("title").notNull(),
  content: text("content").notNull(),
  order: integer("order").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var insertChapterSchema = createInsertSchema(chapters).omit({
  id: true,
  updatedAt: true
});
var quizzes = pgTable("quizzes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  classNumber: integer("class_number").notNull(),
  subject: text("subject").notNull(),
  title: text("title").notNull(),
  questions: jsonb("questions").notNull().$type(),
  featured: boolean("featured").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var insertQuizSchema = createInsertSchema(quizzes).omit({
  id: true,
  createdAt: true
});

// server/routes.ts
import { z } from "zod";
async function registerRoutes(app2) {
  app2.get("/api/chapters", async (_req, res) => {
    try {
      const chapters2 = await storage.getAllChapters();
      res.json(chapters2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch chapters" });
    }
  });
  app2.get("/api/chapters/recent", async (_req, res) => {
    try {
      const chapters2 = await storage.getRecentChapters(6);
      res.json(chapters2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch recent chapters" });
    }
  });
  app2.get("/api/chapters/:id", async (req, res) => {
    try {
      const chapter = await storage.getChapter(req.params.id);
      if (!chapter) {
        return res.status(404).json({ message: "Chapter not found" });
      }
      res.json(chapter);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch chapter" });
    }
  });
  app2.post("/api/chapters", async (req, res) => {
    try {
      const validatedData = insertChapterSchema.parse(req.body);
      const chapter = await storage.createChapter(validatedData);
      res.status(201).json(chapter);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid chapter data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create chapter" });
    }
  });
  app2.delete("/api/chapters/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteChapter(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Chapter not found" });
      }
      res.json({ message: "Chapter deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete chapter" });
    }
  });
  app2.get("/api/quizzes", async (_req, res) => {
    try {
      const quizzes2 = await storage.getAllQuizzes();
      res.json(quizzes2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quizzes" });
    }
  });
  app2.get("/api/quizzes/:id", async (req, res) => {
    try {
      const quiz = await storage.getQuiz(req.params.id);
      if (!quiz) {
        return res.status(404).json({ message: "Quiz not found" });
      }
      res.json(quiz);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quiz" });
    }
  });
  app2.post("/api/quizzes", async (req, res) => {
    try {
      const validatedData = insertQuizSchema.parse(req.body);
      const quiz = await storage.createQuiz(validatedData);
      res.status(201).json(quiz);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid quiz data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create quiz" });
    }
  });
  app2.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
      }
      const user = await storage.getUserByUsername(username);
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      res.json({ message: "Login successful", user: { id: user.id, username: user.username } });
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      ),
      await import("@replit/vite-plugin-dev-banner").then(
        (m) => m.devBanner()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    port: 3e3,
    fs: {
      strict: true,
      deny: ["**/.*"]
    },
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
        rewrite: (path3) => path3.replace(/^\/api/, "")
      }
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "localhost",
    // Changed from 0.0.0.0 to localhost
    reusePort: true
  }, () => {
    log(`serving on http://localhost:${port}`);
  });
})();
