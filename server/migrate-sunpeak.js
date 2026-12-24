const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const mongoose = require("mongoose");
const { Product } = require("./models");

async function migrateSunpeakProducts() {
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!uri) throw Error("Set MONGO_URI or MONGODB_URI in server/.env");

  const dbName = process.env.MONGO_DB_NAME || "e-commerce";
  await mongoose.connect(uri, { dbName });
  const source = mongoose.connection.db.collection(
    process.env.LEGACY_PRODUCTS_COLLECTION || "products",
  );
  const legacyProducts = await source.find({}).toArray();
  if (!legacyProducts.length) {
    console.log(`No documents found in ${dbName}.products; nothing migrated.`);
    return;
  }
  if (await Product.countDocuments()) {
    throw Error(
      "SunPeak catalog is not empty; refusing to migrate and risk duplicates.",
    );
  }

  const products = legacyProducts
    .map((legacy) => {
      const name = String(legacy.name || "").trim().slice(0, 80);
      const price = Math.round(Number(legacy.price));
      const image = Array.isArray(legacy.image)
        ? String(legacy.image.find(Boolean) || "")
        : String(legacy.image || "");
      if (!name || !Number.isFinite(price) || price <= 0) return null;
      return {
        n: name,
        c: String(legacy.category || "Solar").trim().slice(0, 40) || "Solar",
        p: [[1, price]],
        d: String(legacy.description || "").slice(0, 500),
        col: "#c9963b",
        f: legacy.bestseller ? 1 : 0,
        img: image,
      };
    })
    .filter(Boolean);

  if (!products.length) {
    throw Error(
      `Found ${legacyProducts.length} source records in ${dbName}.products, but none had a valid name and price.`,
    );
  }

  await Product.insertMany(products, { ordered: true });
  console.log(
    `Migrated ${products.length} of ${legacyProducts.length} products from ${dbName}.products. Source documents were left unchanged.`,
  );
}

migrateSunpeakProducts()
  .catch((error) => {
    console.error("SunPeak product migration failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
