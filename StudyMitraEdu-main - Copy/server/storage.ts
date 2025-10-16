import { type User, type InsertUser, type Chapter, type InsertChapter, type Quiz, type InsertQuiz, type QuizQuestion } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Chapter methods
  getAllChapters(): Promise<Chapter[]>;
  getChaptersByClass(classNumber: number): Promise<Chapter[]>;
  getChapter(id: string): Promise<Chapter | undefined>;
  getRecentChapters(limit: number): Promise<Chapter[]>;
  createChapter(chapter: InsertChapter): Promise<Chapter>;
  deleteChapter(id: string): Promise<boolean>;

  // Quiz methods
  getAllQuizzes(): Promise<Quiz[]>;
  getQuiz(id: string): Promise<Quiz | undefined>;
  createQuiz(quiz: InsertQuiz): Promise<Quiz>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private chapters: Map<string, Chapter>;
  private quizzes: Map<string, Quiz>;

  constructor() {
    this.users = new Map();
    this.chapters = new Map();
    this.quizzes = new Map();

    // Create default admin user
    this.createUser({ username: "admin", password: "admin123" });

    // Add sample data
    this.initializeSampleData();
  }

  private async initializeSampleData() {
    // Sample chapters for Class 6
    const class6Chapters = [
      {
        classNumber: 6,
        subject: "Science",
        title: "Food: Where Does It Come From?",
        content: `This chapter explores the various sources of our food. We learn about plant and animal sources, and understand how food reaches our table.\n\nKey Topics:\n\n1. Plant Sources of Food\n- Cereals: Rice, wheat, maize provide us with carbohydrates\n- Pulses: Lentils, beans provide proteins\n- Fruits and Vegetables: Provide vitamins and minerals\n\n2. Animal Sources of Food\n- Milk and dairy products\n- Eggs and meat\n- Honey from bees\n\n3. Food Variety\nDifferent regions have different food habits based on climate and availability. India has rich food diversity from Kashmir to Kerala.\n\nRemember: A balanced diet includes food from both plant and animal sources in right proportions.`,
        order: 1,
      },
      {
        classNumber: 6,
        subject: "Math",
        title: "Knowing Our Numbers",
        content: `Understanding large numbers and their place values is essential in mathematics. This chapter helps us read, write and compare large numbers.\n\nKey Concepts:\n\n1. Place Value System\n- Ones, Tens, Hundreds, Thousands\n- Lakhs and Crores in Indian system\n- Understanding place value helps in arithmetic\n\n2. Comparing Numbers\n- Use of symbols: >, <, =\n- Arranging numbers in ascending/descending order\n\n3. Large Numbers in Real Life\n- Population of cities and countries\n- Distances between planets\n- National budget figures\n\nPractice: Try writing numbers in words and comparing them to build confidence.`,
        order: 1,
      },
    ];

    // Sample chapters for Class 7
    const class7Chapters = [
      {
        classNumber: 7,
        subject: "Science",
        title: "Nutrition in Plants",
        content: `Plants make their own food through photosynthesis. This chapter explains how plants are self-sufficient in their nutrition.\n\nKey Concepts:\n\n1. Photosynthesis\n- Process by which plants make food using sunlight\n- Equation: CO₂ + H₂O + Sunlight → Glucose + O₂\n- Chlorophyll captures sunlight energy\n\n2. Nutrients Required by Plants\n- Macronutrients: Nitrogen, Phosphorus, Potassium\n- Micronutrients: Iron, Zinc, Copper\n\n3. Other Modes of Nutrition\n- Parasitic plants (Cuscuta)\n- Insectivorous plants (Venus flytrap, Pitcher plant)\n- Symbiotic relationship (Lichens)\n\nConclusion: Plants are primary producers in food chain and support all life on Earth.`,
        order: 1,
      },
      {
        classNumber: 7,
        subject: "English",
        title: "The Squirrel",
        content: `"The Squirrel" is a beautiful poem that describes the playful nature and appearance of a squirrel.\n\nPoem Summary:\nThe poem describes a grey squirrel with a question mark-like tail. The squirrel sits upright to eat nuts and loves to tease people by running up and down trees.\n\nLiterary Devices:\n- Simile: Tail like a question mark\n- Imagery: Visual description of the squirrel\n- Personification: Squirrel's playful behavior\n\nKey Themes:\n1. Nature and wildlife\n2. Observation of small creatures\n3. Joy in simple things\n\nActivity: Observe animals around you and write a short description using similar literary devices.`,
        order: 1,
      },
    ];

    // Add all sample chapters
    for (const chapterData of [...class6Chapters, ...class7Chapters]) {
      await this.createChapter(chapterData);
    }

    // Sample quizzes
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
            correctAnswer: 1,
          },
          {
            question: "What do cereals mainly provide in our diet?",
            options: ["Proteins", "Carbohydrates", "Fats", "Vitamins"],
            correctAnswer: 1,
          },
          {
            question: "Which food item comes from animals?",
            options: ["Rice", "Honey", "Wheat", "Vegetables"],
            correctAnswer: 1,
          },
        ],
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
            correctAnswer: 3,
          },
          {
            question: "Which is the largest number?",
            options: ["89,456", "98,456", "89,564", "98,645"],
            correctAnswer: 3,
          },
          {
            question: "1 lakh = ?",
            options: ["10,000", "100,000", "1,000,000", "10,000,000"],
            correctAnswer: 1,
          },
        ],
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
            correctAnswer: 1,
          },
          {
            question: "What gives plants their green color?",
            options: ["Chlorophyll", "Carotene", "Xanthophyll", "Anthocyanin"],
            correctAnswer: 0,
          },
          {
            question: "Which of these is an insectivorous plant?",
            options: ["Cuscuta", "Mango", "Pitcher plant", "Banyan"],
            correctAnswer: 2,
          },
        ],
      },
    ];

    for (const quizData of sampleQuizzes) {
      await this.createQuiz(quizData);
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Chapter methods
  async getAllChapters(): Promise<Chapter[]> {
    return Array.from(this.chapters.values()).sort((a, b) => {
      if (a.classNumber !== b.classNumber) return a.classNumber - b.classNumber;
      if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
      return a.order - b.order;
    });
  }

  async getChaptersByClass(classNumber: number): Promise<Chapter[]> {
    return Array.from(this.chapters.values())
      .filter((ch) => ch.classNumber === classNumber)
      .sort((a, b) => {
        if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
        return a.order - b.order;
      });
  }

  async getChapter(id: string): Promise<Chapter | undefined> {
    return this.chapters.get(id);
  }

  async getRecentChapters(limit: number = 6): Promise<Chapter[]> {
    return Array.from(this.chapters.values())
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, limit);
  }

  async createChapter(insertChapter: InsertChapter): Promise<Chapter> {
    const id = randomUUID();
    const chapter: Chapter = {
      ...insertChapter,
      id,
      updatedAt: new Date(),
      order: insertChapter.order ?? 0, // Ensure 'order' is always a number
    };
    this.chapters.set(id, chapter);
    return chapter;
  }

  async deleteChapter(id: string): Promise<boolean> {
    return this.chapters.delete(id);
  }

  // Quiz methods
  async getAllQuizzes(): Promise<Quiz[]> {
    return Array.from(this.quizzes.values()).sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }

  async getQuiz(id: string): Promise<Quiz | undefined> {
    return this.quizzes.get(id);
  }

  async createQuiz(insertQuiz: InsertQuiz): Promise<Quiz> {
    const id = randomUUID();
    const quiz: Quiz = {
      ...insertQuiz,
      id,
      createdAt: new Date(),
      questions: insertQuiz.questions as QuizQuestion[],
      featured: insertQuiz.featured ?? false, // Ensure 'featured' is always a boolean
    };
    this.quizzes.set(id, quiz);
    return quiz;
  }
}

export const storage = new MemStorage();
