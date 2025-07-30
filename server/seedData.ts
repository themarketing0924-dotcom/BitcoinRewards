import { db } from "./db";
import { storeCategories, stores, achievements } from "@shared/schema";

export async function seedDatabase() {
  try {
    console.log("Seeding database...");

    // Seed store categories
    const categories = [
      { name: "Fashion & Clothing", nameKo: "패션 및 의류", nameEs: "Moda y Ropa", nameFr: "Mode et Vêtements", nameDe: "Mode & Kleidung", nameJa: "ファッション・服装", nameZh: "时尚服装", namePt: "Moda e Vestuário", nameRu: "Мода и Одежда", nameAr: "الأزياء والملابس", nameIt: "Moda e Abbigliamento", nameNl: "Mode & Kleding" },
      { name: "Electronics", nameKo: "전자제품", nameEs: "Electrónicos", nameFr: "Électronique", nameDe: "Elektronik", nameJa: "電子機器", nameZh: "电子产品", namePt: "Eletrônicos", nameRu: "Электроника", nameAr: "الإلكترونيات", nameIt: "Elettronica", nameNl: "Elektronica" },
      { name: "Home & Garden", nameKo: "홈 및 정원", nameEs: "Hogar y Jardín", nameFr: "Maison et Jardin", nameDe: "Haus & Garten", nameJa: "ホーム・ガーデン", nameZh: "家居园艺", namePt: "Casa e Jardim", nameRu: "Дом и Сад", nameAr: "المنزل والحديقة", nameIt: "Casa e Giardino", nameNl: "Huis & Tuin" },
      { name: "Beauty & Health", nameKo: "뷰티 및 건강", nameEs: "Belleza y Salud", nameFr: "Beauté et Santé", nameDe: "Schönheit & Gesundheit", nameJa: "美容・健康", nameZh: "美容健康", namePt: "Beleza e Saúde", nameRu: "Красота и Здоровье", nameAr: "الجمال والصحة", nameIt: "Bellezza e Salute", nameNl: "Schoonheid & Gezondheid" },
      { name: "Travel", nameKo: "여행", nameEs: "Viajes", nameFr: "Voyage", nameDe: "Reisen", nameJa: "旅行", nameZh: "旅行", namePt: "Viagem", nameRu: "Путешествия", nameAr: "السفر", nameIt: "Viaggi", nameNl: "Reizen" },
      { name: "Food & Dining", nameKo: "음식 및 식당", nameEs: "Comida y Restaurantes", nameFr: "Nourriture et Restaurants", nameDe: "Essen & Restaurants", nameJa: "食事・レストラン", nameZh: "餐饮美食", namePt: "Comida e Restaurantes", nameRu: "Еда и Рестораны", nameAr: "الطعام والمطاعم", nameIt: "Cibo e Ristoranti", nameNl: "Eten & Restaurants" },
      { name: "Entertainment", nameKo: "엔터테인먼트", nameEs: "Entretenimiento", nameFr: "Divertissement", nameDe: "Unterhaltung", nameJa: "エンターテイメント", nameZh: "娱乐", namePt: "Entretenimento", nameRu: "Развлечения", nameAr: "الترفيه", nameIt: "Intrattenimento", nameNl: "Entertainment" },
      { name: "Sports & Outdoor", nameKo: "스포츠 및 아웃도어", nameEs: "Deportes y Aire Libre", nameFr: "Sports et Plein Air", nameDe: "Sport & Outdoor", nameJa: "スポーツ・アウトドア", nameZh: "运动户外", namePt: "Esportes e Ar Livre", nameRu: "Спорт и Отдых", nameAr: "الرياضة والهواء الطلق", nameIt: "Sport e Outdoor", nameNl: "Sport & Outdoor" }
    ];

    const insertedCategories = await db.insert(storeCategories).values(categories).returning().onConflictDoNothing();
    console.log(`Seeded ${insertedCategories.length} categories`);

    // Get category IDs for reference
    const allCategories = await db.select().from(storeCategories);
    const fashionCat = allCategories.find(c => c.name === "Fashion & Clothing");
    const electronicsCat = allCategories.find(c => c.name === "Electronics");
    const homeCat = allCategories.find(c => c.name === "Home & Garden");
    const beautyCat = allCategories.find(c => c.name === "Beauty & Health");
    const travelCat = allCategories.find(c => c.name === "Travel");
    const foodCat = allCategories.find(c => c.name === "Food & Dining");
    const entertainmentCat = allCategories.find(c => c.name === "Entertainment");
    const sportsCat = allCategories.find(c => c.name === "Sports & Outdoor");

    // Seed stores
    const storeData = [
      { name: "Nike", description: "Athletic footwear, apparel and accessories", websiteUrl: "https://www.nike.com", cashbackRate: "3.00", maxCashback: "50.00", categoryId: fashionCat?.id, featured: true, isActive: true },
      { name: "Microsoft", description: "Software, hardware and cloud services", websiteUrl: "https://www.microsoft.com", cashbackRate: "5.00", maxCashback: "100.00", categoryId: electronicsCat?.id, featured: true, isActive: true },
      { name: "Sephora", description: "Beauty products and cosmetics", websiteUrl: "https://www.sephora.com", cashbackRate: "4.00", maxCashback: "75.00", categoryId: beautyCat?.id, featured: true, isActive: true },
      { name: "Staples", description: "Office supplies and business solutions", websiteUrl: "https://www.staples.com", cashbackRate: "6.00", maxCashback: "25.00", categoryId: electronicsCat?.id, featured: false, isActive: true },
      { name: "Lowe's", description: "Home improvement and appliances", websiteUrl: "https://www.lowes.com", cashbackRate: "2.00", maxCashback: "150.00", categoryId: homeCat?.id, featured: true, isActive: true },
      { name: "eBay", description: "Online marketplace for buying and selling", websiteUrl: "https://www.ebay.com", cashbackRate: "8.00", maxCashback: "30.00", categoryId: electronicsCat?.id, featured: false, isActive: true },
      { name: "Groupon", description: "Deals and discounts on local experiences", websiteUrl: "https://www.groupon.com", cashbackRate: "12.00", maxCashback: "40.00", categoryId: entertainmentCat?.id, featured: false, isActive: true },
      { name: "Priceline", description: "Travel booking and hotel reservations", websiteUrl: "https://www.priceline.com", cashbackRate: "7.00", maxCashback: "200.00", categoryId: travelCat?.id, featured: false, isActive: true },
      { name: "Chewy", description: "Pet food, supplies and medication", websiteUrl: "https://www.chewy.com", cashbackRate: "3.00", maxCashback: "60.00", categoryId: homeCat?.id, featured: false, isActive: true },
      { name: "StubHub", description: "Event tickets and live entertainment", websiteUrl: "https://www.stubhub.com", cashbackRate: "5.00", maxCashback: "80.00", categoryId: entertainmentCat?.id, featured: false, isActive: true },
      { name: "Amazon", description: "Online retail and marketplace", websiteUrl: "https://www.amazon.com", cashbackRate: "2.00", maxCashback: "100.00", categoryId: electronicsCat?.id, featured: true, isActive: true },
      { name: "Walmart", description: "Retail chain for groceries and general merchandise", websiteUrl: "https://www.walmart.com", cashbackRate: "1.50", maxCashback: "50.00", categoryId: homeCat?.id, featured: false, isActive: true },
      { name: "Target", description: "Retail chain for home goods and apparel", websiteUrl: "https://www.target.com", cashbackRate: "2.50", maxCashback: "75.00", categoryId: homeCat?.id, featured: true, isActive: true },
      { name: "Best Buy", description: "Consumer electronics and technology", websiteUrl: "https://www.bestbuy.com", cashbackRate: "4.00", maxCashback: "125.00", categoryId: electronicsCat?.id, featured: false, isActive: true },
      { name: "Macy's", description: "Department store for fashion and home", websiteUrl: "https://www.macys.com", cashbackRate: "6.00", maxCashback: "90.00", categoryId: fashionCat?.id, featured: false, isActive: true },
      { name: "Home Depot", description: "Home improvement and construction supplies", websiteUrl: "https://www.homedepot.com", cashbackRate: "1.50", maxCashback: "200.00", categoryId: homeCat?.id, featured: false, isActive: true },
      { name: "Costco", description: "Membership warehouse club", websiteUrl: "https://www.costco.com", cashbackRate: "2.00", maxCashback: "150.00", categoryId: foodCat?.id, featured: false, isActive: true },
      { name: "Adidas", description: "Athletic apparel and footwear", websiteUrl: "https://www.adidas.com", cashbackRate: "4.50", maxCashback: "60.00", categoryId: fashionCat?.id, featured: false, isActive: true },
      { name: "Under Armour", description: "Sports clothing and accessories", websiteUrl: "https://www.underarmour.com", cashbackRate: "5.00", maxCashback: "70.00", categoryId: sportsCat?.id, featured: false, isActive: true },
      { name: "Expedia", description: "Travel booking platform", websiteUrl: "https://www.expedia.com", cashbackRate: "6.00", maxCashback: "250.00", categoryId: travelCat?.id, featured: true, isActive: true }
    ];

    const insertedStores = await db.insert(stores).values(storeData).returning().onConflictDoNothing();
    console.log(`Seeded ${insertedStores.length} stores`);

    // Seed achievements
    const achievementData = [
      { name: "First Purchase", description: "Make your first cashback purchase", iconUrl: "🎯", requirement: "Complete 1 purchase", reward: "5.00" },
      { name: "Big Spender", description: "Spend over $500 in a single month", iconUrl: "💰", requirement: "Spend $500+ in one month", reward: "25.00" },
      { name: "Daily Stack Champion", description: "Play Daily Stack for 7 consecutive days", iconUrl: "🏆", requirement: "Play Daily Stack 7 days in a row", reward: "15.00" },
      { name: "Cashback Master", description: "Earn $100 in total cashback", iconUrl: "💎", requirement: "Earn $100 total cashback", reward: "20.00" },
      { name: "Store Explorer", description: "Shop at 10 different partner stores", iconUrl: "🗺️", requirement: "Shop at 10 different stores", reward: "10.00" },
      { name: "Referral King", description: "Refer 5 friends who make purchases", iconUrl: "👑", requirement: "5 successful referrals", reward: "50.00" }
    ];

    const insertedAchievements = await db.insert(achievements).values(achievementData).returning().onConflictDoNothing();
    console.log(`Seeded ${insertedAchievements.length} achievements`);

    console.log("Database seeding completed successfully!");
    
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

// Run seeding if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => {
      console.log("Seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Seeding failed:", error);
      process.exit(1);
    });
}
