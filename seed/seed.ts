import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/rehvon";

// Schemas inline to avoid path resolution issues with tsx
const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin"], default: "admin" },
  },
  { timestamps: true }
);

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true },
    discountPrice: { type: Number },
    images: { type: [String], default: [] },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    sizes: { type: [String], default: [] },
    colors: { type: [String], default: [] },
    stock: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const OrderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        name: String,
        price: Number,
        quantity: Number,
        size: String,
        image: String,
      },
    ],
    totalAmount: { type: Number, required: true },
    customerInfo: {
      firstName: String,
      lastName: String,
      email: String,
      phone: String,
      address: String,
      city: String,
      state: String,
      zipCode: String,
      country: { type: String, default: "India" },
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    paymentMethod: { type: String, default: "cod" },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);
const Category =
  mongoose.models.Category || mongoose.model("Category", CategorySchema);
const Product =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);
const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);

// Dummy placeholder images (using picsum for placeholder)
const placeholderImg = (id: number) =>
  `https://images.unsplash.com/photo-${id}?w=600&h=800&fit=crop`;

const CATEGORIES = [
  {
    name: "Shirts",
    slug: "shirts",
    description:
      "Premium cotton and linen shirts crafted for the modern gentleman.",
    image: placeholderImg(1594938298603),
    order: 1,
  },
  {
    name: "Trousers",
    slug: "trousers",
    description: "Tailored trousers combining comfort with sophisticated style.",
    image: placeholderImg(1473966968600),
    order: 2,
  },
  {
    name: "Blazers",
    slug: "blazers",
    description: "Structured blazers for formal occasions and smart casual wear.",
    image: placeholderImg(1507003211169),
    order: 3,
  },
  {
    name: "Accessories",
    slug: "accessories",
    description:
      "Curated accessories to complete your look - ties, belts, watches & more.",
    image: placeholderImg(1553062407149),
    order: 4,
  },
];

async function seed() {
  console.log("Connecting to MongoDB...");
  await mongoose.connect(MONGODB_URI);
  console.log("Connected!");

  // Clear existing data
  console.log("Clearing existing data...");
  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    Product.deleteMany({}),
    Order.deleteMany({}),
  ]);

  // Create admin user
  console.log("Creating admin user...");
  const hashedPassword = await bcrypt.hash("admin123", 12);
  await User.create({
    email: "emondutta101@gmail.com",
    password: hashedPassword,
    role: "admin",
  });

  // Create categories
  console.log("Creating categories...");
  const categories = await Category.insertMany(CATEGORIES);

  // Create products
  console.log("Creating products...");
  const shirtsId = categories.find((c) => c.slug === "shirts")?._id;
  const trousersId = categories.find((c) => c.slug === "trousers")?._id;
  const blazersId = categories.find((c) => c.slug === "blazers")?._id;
  const accessoriesId = categories.find((c) => c.slug === "accessories")?._id;

  const PRODUCTS = [
    // Shirts
    {
      name: "Royal Oxford White Shirt",
      slug: "royal-oxford-white-shirt",
      description:
        "A classic white oxford shirt crafted from premium Egyptian cotton. Features a spread collar, single-button cuffs, and a tailored fit that works from boardroom to bar.",
      price: 4999,
      discountPrice: 3999,
      images: [
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
        "https://images.unsplash.com/photo-1598033129183-c4f50c736c10?w=600&h=800&fit=crop",
      ],
      category: shirtsId,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["White", "Light Blue"],
      stock: 50,
      isFeatured: true,
      isTrending: false,
    },
    {
      name: "Midnight Navy Linen Shirt",
      slug: "midnight-navy-linen-shirt",
      description:
        "Breathable pure linen shirt in deep navy. Perfect for warm evenings and relaxed sophistication. Features mother-of-pearl buttons and a relaxed collar.",
      price: 5499,
      images: [
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop",
      ],
      category: shirtsId,
      sizes: ["S", "M", "L", "XL"],
      colors: ["Navy", "Forest Green"],
      stock: 35,
      isFeatured: false,
      isTrending: true,
    },
    {
      name: "Italian Silk Blend Shirt",
      slug: "italian-silk-blend-shirt",
      description:
        "A luxurious silk-cotton blend shirt with a subtle sheen. Italian craftsmanship meets modern design for an effortlessly elegant look.",
      price: 7999,
      discountPrice: 6499,
      images: [
        "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&h=800&fit=crop",
      ],
      category: shirtsId,
      sizes: ["M", "L", "XL"],
      colors: ["Champagne", "Black"],
      stock: 20,
      isFeatured: true,
      isTrending: true,
    },
    {
      name: "Classic Checkered Casual Shirt",
      slug: "classic-checkered-casual-shirt",
      description:
        "Relaxed-fit checkered shirt perfect for weekends and casual outings. Made from soft brushed cotton for all-day comfort.",
      price: 3499,
      images: [
        "https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?w=600&h=800&fit=crop",
      ],
      category: shirtsId,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Blue Check", "Red Check"],
      stock: 60,
      isFeatured: false,
      isTrending: false,
    },

    // Trousers
    {
      name: "Tailored Charcoal Wool Trousers",
      slug: "tailored-charcoal-wool-trousers",
      description:
        "Expertly tailored trousers in fine merino wool. Features a flat front, pressed crease, and a slim silhouette that moves with you.",
      price: 6999,
      discountPrice: 5499,
      images: [
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop",
      ],
      category: trousersId,
      sizes: ["28", "30", "32", "34", "36"],
      colors: ["Charcoal", "Black"],
      stock: 40,
      isFeatured: true,
      isTrending: false,
    },
    {
      name: "Beige Chino Trousers",
      slug: "beige-chino-trousers",
      description:
        "Versatile chino trousers in a warm beige tone. Made from stretch cotton twill for comfort and a polished casual look.",
      price: 3999,
      images: [
        "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop",
      ],
      category: trousersId,
      sizes: ["28", "30", "32", "34", "36", "38"],
      colors: ["Beige", "Olive", "Navy"],
      stock: 55,
      isFeatured: false,
      isTrending: true,
    },
    {
      name: "Premium Denim Jeans",
      slug: "premium-denim-jeans",
      description:
        "Japanese selvedge denim in a modern slim fit. Dark indigo wash with subtle fading for a refined denim experience.",
      price: 5999,
      images: [
        "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop",
      ],
      category: trousersId,
      sizes: ["28", "30", "32", "34", "36"],
      colors: ["Dark Indigo", "Black"],
      stock: 45,
      isFeatured: false,
      isTrending: true,
    },

    // Blazers
    {
      name: "Classic Navy Wool Blazer",
      slug: "classic-navy-wool-blazer",
      description:
        "A timeless navy blazer crafted from fine Italian wool. Single-breasted with gold buttons, perfect for both formal events and smart casual occasions.",
      price: 14999,
      discountPrice: 11999,
      images: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
      ],
      category: blazersId,
      sizes: ["S", "M", "L", "XL"],
      colors: ["Navy", "Black"],
      stock: 25,
      isFeatured: true,
      isTrending: true,
    },
    {
      name: "Burgundy Velvet Evening Blazer",
      slug: "burgundy-velvet-evening-blazer",
      description:
        "Make a statement with this rich burgundy velvet blazer. Satin-lined with peak lapels, ideal for evening events and celebrations.",
      price: 18999,
      images: [
        "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=600&h=800&fit=crop",
      ],
      category: blazersId,
      sizes: ["M", "L", "XL"],
      colors: ["Burgundy", "Emerald"],
      stock: 15,
      isFeatured: false,
      isTrending: false,
    },
    {
      name: "Casual Linen Summer Blazer",
      slug: "casual-linen-summer-blazer",
      description:
        "Lightweight linen blazer in a relaxed silhouette. Unlined and breathable, perfect for summer occasions and resort wear.",
      price: 9999,
      discountPrice: 7999,
      images: [
        "https://images.unsplash.com/photo-1593030103066-0093718e7177?w=600&h=800&fit=crop",
      ],
      category: blazersId,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Sand", "Light Grey"],
      stock: 30,
      isFeatured: true,
      isTrending: false,
    },

    // Accessories
    {
      name: "Italian Leather Belt",
      slug: "italian-leather-belt",
      description:
        "Hand-finished full-grain leather belt with a brushed silver buckle. A wardrobe essential that elevates any outfit.",
      price: 2999,
      discountPrice: 2499,
      images: [
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop",
      ],
      category: accessoriesId,
      sizes: ["30", "32", "34", "36", "38"],
      colors: ["Brown", "Black"],
      stock: 70,
      isFeatured: false,
      isTrending: true,
    },
    {
      name: "Silk Pocket Square Set",
      slug: "silk-pocket-square-set",
      description:
        "Set of 3 handcrafted silk pocket squares in complementary patterns. The perfect finishing touch for your blazer.",
      price: 1999,
      images: [
        "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&h=800&fit=crop",
      ],
      category: accessoriesId,
      sizes: [],
      colors: ["Multicolor"],
      stock: 100,
      isFeatured: true,
      isTrending: false,
    },
  ];

  await Product.insertMany(PRODUCTS);

  // Create sample orders
  console.log("Creating sample orders...");
  const products = await Product.find().limit(3);

  await Order.insertMany([
    {
      orderNumber: "RHV-SEED001-DEMO",
      items: [
        {
          product: products[0]?._id,
          name: products[0]?.name || "Sample Product",
          price: products[0]?.price || 4999,
          quantity: 1,
          size: "M",
          image: products[0]?.images?.[0] || "",
        },
      ],
      totalAmount: products[0]?.price || 4999,
      customerInfo: {
        firstName: "Rahul",
        lastName: "Sharma",
        email: "rahul@example.com",
        phone: "+91 9876543210",
        address: "123 MG Road",
        city: "Mumbai",
        state: "Maharashtra",
        zipCode: "400001",
        country: "India",
      },
      status: "delivered",
      paymentMethod: "cod",
    },
    {
      orderNumber: "RHV-SEED002-DEMO",
      items: [
        {
          product: products[1]?._id,
          name: products[1]?.name || "Sample Product 2",
          price: products[1]?.price || 5499,
          quantity: 2,
          size: "L",
          image: products[1]?.images?.[0] || "",
        },
      ],
      totalAmount: (products[1]?.price || 5499) * 2,
      customerInfo: {
        firstName: "Arjun",
        lastName: "Patel",
        email: "arjun@example.com",
        phone: "+91 9876543211",
        address: "456 Park Street",
        city: "Bangalore",
        state: "Karnataka",
        zipCode: "560001",
        country: "India",
      },
      status: "confirmed",
      paymentMethod: "cod",
    },
    {
      orderNumber: "RHV-SEED003-DEMO",
      items: [
        {
          product: products[2]?._id,
          name: products[2]?.name || "Sample Product 3",
          price: products[2]?.discountPrice || products[2]?.price || 6499,
          quantity: 1,
          size: "XL",
          image: products[2]?.images?.[0] || "",
        },
      ],
      totalAmount:
        products[2]?.discountPrice || products[2]?.price || 6499,
      customerInfo: {
        firstName: "Vikram",
        lastName: "Singh",
        email: "vikram@example.com",
        phone: "+91 9876543212",
        address: "789 Connaught Place",
        city: "New Delhi",
        state: "Delhi",
        zipCode: "110001",
        country: "India",
      },
      status: "pending",
      paymentMethod: "cod",
    },
  ]);

  console.log("\nSeed completed successfully!");
  console.log("----------------------------");
  console.log("Admin Email:    emondutta101@gmail.com");
  console.log("Admin Password: admin123");
  console.log(`Categories:     ${CATEGORIES.length}`);
  console.log(`Products:       ${PRODUCTS.length}`);
  console.log("Orders:         3");
  console.log("----------------------------");

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
