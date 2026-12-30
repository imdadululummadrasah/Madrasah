# ইমদাদুল উলুম মাদ্রাসা — ওয়েবসাইট (ক্লিন সংস্করণ)

খিল্লা-পাড়া, উনকোট, চৌদ্দগ্রাম, কুমিল্লা (স্থাপিত ২০২০)

## যা যা পরিষ্কার ও ঠিক করা হয়েছে
- **`premium-ui.js` অপ্টিমাইজেশন:** ৪টি এমবেডেড base64 JPEG ছবি (যার মধ্যে ২টি ডুপ্লিকেট ছিল) আলাদা করে `assets/slide-1.jpg` ও `assets/slide-2.jpg` হিসেবে কমপ্রেস ও মেটাডেটামুক্ত করে রাখা হয়েছে। ফলে `premium-ui.js` **৫.০২ MB** থেকে কমে মাত্র কয়েক KB হয়েছে।
- **`hisab-template.xlsx` যুক্ত:** `hisab.html`-এর ভাঙা "Excel ছক নামান" লিংকের জন্য সঠিক কলাম ও ড্রপডাউন ভ্যালিডেশনসহ (`হিসাব` ও `নির্দেশিকা` শিট) Excel টেমপ্লেট তৈরি করা হয়েছে।
- **ডুপ্লিকেট ফন্ট লোড বাদ:** `premium-ui.css`-এর অপ্রয়োজনীয় `@import` Google Font লাইনটি সরানো হয়েছে (সব HTML পেজে আগেই `<link>` দিয়ে লোড করা আছে)।
- **Service Worker আপডেট (`sw.js`):** ক্যাশ ভার্সন `madrasa-app-v34`-এ উন্নীত করা হয়েছে, `?v=34` পাথ মিলানো হয়েছে এবং সব পেজেই Service Worker রেজিস্ট্রেশন যুক্ত করা হয়েছে।
- **অ্যাডমিন পেজ SEO সুরক্ষা:** `portal.html`, `hisab.html`, `staff.html` ও `backup.html`-এ `<meta name="robots" content="noindex, nofollow">` যোগ করা হয়েছে।

## ফাইল কাঠামো
- `index.html` — মূল হোমপেজ ও ভর্তি ফর্ম
- `result.html` — পরীক্ষার ফলাফল দেখুন
- `archive.html` — ভিডিও ও ফটো আর্কাইভ
- `portal.html` — অ্যাডমিন পোর্টাল (শিক্ষার্থী ও ফলাফল)
- `hisab.html` — হিসাবের খাতা
- `staff.html` — শিক্ষক ও বেতন
- `backup.html` — ব্যাকআপ কেন্দ্র
- `assets/slide-1.jpg`, `assets/slide-2.jpg` — স্লাইডারের অপ্টিমাইজড ছবি
- `hisab-template.xlsx`, `result-template.xlsx`, `student-template.xlsx` — Excel ইমপোর্ট ছক

## ডিপ্লয়মেন্ট ও নিরাপত্তা নোট
- GitHub Pages অথবা Vercel-এ সরাসরি ফাইলগুলো আপলোড করে হোস্ট করা যাবে।
- Firebase Console-এ গিয়ে **Firestore Security Rules** অবশ্যই যাচাই করুন যাতে write/delete অ্যাক্সেস কেবল অনুমোদিত অ্যাডমিন অ্যাকাউন্টেই সীমাবদ্ধ থাকে।
