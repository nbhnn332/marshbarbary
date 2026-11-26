/**
 * MARSH BARBARY — ADMIN MODELS & SEED DATA (js/admin/admin-models.js)
 * Central entity definitions and realistic seed data.
 * Mapped 1:1 to future single Supabase / PostgreSQL database tables.
 */

window.MB_ADMIN_MODELS = (() => {

  // Live database categories & products (Loaded purely from live Supabase)
  const seedCategories = [];
  const seedProducts = [];

  // Live Orders, Customers, Returns (Loaded purely from live Supabase)
  const seedOrders = [];
  const seedCustomers = [];
  const seedReturns = [];

  // Seed Coupons
  const seedCoupons = [
    {
      id: 'coup-1',
      code: 'WELCOME10',
      type: 'PERCENTAGE',
      value: 10,
      minOrder: 2500,
      maxDiscount: 1000,
      validFrom: '2026-01-01',
      validTo: '2026-12-31',
      usageLimit: 500,
      usageCount: 42,
      status: 'active'
    },
    {
      id: 'coup-2',
      code: 'ATELIER500',
      type: 'FIXED',
      value: 500,
      minOrder: 4500,
      maxDiscount: 500,
      validFrom: '2026-09-01',
      validTo: '2026-10-31',
      usageLimit: 100,
      usageCount: 18,
      status: 'active'
    }
  ];

  // Granular capability definitions (12 clean ecommerce permissions)
  const PERMISSION_DEFINITIONS = [
    { id: 'dashboard', label: 'Dashboard', category: 'Overview', description: 'View executive sales velocity, orders, and inventory alerts' },
    { id: 'products', label: 'Products', category: 'Catalog', description: 'Create, edit, price, and publish atelier garments and variants' },
    { id: 'categories', label: 'Categories', category: 'Catalog', description: 'Manage modest fashion categories, ordering, and cover visuals' },
    { id: 'orders', label: 'Orders', category: 'Sales', description: 'Process shipments, update statuses, view customer data, and print bills' },
    { id: 'customers', label: 'Customers', category: 'Sales', description: 'View customer accounts, lifetime order history, and addresses' },
    { id: 'returns', label: 'Returns', category: 'Sales', description: 'Review, approve, reject, or refund customer return requests' },
    { id: 'coupons', label: 'Coupons', category: 'Sales', description: 'Create seasonal promotional codes, percentage discounts, and limits' },
    { id: 'homepage', label: 'Homepage', category: 'Content', description: 'Manage real customer homepage hero visual, banner narrative, and features' },
    { id: 'admin_users', label: 'Admin Users', category: 'Administration', description: 'Create and manage administrative accounts, assign roles, and permissions' },
    { id: 'settings', label: 'Settings', category: 'Administration', description: 'Configure store contact, tax rate, free shipping threshold, and policies' },
    { id: 'payment_settings', label: 'Payment Settings', category: 'Administration', description: 'Manage Razorpay and PhonePe API credentials and COD rules' },
    { id: 'audit_logs', label: 'Audit Logs', category: 'Administration', description: 'Monitor administrative activity, logins, and critical configuration changes' }
  ];

  const DEFAULT_ROLE_PERMISSIONS = {
    SUPER_ADMIN: ['dashboard', 'products', 'categories', 'orders', 'customers', 'returns', 'coupons', 'homepage', 'admin_users', 'settings', 'payment_settings', 'audit_logs'],
    ADMIN: ['dashboard', 'products', 'categories', 'orders', 'customers', 'returns', 'coupons', 'homepage', 'settings', 'audit_logs'],
    STAFF: ['dashboard', 'orders', 'products', 'returns']
  };

  // Seed Admin Users & RBAC
  const seedAdminUsers = [
    {
      id: 'adm-1',
      name: 'Elena Rostova',
      email: 'superadmin@marshbarbary.com',
      role: 'SUPER_ADMIN',
      status: 'active',
      permissions: ['dashboard', 'products', 'categories', 'orders', 'customers', 'returns', 'coupons', 'homepage', 'admin_users', 'settings', 'payment_settings', 'audit_logs'],
      lastLogin: '2026-09-27 22:45',
      createdAt: '2026-01-01'
    },
    {
      id: 'adm-2',
      name: 'Kavya Sen',
      email: 'admin@marshbarbary.com',
      role: 'ADMIN',
      status: 'active',
      permissions: ['dashboard', 'products', 'categories', 'orders', 'customers', 'returns', 'coupons', 'homepage', 'settings', 'audit_logs'],
      lastLogin: '2026-09-26 18:30',
      createdAt: '2026-03-15'
    },
    {
      id: 'adm-3',
      name: 'Rohan Mehta',
      email: 'staff@marshbarbary.com',
      role: 'STAFF',
      status: 'active',
      permissions: ['dashboard', 'orders', 'products', 'returns'],
      lastLogin: '2026-09-25 16:10',
      createdAt: '2026-05-10'
    }
  ];

  const permissionsMatrix = DEFAULT_ROLE_PERMISSIONS;

  // Seed Homepage Configuration (1:1 with actual customer index.html)
  const seedHomepageConfig = {
    hero: {
      image: '',
      altText: 'Where Wild Elegance Meets Style',
      enabled: true
    },
    newArrivals: {
      headline: 'New Arrivals',
      viewAllText: 'View All →',
      viewAllLink: 'shop.html',
      productLimit: 4,
      enabled: true
    },
    collections: {
      headline: 'Explore Our New Collection',
      subtext: 'Thoughtfully designed pieces for every chapter of your story.',
      ctaText: 'View Collection →',
      ctaLink: 'shop.html',
      enabled: true
    }
  };

  // Seed Payment Settings (Never store real private keys client-side)
  const seedPaymentSettings = {
    razorpay: {
      enabled: true,
      keyId: 'rzp_test_Twr4873ZsjpyVK',
      secret: 'cJcGkzyCp0H3FjzoagU2eAxD',
      webhookSecret: '212113',
      secretMasked: '••••••••••••••••••••••••',
      mode: 'test'
    },
    phonepe: {
      enabled: true,
      merchantId: 'MERCHANTUAT',
      saltIndex: 1,
      endpointUrl: 'https://api-preprod.phonepe.com/apis/pg-sandbox',
      saltMasked: '••••••••••••••••••••••••',
      mode: 'test'
    },
    cod: {
      enabled: true,
      maxOrderValue: 5000,
      fee: 0,
      requireOtpVerification: true,
      minOrder: 1000,
      maxOrder: 15000
    }
  };

  // Seed Store Settings
  const seedStoreSettings = {
    storeName: 'MARSH BARBARY',
    tagline: 'Elegance in Pure Modesty • Sustainable Atelier',
    gstin: '27AABCM8821K1ZM',
    address: '14 Atelier Lane, Kala Ghoda, Fort, Mumbai, Maharashtra 400001',
    supportEmail: 'concierge@marshbarbary.com',
    contactEmail: 'concierge@marshbarbary.com',
    supportPhone: '+91 98200 12345',
    contactPhone: '+91 98200 12345',
    supportHours: 'Mon - Sat, 10:00 AM - 7:00 PM IST',
    freeShippingThreshold: 2999,
    flatShippingFee: 150,
    standardShippingFee: 150,
    returnWindowDays: 7,
    gstTaxRate: 12,
    social: {
      instagram: 'https://instagram.com/marshbarbary',
      facebook: 'https://facebook.com/marshbarbary',
      pinterest: 'https://pinterest.com/marshbarbary',
      youtube: 'https://youtube.com/@marshbarbary'
    },
    seo: {
      defaultTitle: 'MARSH BARBARY — Modest Luxury Fashion',
      metaDescription: 'Mindfully crafted clothing designed with conscious organic fabrics for effortless elegance.'
    }
  };

  // Seed Audit Logs
  const seedAuditLogs = [
    {
      id: 'log-101',
      timestamp: '2026-09-26 14:35:10',
      adminName: 'Super Admin',
      adminRole: 'SUPER_ADMIN',
      action: 'ORDER_STATUS_UPDATED',
      entity: 'Order',
      entityId: 'ORD-1002',
      details: 'Status transitioned from UNSHIPPED to PROCESSING'
    },
    {
      id: 'log-102',
      timestamp: '2026-09-26 12:10:04',
      adminName: 'Store Manager',
      adminRole: 'ADMIN',
      action: 'PRODUCT_UPDATED',
      entity: 'Product',
      entityId: 'a1111111-aaaa-1111-aaaa-111111111111',
      details: 'Updated inventory stock allocation for The Saffron Linen Midi'
    },
    {
      id: 'log-103',
      timestamp: '2026-09-25 17:05:22',
      adminName: 'Super Admin',
      adminRole: 'SUPER_ADMIN',
      action: 'COUPON_CREATED',
      entity: 'Coupon',
      entityId: 'ATELIER500',
      details: 'Created ₹500 flat discount coupon for orders above ₹4,500'
    }
  ];

  const seedInstagramFeed = [
  {
    "id": "ig-post-1",
    "pk": "DD_q3PpT_T7",
    "img": "/assets/images/instagram/ig-post-1.jpg",
    "caption": "34 likes, 0 comments - marshbarbary on December 25, 2024: \"Step into Celebration Mode ✨ | Let your style make a statement this festive season with our exclusive designs crafted for every special moment. 🎉👗 #CelebrateInStyle #FashionRedefined #marshbarbary\".",
    "url": "https://www.instagram.com/p/DD_q3PpT_T7/",
    "likes": "180",
    "active": true,
    "carouselImages": []
  },
  {
    "id": "ig-post-2",
    "pk": "DCdVFTyzgSQ",
    "img": "/assets/images/instagram/ig-post-2.jpg",
    "caption": "17 likes, 0 comments - marshbarbary on November 16, 2024: \"JUST LAUNCHED .\".",
    "url": "https://www.instagram.com/p/DCdVFTyzgSQ/",
    "likes": "211",
    "active": true,
    "carouselImages": []
  },
  {
    "id": "ig-post-3",
    "pk": "DCdVHRXNweT",
    "img": "/assets/images/instagram/ig-post-3.jpg",
    "caption": "69 likes, 9 comments - marshbarbary on November 16, 2024: \"🎉 We're Official! 🎉 We are beyond excited to announce the launch of our new fashion brand's logo! 🌟 This logo marks the beginning of a journey filled with style, passion, and creativity. It reflects our commitment to bringing you bold, innovative, and trend-setting designs. 👗✨ Thank you for being a part of our story—this is just the beginning! Stay tuned for what's coming next. 💫 💬 Let us know your thoughts on our new logo in the comments! #LogoLaunch #FashionBrand #NewBeginnings #stylereimagined #marshbarbary\".",
    "url": "https://www.instagram.com/p/DCdVHRXNweT/",
    "likes": "242",
    "active": true,
    "carouselImages": []
  },
  {
    "id": "ig-post-4",
    "pk": "DCl-Y2ivLe5",
    "img": "/assets/images/instagram/ig-post-4.jpg",
    "caption": "41K likes, 169 comments - swasikavj on November 20, 2024: \"Style is a way to say who you are without speaking✨ 📸 @snaps_by_bibin  Stylist : @tharunya_vk  Wardrobe : @marshbarbary  Accessories : @lauradesigns.in  Edit : @anandhu.vg_  MUA : @brandy_makeup_artist  . . . . .  #fashion #style #insta #instafashion #photooftheday\".",
    "url": "https://www.instagram.com/p/DCl-Y2ivLe5/",
    "likes": "273",
    "active": true,
    "carouselImages": []
  },
  {
    "id": "ig-post-5",
    "pk": "DW4Xlvukk3o",
    "img": "/assets/images/instagram/ig-post-5.jpg",
    "caption": "Stylist : @tharunya_vk Saree : @marshbarbary  Accessories : @adorebypriyanka.co  Mua : @mukeshmuralimakeover Clicks : @i_tobin_joseph Color grading : @kuickstudios  #ShwethaMenon",
    "url": "https://www.instagram.com/p/DW4Xlvukk3o/",
    "likes": "304",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-5.jpg"
    ]
  },
  {
    "id": "ig-post-6",
    "pk": "DV2jhdukVvU",
    "img": "/assets/images/instagram/ig-post-6.jpg",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "url": "https://www.instagram.com/p/DV2jhdukVvU/",
    "likes": "335",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-6.jpg"
    ]
  },
  {
    "id": "ig-post-7",
    "pk": "DV2jZLNkcB1",
    "img": "/assets/images/instagram/ig-post-7.jpg",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "url": "https://www.instagram.com/p/DV2jZLNkcB1/",
    "likes": "366",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-7.jpg"
    ]
  },
  {
    "id": "ig-post-8",
    "pk": "DV2jL3aE1rZ",
    "img": "/assets/images/instagram/ig-post-8.jpg",
    "caption": "Timeless checks & romantic lace details — a top that transitions effortlessly from day to night. Available in 3 signature hues. DM to shop before it sells out. #marshbarbary #sustainablefashion #modestluxury",
    "url": "https://www.instagram.com/p/DV2jL3aE1rZ/",
    "likes": "397",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-8.jpg"
    ]
  },
  {
    "id": "ig-post-9",
    "pk": "DVs55hSkQFR",
    "img": "/assets/images/instagram/ig-post-9.jpg",
    "caption": "The perfect summer linen silhouette. Crafted with precision in our atelier for breathable modest elegance. #marshbarbary #summercollection",
    "url": "https://www.instagram.com/p/DVs55hSkQFR/",
    "likes": "428",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-9.jpg"
    ]
  },
  {
    "id": "ig-post-10",
    "pk": "DVsOVaBkRyY",
    "img": "/assets/images/instagram/ig-post-10.jpg",
    "caption": "Subtle textures and fluid movement. Our artisans focus on every stitch to ensure unmatched luxury. #marshbarbary #artisanalcraft",
    "url": "https://www.instagram.com/p/DVsOVaBkRyY/",
    "likes": "459",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-10.jpg"
    ]
  },
  {
    "id": "ig-post-11",
    "pk": "DVsMksSEzGT",
    "img": "/assets/images/instagram/ig-post-11.jpg",
    "caption": "Elegance in simplicity. Discover our monochromatic palette made with ethically sourced natural fibers. #marshbarbary #neutralpalette",
    "url": "https://www.instagram.com/p/DVsMksSEzGT/",
    "likes": "490",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-11.jpg"
    ]
  },
  {
    "id": "ig-post-12",
    "pk": "DVqX66YEVYV",
    "img": "/assets/images/instagram/ig-post-12.jpg",
    "caption": "Graceful draping and timeless silhouettes for the discerning patron. #marshbarbary #timelessstyle",
    "url": "https://www.instagram.com/p/DVqX66YEVYV/",
    "likes": "521",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-12.jpg"
    ]
  },
  {
    "id": "ig-post-13",
    "pk": "DVoCPhpE86N",
    "img": "/assets/images/instagram/ig-post-13.jpg",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "url": "https://www.instagram.com/p/DVoCPhpE86N/",
    "likes": "552",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-13.jpg"
    ]
  },
  {
    "id": "ig-post-14",
    "pk": "DVoCH8VE5Mf",
    "img": "/assets/images/instagram/ig-post-14.jpg",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "url": "https://www.instagram.com/p/DVoCH8VE5Mf/",
    "likes": "183",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-14.jpg"
    ]
  },
  {
    "id": "ig-post-15",
    "pk": "DVk0c_Zkecd",
    "img": "/assets/images/instagram/ig-post-15.jpg",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "url": "https://www.instagram.com/p/DVk0c_Zkecd/",
    "likes": "214",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-15.jpg"
    ]
  },
  {
    "id": "ig-post-16",
    "pk": "DVkvYyekT0n",
    "img": "/assets/images/instagram/ig-post-16.jpg",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "url": "https://www.instagram.com/p/DVkvYyekT0n/",
    "likes": "245",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-16.jpg"
    ]
  }
];

  const seedHomeSliderConfig = {
    mode: 'fixed', // 'fixed' | 'non-fixed'
    posts: JSON.parse(JSON.stringify(seedInstagramFeed))
  };

  const seedAboutSliderConfig = {
    mode: 'fixed', // 'fixed' | 'non-fixed'
    posts: JSON.parse(JSON.stringify(seedInstagramFeed))
  };

  return {
    seedCategories,
    seedProducts,
    seedOrders,
    seedCustomers,
    seedReturns,
    seedCoupons,
    seedAdminUsers,
    permissionsMatrix,
    PERMISSION_DEFINITIONS,
    DEFAULT_ROLE_PERMISSIONS,
    seedHomepageConfig,
    seedPaymentSettings,
    seedStoreSettings,
    seedAuditLogs,
    seedInstagramFeed,
    seedHomeSliderConfig,
    seedAboutSliderConfig
  };
})();
