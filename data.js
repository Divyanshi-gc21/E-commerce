// Sample products data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        description: "High-quality wireless headphones with noise cancellation.",
        price: 99.99,
        category: "electronics",
        images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop"],
        rating: 4.5,
        reviews: 120,
        details: {
            brand: "AudioTech",
            model: "WH-100",
            connectivity: "Bluetooth 5.0",
            batteryLife: "30 hours",
            weight: "250g",
            warranty: "2 years",
            color: "Black",
            dimensions: "7.5 x 6.5 x 2 inches",
            features: ["Active Noise Cancellation", "30-hour battery life", "Quick charge", "Foldable design"]
        }
    },
    {
        id: 2,
        name: "Smartphone",
        description: "Cutting-edge smartphone with OLED display and 48MP camera.",
        price: 699.99,
        category: "electronics",
        images: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop"],
        rating: 4.7,
        reviews: 200,
        details: {
            brand: "TechCorp",
            model: "S20",
            screen: "6.5 inch OLED",
            storage: "128GB",
            camera: "48MP",
            battery: "4000mAh"
        }
    },
    {
        id: 3,
        name: "T-Shirt",
        description: "Premium 100% cotton t-shirt for all-day comfort.",
        price: 19.99,
        category: "clothing",
        images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop"],
        rating: 4.2,
        reviews: 80,
        details: {
            material: "100% Cotton",
            fit: "Regular",
            care: "Machine wash cold",
            color: "White",
            size: "M"
        }
    },
    {
        id: 4,
        name: "Book: JavaScript Guide",
        description: "Comprehensive JavaScript guide for beginners and intermediates.",
        price: 29.99,
        category: "books",
        images: ["https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop"],
        rating: 4.8,
        reviews: 150,
        details: {
            author: "John Doe",
            pages: 350,
            publisher: "TechBooks",
            language: "English"
        }
    },
    {
        id: 5,
        name: "Garden Tools Set",
        description: "5-piece gardening tools set with shovel, rake, pruner, and gloves.",
        price: 49.99,
        category: "home",
        images: ["https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=200&fit=crop"],
        rating: 4.3,
        reviews: 60,
        details: {
            items: "Shovel, Rake, Pruner, Gloves",
            material: "Steel and Wood",
            weight: "5 lbs",
            warranty: "1 year"
        }
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        description: "Compact Bluetooth speaker with 12-hour battery and waterproof design.",
        price: 79.99,
        category: "electronics",
        images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=200&fit=crop"],
        rating: 4.6,
        reviews: 90,
        details: {
            brand: "SoundWave",
            model: "BS-200",
            connectivity: "Bluetooth 4.2",
            batteryLife: "12 hours",
            weight: "500g",
            waterproof: "IPX7",
            warranty: "1 year"
        }
    },
    {
        id: 7,
        name: "Jeans",
        description: "Slim-fit denim jeans in classic blue.",
        price: 39.99,
        category: "clothing",
        images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=200&fit=crop"],
        rating: 4.4,
        reviews: 110,
        details: {
            material: "100% Cotton Denim",
            fit: "Slim",
            color: "Blue",
            size: "32x32",
            care: "Machine wash cold"
        }
    },
    {
        id: 8,
        name: "Cookbook",
        description: "Italian cookbook with authentic recipes by Chef Maria.",
        price: 24.99,
        category: "books",
        images: ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=200&fit=crop"],
        rating: 4.5,
        reviews: 70,
        details: {
            author: "Chef Maria",
            pages: 200,
            publisher: "HomeCook Press",
            language: "English",
            cuisine: "Italian"
        }
    },
    {
        id: 9,
        name: "Laptop",
        description: "High-performance laptop with Intel i7 and 16GB RAM.",
        price: 1299.99,
        category: "electronics",
        images: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop"],
        rating: 4.8,
        reviews: 150,
        details: {
            brand: "GameTech",
            model: "GT-500",
            processor: "Intel i7",
            ram: "16GB",
            storage: "512GB SSD",
            screen: "15.6 inch Full HD",
            graphics: "NVIDIA GTX 1650",
            weight: "2.5 lbs",
            batteryLife: "8 hours",
            warranty: "2 years"
        }
    },
    {
        id: 10,
        name: "Running Shoes",
        description: "Lightweight running shoes with cushioning and support.",
        price: 89.99,
        category: "clothing",
        images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop"],
        rating: 4.6,
        reviews: 120,
        details: {
            brand: "RunFit",
            model: "RF-300",
            material: "Mesh and Synthetic",
            sole: "Rubber",
            weight: "10 oz",
            color: "Black",
            size: "10"
        }
    },
    {
        id: 11,
        name: "Coffee Maker",
        description: "Automatic coffee maker for perfect brews.",
        price: 149.99,
        category: "home",
        images: ["https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=200&fit=crop"],
        rating: 4.4,
        reviews: 90,
        details: {
            brand: "BrewMaster",
            model: "CM-500",
            capacity: "12 cups",
            features: "Programmable, Auto-shutoff",
            material: "Stainless Steel",
            warranty: "2 years"
        }
    },
    {
        id: 12,
        name: "Programming Book",
        description: "Learn JavaScript from scratch.",
        price: 39.99,
        category: "books",
        images: ["https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=200&fit=crop"],
        rating: 4.7,
        reviews: 200,
        details: {
            author: "Sarah Lee",
            pages: 400,
            publisher: "CodeBooks",
            language: "English",
            level: "Beginner"
        }
    },
    {
        id: 13,
        name: "Tablet",
        description: "Portable tablet for entertainment and work.",
        price: 399.99,
        category: "electronics",
        images: ["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=200&fit=crop"],
        rating: 4.5,
        reviews: 180,
        details: {
            brand: "TabPro",
            model: "TP-100",
            screen: "10.5 inch Retina",
            storage: "256GB",
            camera: "12MP",
            battery: "8000mAh",
            weight: "1.4 lbs",
            warranty: "1 year"
        }
    },
    {
        id: 14,
        name: "Dress",
        description: "Elegant dress for special occasions.",
        price: 59.99,
        category: "clothing",
        images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=200&fit=crop"],
        rating: 4.3,
        reviews: 85,
        details: {
            material: "Silk",
            fit: "A-line",
            color: "Red",
            size: "S",
            care: "Dry clean only"
        }
    },
    {
        id: 15,
        name: "Garden Hose",
        description: "Durable garden hose for watering plants.",
        price: 29.99,
        category: "home",
        images: ["https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=300&h=200&fit=crop"],
        rating: 4.2,
        reviews: 65,
        details: {
            length: "50 feet",
            material: "PVC",
            diameter: "5/8 inch",
            features: "Kink-resistant, UV protected",
            warranty: "1 year"
        }
    },
    {
        id: 16,
        name: "Mystery Novel",
        description: "Thrilling mystery novel to keep you hooked.",
        price: 14.99,
        category: "books",
        images: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop"],
        rating: 4.6,
        reviews: 110,
        details: {
            author: "Jane Smith",
            pages: 280,
            publisher: "Mystery Press",
            language: "English",
            genre: "Mystery"
        }
    },
    {
        id: 17,
        name: "Smartwatch",
        description: "Fitness tracking smartwatch with heart rate monitor.",
        price: 249.99,
        category: "electronics",
        images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop"],
        rating: 4.7,
        reviews: 140,
        details: {
            brand: "FitTech",
            model: "SW-200",
            screen: "1.4 inch AMOLED",
            batteryLife: "7 days",
            features: "Heart rate monitor, GPS, Waterproof",
            weight: "50g",
            warranty: "1 year"
        }
    },
    {
        id: 18,
        name: "Sweater",
        description: "Warm wool sweater for winter.",
        price: 49.99,
        category: "clothing",
        images: ["https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=200&fit=crop"],
        rating: 4.4,
        reviews: 95,
        details: {
            material: "100% Wool",
            fit: "Regular",
            color: "Gray",
            size: "L",
            care: "Hand wash"
        }
    },
    {
        id: 19,
        name: "Blender",
        description: "High-speed blender for smoothies and soups.",
        price: 79.99,
        category: "home",
        images: ["https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop"],
        rating: 4.5,
        reviews: 130,
        details: {
            brand: "BlendMaster",
            model: "BM-500",
            power: "1200W",
            capacity: "72 oz",
            speeds: "10 speeds",
            material: "Plastic",
            warranty: "2 years"
        }
    },
    {
        id: 20,
        name: "Science Fiction Book",
        description: "Epic space adventure novel.",
        price: 19.99,
        category: "books",
        images: ["https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=200&fit=crop"],
        rating: 4.8,
        reviews: 160,
        details: {
            author: "Alex Johnson",
            pages: 320,
            publisher: "SciFi Publishers",
            language: "English",
            genre: "Science Fiction"
        }
    },
    {
        id: 21,
        name: "Headphones",
        description: "Over-ear headphones with excellent sound quality.",
        price: 119.99,
        category: "electronics",
        images: ["https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=200&fit=crop"],
        rating: 4.6,
        reviews: 170,
        details: {
            brand: "AudioMax",
            model: "AM-300",
            connectivity: "Wired",
            frequency: "20Hz - 20kHz",
            impedance: "32 ohms",
            weight: "300g",
            warranty: "1 year"
        }
    },
    {
        id: 22,
        name: "Jacket",
        description: "Waterproof jacket for outdoor activities.",
        price: 69.99,
        category: "clothing",
        images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=200&fit=crop"],
        rating: 4.3,
        reviews: 100,
        details: {
            material: "Nylon",
            fit: "Regular",
            color: "Blue",
            size: "M",
            care: "Machine wash",
            waterproof: "Yes"
        }
    },
    {
        id: 23,
        name: "Vacuum Cleaner",
        description: "Powerful vacuum cleaner for home cleaning.",
        price: 199.99,
        category: "home",
        images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop"],
        rating: 4.4,
        reviews: 125,
        details: {
            brand: "CleanMaster",
            model: "VC-300",
            power: "2000W",
            capacity: "2.5L",
            features: "HEPA filter, Cordless",
            weight: "3.5 lbs",
            warranty: "2 years"
        }
    },

];
