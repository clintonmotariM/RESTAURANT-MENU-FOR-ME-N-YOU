import { getDb } from "../api/queries/connection";
import {
  locations, tables, categories, menuItems,
  itemSizeOptions, itemModifiers, staff,
  kitchenStations, kdsSettings, systemSettings,
} from "./schema";

const LOC = "loc-001-the-hive-nairobi";

async function seed() {
  const db = getDb();

  // 1. Location
  await db.insert(locations).values({
    id: LOC, name: "The Hive - Nairobi",
    address: "123 Kimathi Street, Nairobi CBD, Kenya",
    phone: "+254 712 345 678", email: "hello@thehive.co.ke",
    taxRate: "16.00", currency: "KES", timezone: "Africa/Nairobi", isActive: true,
  });
  console.log("1. Location");

  // 2. Tables (batch)
  await db.insert(tables).values([
    { id: "tbl-01", locationId: LOC, tableNumber: "T1", tableName: "Honeycomb 1", wifiSsid: "TheHive-Guest", wifiPassword: "SweetTreats2024", capacity: 4, status: "available", isActive: true },
    { id: "tbl-02", locationId: LOC, tableNumber: "T2", tableName: "Honeycomb 2", wifiSsid: "TheHive-Guest", wifiPassword: "SweetTreats2024", capacity: 4, status: "available", isActive: true },
    { id: "tbl-03", locationId: LOC, tableNumber: "T3", tableName: "Garden View", wifiSsid: "TheHive-Guest", wifiPassword: "SweetTreats2024", capacity: 4, status: "available", isActive: true },
    { id: "tbl-04", locationId: LOC, tableNumber: "T4", tableName: "Window Seat", wifiSsid: "TheHive-Guest", wifiPassword: "SweetTreats2024", capacity: 4, status: "available", isActive: true },
    { id: "tbl-05", locationId: LOC, tableNumber: "T5", tableName: "Corner Nook", wifiSsid: "TheHive-Guest", wifiPassword: "SweetTreats2024", capacity: 4, status: "available", isActive: true },
    { id: "tbl-06", locationId: LOC, tableNumber: "T6", tableName: "Family Booth", wifiSsid: "TheHive-Guest", wifiPassword: "SweetTreats2024", capacity: 6, status: "available", isActive: true },
    { id: "tbl-07", locationId: LOC, tableNumber: "T7", tableName: "Chef's Table", wifiSsid: "TheHive-Guest", wifiPassword: "SweetTreats2024", capacity: 2, status: "available", isActive: true },
    { id: "tbl-08", locationId: LOC, tableNumber: "T8", tableName: "Outdoor Patio", wifiSsid: "TheHive-Guest", wifiPassword: "SweetTreats2024", capacity: 8, status: "available", isActive: true },
  ]);
  console.log("2. Tables");

  // 3. Categories (batch)
  await db.insert(categories).values([
    { id: "cat-cakes", locationId: LOC, name: "Cakes", swahiliName: "Keki", icon: "🎂", badgeText: "Top Rated ⭐", description: "Layered dreams baked daily — Black Forest, Lemon Drizzle, and Chocolate Fudge fresh every morning.", filterTags: JSON.stringify(["All", "Chocolate", "Fruit", "Vegan"]), displayOrder: 1, isActive: true },
    { id: "cat-breads", locationId: LOC, name: "Breads", swahiliName: "Mikate", icon: "🍞", badgeText: "Mkate wa Leo 🌅", description: "Warm from the oven. Sourdough loaves, hand-rolled chapati, and coconut mandazi every morning.", filterTags: JSON.stringify(["All", "Sourdough", "Flatbread", "Sweet"]), displayOrder: 2, isActive: true },
    { id: "cat-pastries", locationId: LOC, name: "Pastries", swahiliName: "Mikate ya Siagi", icon: "🥐", badgeText: "Mchezo wa Nyumbani 🏆", description: "Buttery, flaky layers that shatter at first bite. Pure Parisian craft right here in Nairobi.", filterTags: JSON.stringify(["All", "Laminated", "Filled", "Soft"]), displayOrder: 3, isActive: true },
  ]);
  console.log("3. Categories");

  // 4. Menu Items (batch)
  await db.insert(menuItems).values([
    { id: "mi-c1", categoryId: "cat-cakes", name: "Black Forest Slice", swahiliName: "Msitu Mweusi", price: "450", emoji: "🎂", badge: "Chef's Special", dietaryTags: JSON.stringify(["Contains Dairy", "Contains Gluten"]), station: "Pastry", prepTimeMins: 5, description: "Dark chocolate layers with morello cherries & fresh cream.", displayOrder: 1, isActive: true },
    { id: "mi-c2", categoryId: "cat-cakes", name: "Lemon Drizzle", swahiliName: "Limao Tamu", price: "380", emoji: "🍋", badge: "Fresh Batch", dietaryTags: JSON.stringify(["Vegetarian"]), station: "Pastry", prepTimeMins: 3, description: "Zesty lemon sponge with a crystallised citrus glaze.", displayOrder: 2, isActive: true },
    { id: "mi-c3", categoryId: "cat-cakes", name: "Chocolate Fudge", swahiliName: "Chokoleti Tamu", price: "500", emoji: "🍫", badge: "Chef's Special", dietaryTags: JSON.stringify(["Contains Dairy"]), station: "Pastry", prepTimeMins: 5, description: "Triple chocolate ganache with a salted caramel core.", displayOrder: 3, isActive: true },
    { id: "mi-c4", categoryId: "cat-cakes", name: "Coconut Vegan", swahiliName: "Keki ya Nazi", price: "420", emoji: "🥥", badge: "Fresh Batch", dietaryTags: JSON.stringify(["Vegan", "Gluten Free"]), station: "Pastry", prepTimeMins: 3, description: "Light coconut sponge with mango cream — 100% plant-based.", displayOrder: 4, isActive: true },
    { id: "mi-b1", categoryId: "cat-breads", name: "Sourdough Loaf", swahiliName: "Mkate Chachu", price: "280", emoji: "🍞", badge: "Fresh Batch", dietaryTags: JSON.stringify(["Vegan"]), station: "Bakery", prepTimeMins: 2, description: "48-hour fermented sourdough with a crackling artisan crust.", displayOrder: 1, isActive: true },
    { id: "mi-b2", categoryId: "cat-breads", name: "Chapati (12 pcs)", swahiliName: "Chapati Mbili Mbili", price: "200", emoji: "🫓", badge: "Chef's Special", dietaryTags: JSON.stringify(["Vegetarian"]), station: "Bakery", prepTimeMins: 5, description: "Soft layered chapati hand-rolled with pure ghee.", displayOrder: 2, isActive: true },
    { id: "mi-b3", categoryId: "cat-breads", name: "Mandazi (6 pcs)", swahiliName: "Maandazi Matamu", price: "150", emoji: "🍩", badge: "Fresh Batch", dietaryTags: JSON.stringify(["Vegetarian"]), station: "Bakery", prepTimeMins: 3, description: "Coconut-spiced East African doughnuts, golden-fried to perfection.", displayOrder: 3, isActive: true },
    { id: "mi-p1", categoryId: "cat-pastries", name: "Butter Croissant", swahiliName: "Kroisani ya Siagi", price: "320", emoji: "🥐", badge: "Chef's Special", dietaryTags: JSON.stringify(["Contains Dairy"]), station: "Pastry", prepTimeMins: 2, description: "72-hour laminated dough — 27 buttery, feather-light layers.", displayOrder: 1, isActive: true },
    { id: "mi-p2", categoryId: "cat-pastries", name: "Pain au Chocolat", swahiliName: "Mkate Chokoleti", price: "350", emoji: "🍫", badge: "Fresh Batch", dietaryTags: JSON.stringify(["Contains Dairy"]), station: "Pastry", prepTimeMins: 2, description: "Dark Valrhona chocolate encased in crisp, golden pastry.", displayOrder: 2, isActive: true },
    { id: "mi-p3", categoryId: "cat-pastries", name: "Cinnamon Roll", swahiliName: "Mkate wa Dalasini", price: "290", emoji: "🌀", badge: "Chef's Special", dietaryTags: JSON.stringify(["Contains Dairy"]), station: "Pastry", prepTimeMins: 3, description: "Pillowy soft with cream cheese frosting & a deep cinnamon swirl.", displayOrder: 3, isActive: true },
  ]);
  console.log("4. Menu items");

  // 5. Size Options (batch)
  await db.insert(itemSizeOptions).values([
    { id: "iso-c1-slice", menuItemId: "mi-c1", name: "Slice", swahiliName: "Kipande", priceMultiplier: "1.00", isDefault: true },
    { id: "iso-c1-half", menuItemId: "mi-c1", name: "Half Cake", swahiliName: "Nusu Keki", priceMultiplier: "2.50" },
    { id: "iso-c1-full", menuItemId: "mi-c1", name: "Full Cake", swahiliName: "Keki Kamili", priceMultiplier: "4.50" },
    { id: "iso-c2-slice", menuItemId: "mi-c2", name: "Slice", swahiliName: "Kipande", priceMultiplier: "1.00", isDefault: true },
    { id: "iso-c2-half", menuItemId: "mi-c2", name: "Half", swahiliName: "Nusu", priceMultiplier: "2.40" },
    { id: "iso-c2-whole", menuItemId: "mi-c2", name: "Whole", swahiliName: "Kamili", priceMultiplier: "4.20" },
    { id: "iso-c3-slice", menuItemId: "mi-c3", name: "Slice", swahiliName: "Kipande", priceMultiplier: "1.00", isDefault: true },
    { id: "iso-c3-6in", menuItemId: "mi-c3", name: "6-inch", swahiliName: "Inchi 6", priceMultiplier: "2.80" },
    { id: "iso-c3-8in", menuItemId: "mi-c3", name: "8-inch", swahiliName: "Inchi 8", priceMultiplier: "4.50" },
    { id: "iso-c4-slice", menuItemId: "mi-c4", name: "Slice", swahiliName: "Kipande", priceMultiplier: "1.00", isDefault: true },
    { id: "iso-c4-half", menuItemId: "mi-c4", name: "Half", swahiliName: "Nusu", priceMultiplier: "2.30" },
    { id: "iso-c4-whole", menuItemId: "mi-c4", name: "Whole", swahiliName: "Kamili", priceMultiplier: "4.00" },
    { id: "iso-b1-half", menuItemId: "mi-b1", name: "Half", swahiliName: "Nusu", priceMultiplier: "0.60", isDefault: true },
    { id: "iso-b1-full", menuItemId: "mi-b1", name: "Full", swahiliName: "Kamili", priceMultiplier: "1.00" },
    { id: "iso-b1-sliced", menuItemId: "mi-b1", name: "Sliced", swahiliName: "Imekatwa", priceMultiplier: "1.10" },
    { id: "iso-b2-6", menuItemId: "mi-b2", name: "6 pcs", swahiliName: "Mfululizo 6", priceMultiplier: "0.50", isDefault: true },
    { id: "iso-b2-12", menuItemId: "mi-b2", name: "12 pcs", swahiliName: "Mfululizo 12", priceMultiplier: "1.00" },
    { id: "iso-b2-24", menuItemId: "mi-b2", name: "24 pcs", swahiliName: "Mfululizo 24", priceMultiplier: "1.80" },
    { id: "iso-b3-6", menuItemId: "mi-b3", name: "6 pcs", swahiliName: "Mfululizo 6", priceMultiplier: "1.00", isDefault: true },
    { id: "iso-b3-12", menuItemId: "mi-b3", name: "12 pcs", swahiliName: "Mfululizo 12", priceMultiplier: "1.80" },
    { id: "iso-p1-single", menuItemId: "mi-p1", name: "Single", swahiliName: "Moja", priceMultiplier: "1.00", isDefault: true },
    { id: "iso-p1-twin", menuItemId: "mi-p1", name: "Twin Pack", swahiliName: "Jozi", priceMultiplier: "1.80" },
    { id: "iso-p1-box6", menuItemId: "mi-p1", name: "Box of 6", swahiliName: "Kisanduku cha 6", priceMultiplier: "4.80" },
    { id: "iso-p2-single", menuItemId: "mi-p2", name: "Single", swahiliName: "Moja", priceMultiplier: "1.00", isDefault: true },
    { id: "iso-p2-twin", menuItemId: "mi-p2", name: "Twin Pack", swahiliName: "Jozi", priceMultiplier: "1.80" },
    { id: "iso-p2-box4", menuItemId: "mi-p2", name: "Box of 4", swahiliName: "Kisanduku cha 4", priceMultiplier: "3.40" },
    { id: "iso-p3-single", menuItemId: "mi-p3", name: "Single", swahiliName: "Moja", priceMultiplier: "1.00", isDefault: true },
    { id: "iso-p3-box4", menuItemId: "mi-p3", name: "Box of 4", swahiliName: "Kisanduku cha 4", priceMultiplier: "3.40" },
    { id: "iso-p3-box8", menuItemId: "mi-p3", name: "Box of 8", swahiliName: "Kisanduku cha 8", priceMultiplier: "6.00" },
  ]);
  console.log("5. Size options");

  // 6. Modifiers (batch)
  await db.insert(itemModifiers).values([
    { id: "im-c1-ec", menuItemId: "mi-c1", name: "Extra Cream", priceAdjustment: "50", isDefault: false },
    { id: "im-c1-gf", menuItemId: "mi-c1", name: "Gluten Free", priceAdjustment: "30", isDefault: false },
    { id: "im-c1-ls", menuItemId: "mi-c1", name: "Less Sugar", priceAdjustment: "0", isDefault: false },
    { id: "im-c2-ei", menuItemId: "mi-c2", name: "Extra Icing", priceAdjustment: "40", isDefault: false },
    { id: "im-c2-ve", menuItemId: "mi-c2", name: "Vegan", priceAdjustment: "20", isDefault: false },
    { id: "im-c2-ab", menuItemId: "mi-c2", name: "Add Berries", priceAdjustment: "60", isDefault: false },
    { id: "im-c3-ef", menuItemId: "mi-c3", name: "Extra Fudge", priceAdjustment: "50", isDefault: false },
    { id: "im-c3-sc", menuItemId: "mi-c3", name: "Salted Caramel", priceAdjustment: "40", isDefault: false },
    { id: "im-c3-nf", menuItemId: "mi-c3", name: "Nut-Free", priceAdjustment: "0", isDefault: false },
    { id: "im-c4-em", menuItemId: "mi-c4", name: "Extra Mango", priceAdjustment: "50", isDefault: false },
    { id: "im-c4-tc", menuItemId: "mi-c4", name: "Toasted Coconut", priceAdjustment: "30", isDefault: false },
    { id: "im-c4-ls", menuItemId: "mi-c4", name: "Less Sweet", priceAdjustment: "0", isDefault: false },
    { id: "im-b1-se", menuItemId: "mi-b1", name: "Seeded", priceAdjustment: "20", isDefault: false },
    { id: "im-b1-ww", menuItemId: "mi-b1", name: "Whole Wheat", priceAdjustment: "10", isDefault: false },
    { id: "im-b1-ec", menuItemId: "mi-b1", name: "Extra Crust", priceAdjustment: "0", isDefault: false },
    { id: "im-b2-eg", menuItemId: "mi-b2", name: "Extra Ghee", priceAdjustment: "20", isDefault: false },
    { id: "im-b2-ww", menuItemId: "mi-b2", name: "Whole Wheat", priceAdjustment: "15", isDefault: false },
    { id: "im-b2-tc", menuItemId: "mi-b2", name: "Thin Crust", priceAdjustment: "0", isDefault: false },
    { id: "im-b3-ec", menuItemId: "mi-b3", name: "Extra Coconut", priceAdjustment: "15", isDefault: false },
    { id: "im-b3-cs", menuItemId: "mi-b3", name: "Cinnamon Sugar", priceAdjustment: "10", isDefault: false },
    { id: "im-b3-pl", menuItemId: "mi-b3", name: "Plain", priceAdjustment: "0", isDefault: false },
    { id: "im-p1-pl", menuItemId: "mi-p1", name: "Plain", priceAdjustment: "0", isDefault: false },
    { id: "im-p1-af", menuItemId: "mi-p1", name: "Almond Filled", priceAdjustment: "40", isDefault: false },
    { id: "im-p1-hc", menuItemId: "mi-p1", name: "Ham & Cheese", priceAdjustment: "60", isDefault: false },
    { id: "im-p2-dc", menuItemId: "mi-p2", name: "Dark Choc", priceAdjustment: "0", isDefault: false },
    { id: "im-p2-mc", menuItemId: "mi-p2", name: "Milk Choc", priceAdjustment: "0", isDefault: false },
    { id: "im-p2-wc", menuItemId: "mi-p2", name: "White Choc", priceAdjustment: "0", isDefault: false },
    { id: "im-p3-ef", menuItemId: "mi-p3", name: "Extra Frosting", priceAdjustment: "30", isDefault: false },
    { id: "im-p3-pn", menuItemId: "mi-p3", name: "Pecan Nuts", priceAdjustment: "40", isDefault: false },
    { id: "im-p3-rf", menuItemId: "mi-p3", name: "Raisin-Free", priceAdjustment: "0", isDefault: false },
  ]);
  console.log("6. Modifiers");

  // 7. Staff (batch)
  await db.insert(staff).values([
    { id: "staff-w1", locationId: LOC, fullName: "James Mwangi", pinHash: "1234", role: "waiter", avatarInitial: "JM", avatarColor: "#FFB800", isActive: true, defaultShiftStart: "10:00:00", defaultShiftEnd: "18:00:00", hourlyRate: "250" },
    { id: "staff-w2", locationId: LOC, fullName: "Grace Wanjiru", pinHash: "2345", role: "waiter", avatarInitial: "GW", avatarColor: "#4ECDC4", isActive: true, defaultShiftStart: "10:00:00", defaultShiftEnd: "18:00:00", hourlyRate: "250" },
    { id: "staff-k1", locationId: LOC, fullName: "Peter Ochieng", pinHash: "3456", role: "kitchen", avatarInitial: "PO", avatarColor: "#FF6B35", isActive: true, defaultShiftStart: "10:00:00", defaultShiftEnd: "18:00:00", hourlyRate: "300" },
    { id: "staff-k2", locationId: LOC, fullName: "Amina Hassan", pinHash: "4567", role: "kitchen", avatarInitial: "AH", avatarColor: "#C41E3A", isActive: true, defaultShiftStart: "10:00:00", defaultShiftEnd: "18:00:00", hourlyRate: "300" },
    { id: "staff-m1", locationId: LOC, fullName: "David Kimani", pinHash: "9999", role: "manager", avatarInitial: "DK", avatarColor: "#3D2817", isActive: true, defaultShiftStart: "08:00:00", defaultShiftEnd: "18:00:00", hourlyRate: "500" },
  ]);
  console.log("7. Staff");

  // 8. Kitchen Stations (batch)
  await db.insert(kitchenStations).values([
    { id: "ks-all", locationId: LOC, name: "all", displayName: "All Stations", icon: "🍽️", color: "#FFB800", isActive: true },
    { id: "ks-pastry", locationId: LOC, name: "pastry", displayName: "Pastry", icon: "🎂", color: "#FF9500", isActive: true },
    { id: "ks-icecream", locationId: LOC, name: "ice_cream", displayName: "Ice Cream", icon: "🍨", color: "#4ECDC4", isActive: true },
    { id: "ks-bakery", locationId: LOC, name: "bakery", displayName: "Bakery", icon: "🍞", color: "#C41E3A", isActive: true },
    { id: "ks-drinks", locationId: LOC, name: "drinks", displayName: "Drinks", icon: "☕", color: "#3D2817", isActive: true },
  ]);
  console.log("8. Kitchen stations");

  // 9. KDS Settings
  await db.insert(kdsSettings).values({
    id: "kds-default", locationId: LOC, soundEnabled: true, staleAlertThresholdMins: 10,
    urgentAlertThresholdMins: 15, autoAcceptOrders: false, queuePenaltyMultiplier: "0.80", basePrepBufferMins: 2,
  });
  console.log("9. KDS settings");

  // 10. System Settings (batch)
  await db.insert(systemSettings).values([
    { id: "ss-tax", locationId: LOC, category: "tax", key: "vat_rate", value: JSON.stringify("16"), description: "VAT rate percentage" },
    { id: "ss-curr", locationId: LOC, category: "general", key: "currency", value: JSON.stringify("KES"), description: "Default currency" },
    { id: "ss-mpesa", locationId: LOC, category: "mpesa", key: "enabled", value: JSON.stringify("true"), description: "M-Pesa payments enabled" },
  ]);
  console.log("10. System settings");

  console.log("\nSeed complete! The Hive is ready.");
}

seed().catch(console.error);
