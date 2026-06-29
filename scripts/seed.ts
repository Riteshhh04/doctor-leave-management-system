import { db } from "@/lib/db";
import { holidays, doctors } from "@/lib/db/schema";

const seedData = async () => {
  try {
    // Seed holidays
    const holidaysData = [
      { name: "New Year's Day", date: new Date("2025-01-01"), type: "national" },
      { name: "Republic Day", date: new Date("2025-01-26"), type: "national" },
      { name: "Independence Day", date: new Date("2025-08-15"), type: "national" },
      { name: "Gandhi Jayanti", date: new Date("2025-10-02"), type: "national" },
      { name: "Christmas", date: new Date("2025-12-25"), type: "national" },
    ];

    for (const holiday of holidaysData) {
      try {
        await db.insert(holidays).values(holiday);
      } catch (err) {
        // Holiday already exists, skip
      }
    }

    console.log("✓ Seed data inserted successfully");
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
