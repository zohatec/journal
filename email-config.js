// ============================================================
// email-config.js — ARC Journals reviewer email settings (Task 47)
// ============================================================
// সাইটের মালিক শুধু এই ফাইলটাই এডিট করবেন: EmailJS-এর ২টি টেমপ্লেটের
// Template ID নিচের দুটি লাইনে বসান। এরপর reviewer.html,
// reviewer-admin.html ও reviewer-dashboard.html — তিনটি পেজেই ইমেইল
// স্বয়ংক্রিয়ভাবে চালু হয়ে যাবে।
//
// (টেমপ্লেট আইডি বদলাতে হলে শুধু নিচের দুটি লাইন এডিট করে আবার
// GitHub-এ আপলোড করুন। reviewer-admin.html-এ এখন কোনো টেমপ্লেট বক্স
// নেই — কনফিগারেশন এই ফাইলেই।)
// ============================================================

window.ARC_EMAIL = {
  serviceId: "service_2d8znb7",          // আপনার EmailJS Service ID
  publicKey: "ttN27BmvjDkBRaCDP",        // EmailJS Public Key

  // Template-1 — অ্যাডমিনদের অ্যালার্ট (নতুন আবেদন, রিভিউ জমা —
  // যাবে ssbcpoint@gmail.com ও zulfiquarcyberlaw@gmail.com-এ):
  adminTemplateId: "template_2i9t2j8",

  // Template-2 — আবেদনকারী/রিভিউয়ারের ইমেইল (এপ্রুভ/রিজেক্ট উত্তর,
  // রিভিউ-রিকুয়েস্ট, কারেকশন অ্যাপ্লাই ইত্যাদি):
  userTemplateId: "template_oy7ynfj"
};
