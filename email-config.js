// ============================================================
// email-config.js — ARC Journals reviewer email settings (Task 47)
// ============================================================
// সাইটের মালিক শুধু এই ফাইলটাই এডিট করবেন: EmailJS-এর ২টি টেমপ্লেটের
// Template ID নিচের দুটি লাইনে বসিয়ে দিন। এরপর reviewer.html,
// reviewer-admin.html ও reviewer-dashboard.html — তিনটি পেজেই ইমেইল
// স্বয়ংক্রিয়ভাবে চালু হয়ে যাবে।
//
//   adminTemplateId  = টেমপ্লেট-১ → অ্যাডমিনদের অ্যালার্ট ইমেইল
//                      (নতুন আবেদন এলো, রিভিউ জমা হলো — যাবে
//                      ssbcpoint@gmail.com ও zulfiquarcyberlaw@gmail.com-এ)
//   userTemplateId   = টেমপ্লেট-২ → আবেদনকারী/রিভিউয়ারের ইমেইল
//                      (আবেদন এপ্রুভ/রিজেক্ট, রিভিউ-রিকুয়েস্ট,
//                      কারেকশন অ্যাপ্লাই ইত্যাদি)
//
// Template ID-টা EmailJS Dashboard → Email Services নয়, Email Templates
// ট্যাবে প্রতিটি টেমপ্লেটের পাশে লেখা থাকে (যেমন: template_a1b2c3d)।
//
// দুটি টেমপ্লেটেই Subject-এ {{subject}} আর বডিতে {{message}} ব্যবহার
// করা থাকলেই সব ইমেইল কাজ করবে। ফাঁকা রাখলে সেই ইমেইলগুলো চুপচাপ
// স্কিপ হয় — সাইটের অন্য সব কিছু আগের মতোই চলে।
//
// (উন্নত বিকল্প: reviewer-admin.html-এর "Email templates" বক্সে আইডি
// বসালে সেটা localStorage-এ সেভ হয়ে এই ফাইলের মানের উপরে বসে যায় —
// তবে সেটা শুধু সেই ব্রাউজারেই কাজ করে, তাই সব পেজের জন্য এই ফাইলে
// বসানোই সবচেয়ে নিরাপদ।)
// ============================================================

window.ARC_EMAIL = {
  serviceId: "service_2d8znb7",          // আপনার EmailJS Service ID (আগে থেকেই আছে)
  publicKey: "ttN27BmvjDkBRaCDP",        // EmailJS Public Key (আগে থেকেই আছে)

  adminTemplateId: "template_2l9t2j8",                   // ← এখানে টেমপ্লেট-১ এর আইডি বসান
  userTemplateId: "template_oy7ynfj"                     // ← এখানে টেমপ্লেট-২ এর আইডি বসান
};
