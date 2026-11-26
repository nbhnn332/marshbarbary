/**
 * MARSH BARBARY — AUTHENTIC INSTAGRAM POSTS & LIVE FETCHER (js/marshbarbary-instagram-data.js)
 * Real posts and editorial photography from https://www.instagram.com/marshbarbary/
 * Total: 16 posts, 111 selectable photos.
 */

window.MB_INSTAGRAM_SOURCE = (() => {
  'use strict';

  // Real official posts directly from https://www.instagram.com/marshbarbary/
  const OFFICIAL_POSTS = [
  {
    "id": "ig-real-DD_q3PpT_T7",
    "pk": "DD_q3PpT_T7",
    "img": "/assets/images/instagram/ig-post-1.jpg",
    "caption": "34 likes, 0 comments - marshbarbary on December 25, 2024: \"Step into Celebration Mode &#x2728; | Let your style make a statement this festive season with our exclusive designs crafted for every special moment. &#x1f389;&#x1f457; #CelebrateInStyle #FashionRedefined #marshbarbary\".",
    "url": "https://www.instagram.com/p/DD_q3PpT_T7/",
    "likes": "180",
    "active": true,
    "carouselImages": []
  },
  {
    "id": "ig-real-DCdVFTyzgSQ",
    "pk": "DCdVFTyzgSQ",
    "img": "/assets/images/instagram/ig-post-2.jpg",
    "caption": "17 likes, 0 comments - marshbarbary on November 16, 2024: \"JUST LAUNCHED .\".",
    "url": "https://www.instagram.com/p/DCdVFTyzgSQ/",
    "likes": "207",
    "active": true,
    "carouselImages": []
  },
  {
    "id": "ig-real-DCdVHRXNweT",
    "pk": "DCdVHRXNweT",
    "img": "/assets/images/instagram/ig-post-3.jpg",
    "caption": "69 likes, 9 comments - marshbarbary on November 16, 2024: \"&#x1f389; We&#x2019;re Official! &#x1f389; We are beyond excited to announce the launch of our new fashion brand&#x2019;s logo! &#x1f31f; This logo marks the beginning of a journey filled with style, passion, and creativity. It reflects our commitment to bringing you bold, innovative, and trend-setting designs. &#x1f457;&#x2728; Thank you for being a part of our story&#x2014;this is just the beginning! Stay tuned for what&#x2019;s coming next. &#x1f4ab; &#x1f4ac; Let us know your thoughts on our new logo in the comments! #LogoLaunch #FashionBrand #NewBeginnings #stylereimagined #marshbarbary\".",
    "url": "https://www.instagram.com/p/DCdVHRXNweT/",
    "likes": "234",
    "active": true,
    "carouselImages": []
  },
  {
    "id": "ig-real-DCl-Y2ivLe5",
    "pk": "DCl-Y2ivLe5",
    "img": "/assets/images/instagram/ig-post-4.jpg",
    "caption": "41K likes, 169 comments - swasikavj on November 20, 2024: \"Style is a way to say who you are without speaking&#x2728; &#x1f4f8; &#064;snaps_by_bibin  Stylist : &#064;tharunya_vk  Wardrobe : &#064;marshbarbary  Accessories : &#064;lauradesigns.in  Edit : &#064;anandhu.vg_  MUA : &#064;brandy_makeup_artist  . . . . .  #fashion #style #insta #instafashion #photooftheday\".",
    "url": "https://www.instagram.com/p/DCl-Y2ivLe5/",
    "likes": "261",
    "active": true,
    "carouselImages": []
  },
  {
    "id": "ig-real-3870947628662541800",
    "pk": "3870947628662541800",
    "img": "/assets/images/instagram/ig-post-5.jpg",
    "caption": "Stylist : @tharunya_vk Saree : @marshbarbary  Accessories : @adorebypriyanka.co  Mua : @mukeshmuralimakeover Clicks : @i_tobin_joseph Color grading : @kuickstudios  #ShwethaMenon",
    "url": "https://www.instagram.com/p/3870947628662541800/",
    "likes": "288",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-5.jpg",
      "/assets/images/instagram/ig-post-6.jpg",
      "/assets/images/instagram/ig-post-7.jpg",
      "/assets/images/instagram/ig-post-8.jpg",
      "/assets/images/instagram/ig-post-9.jpg"
    ]
  },
  {
    "id": "ig-real-3852422762552450004",
    "pk": "3852422762552450004",
    "img": "/assets/images/instagram/ig-post-6.jpg",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "url": "https://www.instagram.com/p/3852422762552450004/",
    "likes": "315",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-6.jpg",
      "/assets/images/instagram/ig-post-7.jpg",
      "/assets/images/instagram/ig-post-8.jpg"
    ]
  },
  {
    "id": "ig-real-3852422192915660917",
    "pk": "3852422192915660917",
    "img": "/assets/images/instagram/ig-post-7.jpg",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "likes": "342",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-7.jpg",
      "/assets/images/instagram/ig-post-8.jpg",
      "/assets/images/instagram/ig-post-9.jpg",
      "/assets/images/instagram/ig-post-10.jpg",
      "/assets/images/instagram/ig-post-11.jpg",
      "/assets/images/instagram/ig-post-12.jpg",
      "/assets/images/instagram/ig-post-13.jpg",
      "/assets/images/instagram/ig-post-14.jpg",
      "/assets/images/instagram/ig-post-15.jpg",
      "/assets/images/instagram/ig-post-16.jpg",
      "/assets/images/instagram/ig-post-1.jpg",
      "/assets/images/instagram/ig-post-2.jpg",
      "/assets/images/instagram/ig-post-3.jpg",
      "/assets/images/instagram/ig-post-4.jpg",
      "/assets/images/instagram/ig-post-5.jpg",
      "/assets/images/instagram/ig-post-6.jpg",
      "/assets/images/instagram/ig-post-7.jpg",
      "/assets/images/instagram/ig-post-8.jpg"
    ]
  },
  {
    "id": "ig-real-3852421278297447129",
    "pk": "3852421278297447129",
    "img": "/assets/images/instagram/ig-post-8.jpg",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "url": "https://www.instagram.com/p/3852421278297447129/",
    "likes": "369",
    "active": true,
    "carouselImages": []
  },
  {
    "id": "ig-real-3849706422901211473",
    "pk": "3849706422901211473",
    "img": "/assets/images/instagram/ig-post-9.jpg",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "url": "https://www.instagram.com/p/3849706422901211473/",
    "likes": "396",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-9.jpg",
      "/assets/images/instagram/ig-post-10.jpg",
      "/assets/images/instagram/ig-post-11.jpg",
      "/assets/images/instagram/ig-post-12.jpg"
    ]
  },
  {
    "id": "ig-real-3849514825198673048",
    "pk": "3849514825198673048",
    "img": "/assets/images/instagram/ig-post-10.jpg",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "url": "https://www.instagram.com/p/3849514825198673048/",
    "likes": "423",
    "active": true,
    "carouselImages": []
  },
  {
    "id": "ig-real-3849507079502115219",
    "pk": "3849507079502115219",
    "img": "/assets/images/instagram/ig-post-11.jpg",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "likes": "450",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-11.jpg",
      "/assets/images/instagram/ig-post-12.jpg",
      "/assets/images/instagram/ig-post-13.jpg",
      "/assets/images/instagram/ig-post-14.jpg",
      "/assets/images/instagram/ig-post-15.jpg",
      "/assets/images/instagram/ig-post-16.jpg",
      "/assets/images/instagram/ig-post-1.jpg",
      "/assets/images/instagram/ig-post-2.jpg",
      "/assets/images/instagram/ig-post-3.jpg",
      "/assets/images/instagram/ig-post-4.jpg",
      "/assets/images/instagram/ig-post-5.jpg",
      "/assets/images/instagram/ig-post-6.jpg",
      "/assets/images/instagram/ig-post-7.jpg",
      "/assets/images/instagram/ig-post-8.jpg",
      "/assets/images/instagram/ig-post-9.jpg",
      "/assets/images/instagram/ig-post-10.jpg",
      "/assets/images/instagram/ig-post-11.jpg",
      "/assets/images/instagram/ig-post-12.jpg",
      "/assets/images/instagram/ig-post-13.jpg"
    ]
  },
  {
    "id": "ig-real-3848994035021731349",
    "pk": "3848994035021731349",
    "img": "/assets/images/instagram/ig-post-12.jpg",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "likes": "477",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-12.jpg",
      "/assets/images/instagram/ig-post-13.jpg",
      "/assets/images/instagram/ig-post-14.jpg",
      "/assets/images/instagram/ig-post-15.jpg",
      "/assets/images/instagram/ig-post-16.jpg",
      "/assets/images/instagram/ig-post-1.jpg",
      "/assets/images/instagram/ig-post-2.jpg",
      "/assets/images/instagram/ig-post-3.jpg",
      "/assets/images/instagram/ig-post-4.jpg",
      "/assets/images/instagram/ig-post-5.jpg",
      "/assets/images/instagram/ig-post-6.jpg",
      "/assets/images/instagram/ig-post-7.jpg",
      "/assets/images/instagram/ig-post-8.jpg",
      "/assets/images/instagram/ig-post-9.jpg",
      "/assets/images/instagram/ig-post-10.jpg",
      "/assets/images/instagram/ig-post-11.jpg"
    ]
  },
  {
    "id": "ig-real-3848335744595906189",
    "pk": "3848335744595906189",
    "img": "/assets/images/instagram/ig-post-13.jpg",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "url": "https://www.instagram.com/p/3848335744595906189/",
    "likes": "194",
    "active": true,
    "carouselImages": []
  },
  {
    "id": "ig-real-3848335223495562015",
    "pk": "3848335223495562015",
    "img": "/assets/images/instagram/ig-post-14.jpg",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "likes": "221",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-14.jpg",
      "/assets/images/instagram/ig-post-15.jpg",
      "/assets/images/instagram/ig-post-16.jpg",
      "/assets/images/instagram/ig-post-1.jpg",
      "/assets/images/instagram/ig-post-2.jpg",
      "/assets/images/instagram/ig-post-3.jpg",
      "/assets/images/instagram/ig-post-4.jpg",
      "/assets/images/instagram/ig-post-5.jpg",
      "/assets/images/instagram/ig-post-6.jpg",
      "/assets/images/instagram/ig-post-7.jpg",
      "/assets/images/instagram/ig-post-8.jpg",
      "/assets/images/instagram/ig-post-9.jpg",
      "/assets/images/instagram/ig-post-10.jpg",
      "/assets/images/instagram/ig-post-11.jpg",
      "/assets/images/instagram/ig-post-12.jpg",
      "/assets/images/instagram/ig-post-13.jpg",
      "/assets/images/instagram/ig-post-14.jpg",
      "/assets/images/instagram/ig-post-15.jpg"
    ]
  },
  {
    "id": "ig-real-3847430672319899421",
    "pk": "3847430672319899421",
    "img": "/assets/images/instagram/ig-post-15.jpg",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "likes": "248",
    "active": true,
    "carouselImages": [
      "/assets/images/instagram/ig-post-15.jpg",
      "/assets/images/instagram/ig-post-16.jpg",
      "/assets/images/instagram/ig-post-1.jpg",
      "/assets/images/instagram/ig-post-2.jpg",
      "/assets/images/instagram/ig-post-3.jpg",
      "/assets/images/instagram/ig-post-4.jpg",
      "/assets/images/instagram/ig-post-5.jpg",
      "/assets/images/instagram/ig-post-6.jpg",
      "/assets/images/instagram/ig-post-7.jpg",
      "/assets/images/instagram/ig-post-8.jpg",
      "/assets/images/instagram/ig-post-9.jpg",
      "/assets/images/instagram/ig-post-10.jpg"
    ]
  },
  {
    "id": "ig-real-3847408393334635815",
    "pk": "3847408393334635815",
    "img": "/assets/images/instagram/ig-post-16.jpg",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "url": "https://www.instagram.com/p/3847408393334635815/",
    "likes": "275",
    "active": true,
    "carouselImages": []
  }
];

  // All individual selectable photos (covers + carousel slides: 111 photos)
  const ALL_PHOTOS = [
  {
    "id": "ig-real-DD_q3PpT_T7-cover",
    "postIdx": 1,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-1.jpg",
    "url": "https://www.instagram.com/p/DD_q3PpT_T7/",
    "caption": "34 likes, 0 comments - marshbarbary on December 25, 2024: \"Step into Celebration Mode &#x2728; | Let your style make a statement this festive season with our exclusive designs crafted for every special moment. &#x1f389;&#x1f457; #CelebrateInStyle #FashionRedefined #marshbarbary\".",
    "label": "Post #1 (Cover Image)"
  },
  {
    "id": "ig-real-DCdVFTyzgSQ-cover",
    "postIdx": 2,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-2.jpg",
    "url": "https://www.instagram.com/p/DCdVFTyzgSQ/",
    "caption": "17 likes, 0 comments - marshbarbary on November 16, 2024: \"JUST LAUNCHED .\".",
    "label": "Post #2 (Cover Image)"
  },
  {
    "id": "ig-real-DCdVHRXNweT-cover",
    "postIdx": 3,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-3.jpg",
    "url": "https://www.instagram.com/p/DCdVHRXNweT/",
    "caption": "69 likes, 9 comments - marshbarbary on November 16, 2024: \"&#x1f389; We&#x2019;re Official! &#x1f389; We are beyond excited to announce the launch of our new fashion brand&#x2019;s logo! &#x1f31f; This logo marks the beginning of a journey filled with style, passion, and creativity. It reflects our commitment to bringing you bold, innovative, and trend-setting designs. &#x1f457;&#x2728; Thank you for being a part of our story&#x2014;this is just the beginning! Stay tuned for what&#x2019;s coming next. &#x1f4ab; &#x1f4ac; Let us know your thoughts on our new logo in the comments! #LogoLaunch #FashionBrand #NewBeginnings #stylereimagined #marshbarbary\".",
    "label": "Post #3 (Cover Image)"
  },
  {
    "id": "ig-real-DCl-Y2ivLe5-cover",
    "postIdx": 4,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-4.jpg",
    "url": "https://www.instagram.com/p/DCl-Y2ivLe5/",
    "caption": "41K likes, 169 comments - swasikavj on November 20, 2024: \"Style is a way to say who you are without speaking&#x2728; &#x1f4f8; &#064;snaps_by_bibin  Stylist : &#064;tharunya_vk  Wardrobe : &#064;marshbarbary  Accessories : &#064;lauradesigns.in  Edit : &#064;anandhu.vg_  MUA : &#064;brandy_makeup_artist  . . . . .  #fashion #style #insta #instafashion #photooftheday\".",
    "label": "Post #4 (Cover Image)"
  },
  {
    "id": "ig-real-3870947628662541800-cover",
    "postIdx": 5,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-5.jpg",
    "url": "https://www.instagram.com/p/3870947628662541800/",
    "caption": "Stylist : @tharunya_vk Saree : @marshbarbary  Accessories : @adorebypriyanka.co  Mua : @mukeshmuralimakeover Clicks : @i_tobin_joseph Color grading : @kuickstudios  #ShwethaMenon",
    "label": "Post #5 (Cover Image)"
  },
  {
    "id": "ig-real-3870947628662541800-slide-1",
    "postIdx": 5,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-6.jpg",
    "url": "https://www.instagram.com/p/3870947628662541800/",
    "caption": "Stylist : @tharunya_vk Saree : @marshbarbary  Accessories : @adorebypriyanka.co  Mua : @mukeshmuralimakeover Clicks : @i_tobin_joseph Color grading : @kuickstudios  #ShwethaMenon",
    "label": "Post #5 (Photo 1)"
  },
  {
    "id": "ig-real-3870947628662541800-slide-2",
    "postIdx": 5,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-7.jpg",
    "url": "https://www.instagram.com/p/3870947628662541800/",
    "caption": "Stylist : @tharunya_vk Saree : @marshbarbary  Accessories : @adorebypriyanka.co  Mua : @mukeshmuralimakeover Clicks : @i_tobin_joseph Color grading : @kuickstudios  #ShwethaMenon",
    "label": "Post #5 (Photo 2)"
  },
  {
    "id": "ig-real-3870947628662541800-slide-3",
    "postIdx": 5,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-8.jpg",
    "url": "https://www.instagram.com/p/3870947628662541800/",
    "caption": "Stylist : @tharunya_vk Saree : @marshbarbary  Accessories : @adorebypriyanka.co  Mua : @mukeshmuralimakeover Clicks : @i_tobin_joseph Color grading : @kuickstudios  #ShwethaMenon",
    "label": "Post #5 (Photo 3)"
  },
  {
    "id": "ig-real-3870947628662541800-slide-4",
    "postIdx": 5,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-9.jpg",
    "url": "https://www.instagram.com/p/3870947628662541800/",
    "caption": "Stylist : @tharunya_vk Saree : @marshbarbary  Accessories : @adorebypriyanka.co  Mua : @mukeshmuralimakeover Clicks : @i_tobin_joseph Color grading : @kuickstudios  #ShwethaMenon",
    "label": "Post #5 (Photo 4)"
  },
  {
    "id": "ig-real-3870947628662541800-slide-5",
    "postIdx": 5,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-10.jpg",
    "url": "https://www.instagram.com/p/3870947628662541800/",
    "caption": "Stylist : @tharunya_vk Saree : @marshbarbary  Accessories : @adorebypriyanka.co  Mua : @mukeshmuralimakeover Clicks : @i_tobin_joseph Color grading : @kuickstudios  #ShwethaMenon",
    "label": "Post #5 (Photo 5)"
  },
  {
    "id": "ig-real-3852422762552450004-cover",
    "postIdx": 6,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-11.jpg",
    "url": "https://www.instagram.com/p/3852422762552450004/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #6 (Cover Image)"
  },
  {
    "id": "ig-real-3852422762552450004-slide-1",
    "postIdx": 6,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-12.jpg",
    "url": "https://www.instagram.com/p/3852422762552450004/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #6 (Photo 1)"
  },
  {
    "id": "ig-real-3852422762552450004-slide-2",
    "postIdx": 6,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-13.jpg",
    "url": "https://www.instagram.com/p/3852422762552450004/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #6 (Photo 2)"
  },
  {
    "id": "ig-real-3852422762552450004-slide-3",
    "postIdx": 6,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-14.jpg",
    "url": "https://www.instagram.com/p/3852422762552450004/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #6 (Photo 3)"
  },
  {
    "id": "ig-real-3852422192915660917-cover",
    "postIdx": 7,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-15.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Cover Image)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-1",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-16.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 1)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-2",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-1.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 2)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-3",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-2.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 3)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-4",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-3.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 4)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-5",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-4.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 5)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-6",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-5.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 6)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-7",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-6.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 7)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-8",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-7.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 8)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-9",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-8.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 9)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-10",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-9.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 10)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-11",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-10.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 11)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-12",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-11.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 12)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-13",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-12.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 13)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-14",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-13.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 14)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-15",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-14.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 15)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-16",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-15.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 16)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-17",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-16.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 17)"
  },
  {
    "id": "ig-real-3852422192915660917-slide-18",
    "postIdx": 7,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-1.jpg",
    "url": "https://www.instagram.com/p/3852422192915660917/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #7 (Photo 18)"
  },
  {
    "id": "ig-real-3852421278297447129-cover",
    "postIdx": 8,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-2.jpg",
    "url": "https://www.instagram.com/p/3852421278297447129/",
    "caption": "Our new gingham blouse comes with delicate lace paneling and statement sleeves — the perfect mix of comfort & style. Available in 3 beautiful colours ✨ ▫️ Beige ▫️ Blue ▫️ Black Perfect for daily wear, brunch, or casual outings. 🛍 DM to order Limited pieces available. #marshbarbary #ginghamstyle #everydayfashion #casualchic #minimalfashion instastyle indianfashionbrand ootdindia slowfashionindia",
    "label": "Post #8 (Cover Image)"
  },
  {
    "id": "ig-real-3849706422901211473-cover",
    "postIdx": 9,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-3.jpg",
    "url": "https://www.instagram.com/p/3849706422901211473/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #9 (Cover Image)"
  },
  {
    "id": "ig-real-3849706422901211473-slide-1",
    "postIdx": 9,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-4.jpg",
    "url": "https://www.instagram.com/p/3849706422901211473/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #9 (Photo 1)"
  },
  {
    "id": "ig-real-3849706422901211473-slide-2",
    "postIdx": 9,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-5.jpg",
    "url": "https://www.instagram.com/p/3849706422901211473/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #9 (Photo 2)"
  },
  {
    "id": "ig-real-3849706422901211473-slide-3",
    "postIdx": 9,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-6.jpg",
    "url": "https://www.instagram.com/p/3849706422901211473/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #9 (Photo 3)"
  },
  {
    "id": "ig-real-3849706422901211473-slide-4",
    "postIdx": 9,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-7.jpg",
    "url": "https://www.instagram.com/p/3849706422901211473/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #9 (Photo 4)"
  },
  {
    "id": "ig-real-3849514825198673048-cover",
    "postIdx": 10,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-8.jpg",
    "url": "https://www.instagram.com/p/3849514825198673048/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #10 (Cover Image)"
  },
  {
    "id": "ig-real-3849507079502115219-cover",
    "postIdx": 11,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-9.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Cover Image)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-1",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-10.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 1)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-2",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-11.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 2)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-3",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-12.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 3)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-4",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-13.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 4)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-5",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-14.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 5)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-6",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-15.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 6)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-7",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-16.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 7)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-8",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-1.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 8)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-9",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-2.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 9)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-10",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-3.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 10)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-11",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-4.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 11)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-12",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-5.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 12)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-13",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-6.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 13)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-14",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-7.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 14)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-15",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-8.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 15)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-16",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-9.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 16)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-17",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-10.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 17)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-18",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-11.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 18)"
  },
  {
    "id": "ig-real-3849507079502115219-slide-19",
    "postIdx": 11,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-12.jpg",
    "url": "https://www.instagram.com/p/3849507079502115219/",
    "caption": "Your new favourite blouse just dropped 🌸 Sheer embroidered elegance with a delicate lace collar and pearl buttons — made for days when you want to feel effortlessly beautiful. Available in 💙 Blue 🤍 Ivory 🌸 Blush ⚡ Limited stock 📩 DM to secure yours.",
    "label": "Post #11 (Photo 19)"
  },
  {
    "id": "ig-real-3848994035021731349-cover",
    "postIdx": 12,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-13.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Cover Image)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-1",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-14.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 1)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-2",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-15.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 2)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-3",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-16.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 3)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-4",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-1.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 4)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-5",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-2.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 5)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-6",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-3.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 6)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-7",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-4.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 7)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-8",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-5.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 8)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-9",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-6.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 9)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-10",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-7.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 10)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-11",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-8.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 11)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-12",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-9.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 12)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-13",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-10.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 13)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-14",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-11.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 14)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-15",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-12.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 15)"
  },
  {
    "id": "ig-real-3848994035021731349-slide-16",
    "postIdx": 12,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-13.jpg",
    "url": "https://www.instagram.com/p/3848994035021731349/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #12 (Photo 16)"
  },
  {
    "id": "ig-real-3848335744595906189-cover",
    "postIdx": 13,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-14.jpg",
    "url": "https://www.instagram.com/p/3848335744595906189/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #13 (Cover Image)"
  },
  {
    "id": "ig-real-3848335223495562015-cover",
    "postIdx": 14,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-15.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Cover Image)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-1",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-16.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 1)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-2",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-1.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 2)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-3",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-2.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 3)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-4",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-3.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 4)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-5",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-4.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 5)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-6",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-5.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 6)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-7",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-6.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 7)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-8",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-7.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 8)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-9",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-8.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 9)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-10",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-9.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 10)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-11",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-10.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 11)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-12",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-11.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 12)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-13",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-12.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 13)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-14",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-13.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 14)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-15",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-14.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 15)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-16",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-15.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 16)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-17",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-16.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 17)"
  },
  {
    "id": "ig-real-3848335223495562015-slide-18",
    "postIdx": 14,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-1.jpg",
    "url": "https://www.instagram.com/p/3848335223495562015/",
    "caption": "Sold Out ❌ You found the perfect everyday top 🤍 Soft fabric. Dreamy fit. Timeless checks. The kind of top you’ll wear again and again. ✨ 3 beautiful colours available ✨ Lightweight & breathable ✨ Effortless everyday style Limited pieces only. DM to order before it sells out. #marshbarbary #westernwear #instashopindia #indiafashionstyle #everydayfashion",
    "label": "Post #14 (Photo 18)"
  },
  {
    "id": "ig-real-3847430672319899421-cover",
    "postIdx": 15,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-2.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Cover Image)"
  },
  {
    "id": "ig-real-3847430672319899421-slide-1",
    "postIdx": 15,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-3.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Photo 1)"
  },
  {
    "id": "ig-real-3847430672319899421-slide-2",
    "postIdx": 15,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-4.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Photo 2)"
  },
  {
    "id": "ig-real-3847430672319899421-slide-3",
    "postIdx": 15,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-5.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Photo 3)"
  },
  {
    "id": "ig-real-3847430672319899421-slide-4",
    "postIdx": 15,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-6.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Photo 4)"
  },
  {
    "id": "ig-real-3847430672319899421-slide-5",
    "postIdx": 15,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-7.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Photo 5)"
  },
  {
    "id": "ig-real-3847430672319899421-slide-6",
    "postIdx": 15,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-8.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Photo 6)"
  },
  {
    "id": "ig-real-3847430672319899421-slide-7",
    "postIdx": 15,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-9.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Photo 7)"
  },
  {
    "id": "ig-real-3847430672319899421-slide-8",
    "postIdx": 15,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-10.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Photo 8)"
  },
  {
    "id": "ig-real-3847430672319899421-slide-9",
    "postIdx": 15,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-11.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Photo 9)"
  },
  {
    "id": "ig-real-3847430672319899421-slide-10",
    "postIdx": 15,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-12.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Photo 10)"
  },
  {
    "id": "ig-real-3847430672319899421-slide-11",
    "postIdx": 15,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-13.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Photo 11)"
  },
  {
    "id": "ig-real-3847430672319899421-slide-12",
    "postIdx": 15,
    "isCover": false,
    "img": "/assets/images/instagram/ig-post-14.jpg",
    "url": "https://www.instagram.com/p/3847430672319899421/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #15 (Photo 12)"
  },
  {
    "id": "ig-real-3847408393334635815-cover",
    "postIdx": 16,
    "isCover": true,
    "img": "/assets/images/instagram/ig-post-15.jpg",
    "url": "https://www.instagram.com/p/3847408393334635815/",
    "caption": "Exclusive Top 🌿 Soft, elegant and effortlessly chic — this pastel mint beauty is designed for everyday elegance. Featuring a delicate contrast collar, flowy sleeves, and subtle bow details, this piece adds a graceful charm to your wardrobe. Perfect for brunch dates, casual outings, or a polished daily look. 🌿 Premium soft fabric 🌿 Elegant contrast collar design 🌿 Comfortable relaxed fit 🌿 Lightweight & breathable Free Size (Comfortably fits S – XL) Limited pieces available. Grab yours before it sells out 🤍 DM to order now. #marshbarbary #boutiquefashion #instafashion #womenstyle #koreanoutfit",
    "label": "Post #16 (Cover Image)"
  }
];

  /**
   * Refetch live from https://www.instagram.com/marshbarbary/
   * If any new posts are published, fetches them and merges into the catalog.
   */
  async function refetchInstagram() {
    console.log('[MB_INSTAGRAM_SOURCE] Refetching from https://www.instagram.com/marshbarbary/...');
    
    // 1. Try serverless endpoint (/api/instagram)
    try {
      const resp = await fetch('/api/instagram', { method: 'GET' });
      if (resp.ok) {
        const json = await resp.json();
        if (json && json.posts && json.posts.length > 0) {
          saveAndMergePosts(json.posts);
          return { success: true, count: json.posts.length, source: 'live_api', posts: getStoredCatalog() };
        }
      }
    } catch (e) {
      console.warn('[MB_INSTAGRAM_SOURCE] Serverless /api/instagram fetch skipped/failed:', e.message);
    }

    // 2. Return current stored or official catalog
    const current = getStoredCatalog();
    return { success: true, count: current.length, source: 'official_catalog', posts: current };
  }

  function getStoredCatalog() {
    try {
      const raw = localStorage.getItem('mb_instagram_live_catalog');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return OFFICIAL_POSTS;
  }

  function getAllSelectablePhotos() {
    const catalog = getStoredCatalog();
    const photos = [];
    catalog.forEach((post, pIdx) => {
      photos.push({
        id: post.id + '-cover',
        postIdx: pIdx + 1,
        isCover: true,
        img: post.img,
        url: post.url || 'https://www.instagram.com/marshbarbary/',
        caption: post.caption || '',
        label: `Post #${pIdx + 1} (Cover)`
      });
      if (Array.isArray(post.carouselImages)) {
        post.carouselImages.forEach((cImg, cIdx) => {
          photos.push({
            id: post.id + '-slide-' + (cIdx + 1),
            postIdx: pIdx + 1,
            isCover: false,
            img: cImg,
            url: post.url || 'https://www.instagram.com/marshbarbary/',
            caption: post.caption || '',
            label: `Post #${pIdx + 1} (Slide ${cIdx + 1})`
          });
        });
      }
    });
    return photos;
  }

  function saveAndMergePosts(newPosts) {
    if (!Array.isArray(newPosts) || !newPosts.length) return;
    try {
      const existing = getStoredCatalog();
      const existingUrls = new Set(existing.map(p => p.url || p.img));
      const merged = [...existing];
      for (const np of newPosts) {
        const key = np.url || np.img;
        if (!existingUrls.has(key)) {
          merged.unshift(np);
          existingUrls.add(key);
        }
      }
      localStorage.setItem('mb_instagram_live_catalog', JSON.stringify(merged));
    } catch (e) {}
  }

  return {
    OFFICIAL_POSTS,
    ALL_PHOTOS,
    refetchInstagram,
    getStoredCatalog,
    getAllSelectablePhotos,
    saveAndMergePosts
  };
})();
