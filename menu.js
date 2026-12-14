// menu.js - Dynamic menu with Donate dropdown (click toggles on all devices, hover works on desktop)
// v3 — admins get a shield icon in the top bar and the button opens the admin dashboard (see ADMIN_EMAILS + initAccountButton below).
// v4 — সাব-ডোমেইন সাপোর্ট (Task 46): hostname দেখে মেনু-লিংক সঠিক ডোমেইনে যায়।
// v5 — চূড়ান্ত সিদ্ধান্ত (Task 46b): reviewer পেজগুলো মূল জার্নাল সাইটেই
//      থাকবে — মেনুতে "Apply as Reviewer" এখন এই সাইটের reviewer.html-এই
//      যায় (relative লিংক)। ভবিষ্যতে কখনো reviewer সাব-ডোমেইনে সাইট তুললেও
//      একই ফাইল কাজ করবে: ওখানে hostname দেখে অ্যাপ্লাই-পেজ=index.html আর
//      Home/Journals ইত্যাদি মূল সাইটের অ্যাবসোলিউট লিংক হয়ে যাবে।
(function() {
  /* ============================================================
     v5 — REVIEWER MENU CONFIG (Task 46b)
     ------------------------------------------------------------
     • reviewer পেজগুলো মূল সাইটেই থাকে — Apply as Reviewer →
       reviewer.html, Reviewer Profiles → reviewers.html (relative)
     • SITE_BASE      = মূল জার্নাল সাইটের ঠিকানা (Home, Articles,
       Journals, Submit, Donate, login, profile ইত্যাদি পেজ এখানেই)
     • REVIEWER_HOST  = শুধু তখনই দরকার যদি এই ফাইলটা কখনো reviewer
       সাব-ডোমেইনে ডিপ্লয় করা হয় — তখন বর্তমান hostname-এর সাথে মিলিয়ে
       ব্রাউজার বুঝবে reviewer সাইটে আছে, আর মূল-সাইটের মেনু লিংকগুলো
       অ্যাবসোলিউট URL (SITE_BASE) হয়ে যাবে। মূল সাইটে চললে সব relative।
     ============================================================ */
  var SITE_BASE = "https://journal.anweshon.com";
  var REVIEWER_HOST = "reviewer.anweshon.com";
  var IS_REVIEWER_SITE = (location.hostname || "").toLowerCase() === REVIEWER_HOST;

  /* মূল-সাইটের পেজের লিংক: reviewer সাইটে চললে অ্যাবসোলিউট, নাহলে relative */
  function siteLink(page) {
    return IS_REVIEWER_SITE ? SITE_BASE + "/" + page : page;
  }
  /* অ্যাপ্লাই-পেজের নাম: মূল সাইটে reviewer.html,
     reviewer সাব-ডোমেইনে (ভবিষ্যতে হলে) index.html */
  function revApplyPage() {
    return IS_REVIEWER_SITE ? "index.html" : "reviewer.html";
  }
    // ===== ফেভিকন: menu.js সব পেজে লোড হয়, তাই এক জায়গায় দিলেই সব পেজে সেট হয়ে যাবে =====
  (function () {
    if (document.querySelector("link[rel='icon']")) return;
    var link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/svg+xml';
    link.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230a2540'/%3E%3Ctext x='32' y='41' font-family='Georgia,serif' font-size='24' font-weight='bold' fill='%23ebc7b5' text-anchor='middle'%3EARC%3C/text%3E%3C/svg%3E";
    document.head.appendChild(link);
  })();
  function getMenuHTML() {
    return `
      <a href="${siteLink('index.html')}">Home</a>
      <a href="${siteLink('articles.html')}">Articles</a>
      <a href="${siteLink('journals.html')}">Journals</a>
      <a href="${siteLink('archive.html')}">Archive</a>
      <a href="${siteLink('books.html')}">Books</a>
      <a href="${siteLink('news.html')}">News</a>
      <a href="${siteLink('about.html')}">About</a>
      <a href="${siteLink('services.html')}">Services</a>
      <a href="${siteLink('submit.html')}">Submit</a>
      <a href="${revApplyPage()}">Apply as Reviewer</a>
      <a href="reviewers.html">Reviewer Profiles</a>
      <div class="dropdown" id="donateDropdownContainer">
        <a href="javascript:void(0);" class="dropbtn" id="donateBtn">Donate <i class="fas fa-chevron-down"></i></a>
        <div class="dropdown-content" id="donateDropdown">
          <a href="${siteLink('donate-one-time.html')}"><i class="fas fa-hand-holding-usd"></i> One-time Donation</a>
          <a href="${siteLink('donate-monthly.html')}"><i class="fas fa-calendar-check"></i> Monthly Donation</a>
          <a href="${siteLink('donate-research.html')}"><i class="fas fa-flask"></i> Research Grant Support</a>
          <a href="${siteLink('donate-openaccess.html')}"><i class="fas fa-unlock-alt"></i> Open Access Fund</a>
          <a href="${siteLink('sponsor-article.html')}"><i class="fas fa-star"></i> Sponsor an Article</a>
        </div>
      </div>
    `;
  }

  function loadMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
      navLinks.innerHTML = getMenuHTML();
      attachDropdownToggle();
    }
  }

  function attachDropdownToggle() {
    const donateBtn = document.getElementById('donateBtn');
    const dropdown = document.getElementById('donateDropdown');
    if (!donateBtn || !dropdown) return;

    // সব ডিভাইসে ক্লিক টগল যোগ করা
    donateBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();

      // বর্তমানে ড্রপডাউন খোলা আছে কি না
      const isOpen = dropdown.style.display === 'block';
      // সব ড্রপডাউন বন্ধ করে (পেজে অন্য কোনো ড্রপডাউন থাকলে)
      document.querySelectorAll('.dropdown-content').forEach(dd => dd.style.display = 'none');

      if (!isOpen) {
        dropdown.style.display = 'block';
      } else {
        dropdown.style.display = 'none';
      }
    });

    // বাইরে ক্লিক করলে বন্ধ
    document.addEventListener('click', function(e) {
      const container = document.getElementById('donateDropdownContainer');
      if (container && !container.contains(e.target)) {
        dropdown.style.display = 'none';
      }
    });
  }

  // Active menu highlight (v4: অ্যাবসোলিউট URL থাকলেও pathname-এর শেষ অংশ মিলিয়ে কাজ করে)
  function setActiveMenuItem() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('#navLinks a');
    links.forEach(link => {
      const href = link.getAttribute('href') || '';
      const linkPage = href.split('/').pop().split('?')[0];
      if (linkPage === currentPage) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  /* ============================================================
     v2 — টপ-বারের "Log In" বাটন (সাইটের একমাত্র লগইন বাটন)
     ------------------------------------------------------------
     প্রতি পেজের top-bar-এ থাকা .login-link বাটনটি এখানে নিয়ন্ত্রিত হয়:
       • লগআউট অবস্থায় → "Log In" → login.html?next=<এই পেজ> (লগইন করে
         স্বয়ংক্রিয়ভাবে এই পেজেই ফিরে আসবে)
       • লগইন অবস্থায়  → ব্যবহারকারীর নাম → profile.html
     admin-login.html এখন শুধু অ্যাডমিনদের জন্য — ওই পেজ নিজেই যাচাই
     করে, তাই এই বাটন কখনো ওখানে পাঠায় না।
     Firebase লোড ব্যর্থ হলে বাটন login.html-এই থাকে — কখনো ভাঙা
     বা অ্যাডমিন-লগইনে যাওয়া অবস্থায় পড়ে না।
     ============================================================ */
  /* ============================================================
     v3 — ADMIN ACCOUNTS
     Keep in sync with admin-login.html, admin.html, login.html,
     profile.html and the Firestore rules (firestore-rules.txt).
     ============================================================ */
  var ADMIN_EMAILS = ["ssbcpoint@gmail.com", "zulfiquarcyberlaw@gmail.com"];
  function isAdminEmail(e) {
    return ADMIN_EMAILS.indexOf(String(e || "").trim().toLowerCase()) !== -1;
  }

  function initAccountButton() {
    var link = document.querySelector('.login-link');
    if (!link) return; /* এই পেজে top-bar/বাটন নেই (যেমন admin প্যানেল) */

    var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

    function escVal(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }
    function loginHref() {
      /* v4: reviewer সাব-ডোমেইনে login.html নেই — লগইন সবসময় মূল সাইটেই হয় */
      if (IS_REVIEWER_SITE) return SITE_BASE + '/login.html';
      if (page === 'login.html') return 'login.html';
      return 'login.html?next=' + encodeURIComponent(page || 'index.html');
    }
    function shortName(n) {
      var parts = String(n || '').trim().split(/\s+/).filter(Boolean);
      if (!parts.length) return 'My Profile';
      var two = parts.slice(0, 2).join(' ');
      return two.length > 24 ? parts[0] : two;
    }

    function paintLoggedOut() {
      link.innerHTML = '<i class="fas fa-user-shield"></i> Log In';
      link.href = loginHref();
      link.title = 'Log in or create an account';
    }

    function paintLoggedIn(name) {
      link.innerHTML = '<i class="fas fa-user-circle"></i> ' + escVal(shortName(name));
      link.href = siteLink('profile.html');
      link.title = 'Go to your profile';
    }

    /* v3: the administrator's button — shield icon, opens the admin dashboard */
    function paintAdmin(name) {
      link.innerHTML = '<i class="fas fa-user-shield"></i> ' + escVal(shortName(name));
      link.href = 'admin.html';
      link.title = 'Open the admin dashboard';
    }

    /* ডিফল্ট স্টেট (Firebase চেক হওয়ার আগেই): লগআউট */
    paintLoggedOut();

    /* Firebase সেশন চেক — ব্যর্থ হলে উপরের ডিফল্টই থাকে (নিরাপদ) */
    Promise.all([
      import('https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js')
    ]).then(function (mods) {
      var firebaseConfig = {
        apiKey: "AIzaSyD89i0iqHXWY6mG1P1ErFkf8Otbunsx6LU",
        authDomain: "my-journal-a0eaa.firebaseapp.com",
        projectId: "my-journal-a0eaa",
        storageBucket: "my-journal-a0eaa.firebasestorage.app",
        messagingSenderId: "577249786861",
        appId: "1:577249786861:web:489745d30cd82b6ca6c5e4"
      };
      var app = mods[0].initializeApp(firebaseConfig);
      var auth = mods[1].getAuth(app);
      var db = mods[2].getFirestore(app);

      mods[1].onAuthStateChanged(auth, function (user) {
        if (!user) { paintLoggedOut(); return; }
        var admin = isAdminEmail(user.email);
        var name = user.displayName || (user.email || 'My Profile').split('@')[0];
        /* users ডকুমেন্ট থেকে পুরো নাম আনার চেষ্টা — ব্যর্থ হলে auth-এর নামই থাকে */
        mods[2].getDoc(mods[2].doc(db, 'users', user.uid)).then(function (snap) {
          if (snap.exists() && snap.data() && snap.data().fullName) name = snap.data().fullName;
        }).catch(function () { /* rules বা নেটওয়ার্ক — auth-এর নামই যথেষ্ট */ })
          .finally(function () { if (admin) { paintAdmin(name); } else { paintLoggedIn(name); } });
      });
    }).catch(function (err) {
      console.warn('[ARC menu] Firebase unavailable — the Log In button keeps its default state:', err);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      loadMenu();
      setActiveMenuItem();
      initAccountButton();
    });
  } else {
    loadMenu();
    setActiveMenuItem();
    initAccountButton();
  }
})();
