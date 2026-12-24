export const projectsData = [
  {
    id: 20,
    slug: "digiteracy",
    name: "Digiteracy",
    shortDescription: "Digital literacy community app on Android with instructor-led lessons, polls, leaderboards, push notifications, and a Django REST backend.",
    fullDescription:
      `
      - Built the native Android app in Kotlin and Jetpack Compose with Material 3 light/dark themes and phone/tablet layouts
      - Added verified Instructor and learner roles, a community feed with posts, reactions, comments, polls, and photo/video playback via Media3 ExoPlayer
      - Built weekly, monthly, and all-time leaderboards with points tracking, Google Sign-In (Credential Manager), and Firebase Cloud Messaging push alerts
      - Developed the Django REST Framework + PostgreSQL backend with SimpleJWT auth, cloud media storage, Resend emails, OpenAPI docs, and public API endpoints
      - Built the static web companion at digiteracy.net for public leaderboards, verified instructors, deep links, and Play Store compliance pages
    `,
    skills: [
      "Android", "Kotlin", "Jetpack Compose", "Django REST Framework",
      "PostgreSQL", "Firebase", "REST APIs", "Docker", "Git"
    ],
    liveLink: "https://digiteracy.net",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.asiradnan.digiteracy",
    image: "/projects/digiteracy_feature.webp",
    images: [
      "/projects/digiteracy_feature.webp",
      "/projects/digiteracy_feed.webp",
      "/projects/digiteracy_leaderboard.webp",
      "/projects/digiteracy_profile.webp",
      "/projects/digiteracy_composer.webp"
    ],
    status: "Completed",
    duration: "4 months",
    category: "Android",
    motivation: "Built for a faculty mentor's community initiative to give people one focused place to learn practical online safety and digital literacy from verified instructors.",
    result: "Published on Google Play Store and live at digiteracy.net so instructors can run lessons, polls, and community discussions in one place."
  },
  {
    id: 1,
    slug: "pulsecampus",
    name: "PulseCampus",
    shortDescription: "Modern college management web app with role-based access, clubs, forums, and announcements.",
    fullDescription:
      `
      - Built a comprehensive college management system using Django, deployed via Gunicorn and Nginx on AWS
      - Implemented RBAC to manage departments, classes, clubs, noticeboards, and forum posts with comments and rate limiting
      - Deployed PostgreSQL on Amazon RDS for scalable database management and served user media via Amazon S3
      - Integrated Celery with Redis to process asynchronous email notifications via Amazon SES as background jobs
      - Configured GitHub Actions CI/CD pipelines spinning up live PostgreSQL and Redis service containers for automated testing
      - Achieved 98% code coverage across views, models, permissions, and asynchronous Celery tasks
    `,
    skills: [
      "Django", "Celery", "Redis", "AWS", "PostgreSQL",
      "Python", "Docker", "CI/CD", "Nginx", "HTML", "CSS", "JavaScript", "Git"
    ],
    githubLink: "https://github.com/asiradnan/PulseCampus",
    liveLink: "https://pulsecampus.asiradnan.com/",
    image: "/projects/pulse_campus.webp",
    status: "Completed",
    duration: "4 months",
    category: "Full Stack",
    motivation: "Built to unify fragmented academic workflows—departments, classes, student clubs, official notices, and discussions—into one role-aware platform for principals, teachers, and students.",
    result: "Delivered a production-grade multi-app Django platform on AWS with asynchronous background email processing and 98% automated test coverage."
  },
  {
    id: 2,
    slug: "asir-tasks-web",
    name: "Asir Tasks (Web)",
    shortDescription: "Cross-platform task web app with Android sync, grouped due-date sections, in-browser reminders, and Light/Dark themes.",
    fullDescription:
      `
      - Built the web client for Asir Tasks using Next.js 15 (static export), React 19, Tailwind CSS, and Radix UI primitives
      - Connects to a shared Django REST Framework and PostgreSQL backend using cross-subdomain SSO session and CSRF cookie auth via accounts.asiradnan.com
      - Organizes active tasks automatically into Overdue, Today, Tomorrow, Upcoming, and No date sections alongside a collapsible Completed list, inline search, and a Quick-Add bar with date/time shortcuts
      - Shares live task state with the native Android app, using optimistic completion toggles with Undo toasts and automatic refresh on tab focus
      - Includes deduplicated pop-up and audio reminder alerts with a 2-minute background-tab grace window, plus Light, Dark, and System themes
    `,
    skills: [
      "Next.js", "React", "Tailwind CSS", "Django REST Framework",
      "PostgreSQL", "Python", "JavaScript", "REST APIs", "Git"
    ],
    githubLink: "https://github.com/asiradnan/tasks",
    liveLink: "https://tasks.asiradnan.com",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.asiradnan.asirtasks",
    image: "/projects/asirtasks.webp",
    images: [
      "/projects/asirtasks.webp",
      "/projects/asirtasks_dark.webp"
    ],
    status: "Completed",
    duration: "3 months",
    category: "Full Stack",
    motivation: "Wanted a fast, self-hosted Google Tasks alternative that keeps tasks and reminders in sync between a web client and a native offline-first Android app.",
    result: "Deployed a static Next.js web client at tasks.asiradnan.com sharing a live Django REST Framework API and PostgreSQL database with the published Android app."
  },
  {
    id: 16,
    slug: "asir-tasks-android",
    name: "Asir Tasks (Android)",
    shortDescription: "Offline-first Android task app with Room + WorkManager sync, grouped due-date sections, actionable reminders and Light/Dark (OLED) themes.",
    fullDescription:
      `
      - **Offline-first sync:** Create, edit, and complete tasks offline in Room, then sync automatically in the foreground and background when connectivity returns.
      - **Quick task capture:** One-tap Quick-Add bottom sheet with Today/Tomorrow shortcuts, inline search, swipe-to-complete gestures, and instant undo.
      - **Grouped task sections:** Organizes items automatically into Overdue, Today, Tomorrow, Upcoming, No Date, and Completed.
      - **Actionable reminders:** Exact-alarm notifications with inline **Mark Done** and **Snooze 15m** actions, deep links, and persistence across device reboots.
      - **Light & OLED dark themes:** Crisp light theme and pure OLED dark mode with adaptive layouts for 7-inch and 10-inch tablets.
    `,
    skills: [
      "Android", "Kotlin", "Jetpack Compose", "Room Database",
      "WorkManager", "Retrofit", "Jetpack DataStore", "MVVM", "REST APIs", "Git"
    ],
    githubLink: "https://github.com/asiradnan/tasks-android/",
    liveLink: "https://tasks.asiradnan.com",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.asiradnan.asirtasks",
    videoUrl: "https://youtu.be/2zTL-RYFmWQ",
    image: "/projects/asirtasks_android_promo.webp",
    images: [
      "/projects/asirtasks_android_promo.webp",
      "/projects/asirtasks_android_home_light.webp",
      "/projects/asirtasks_android_home_dark.webp",
      "/projects/asirtasks_android_edit_light.webp",
      "/projects/asirtasks_android_timepicker_dark.webp"
    ],
    status: "Completed",
    duration: "3 months",
    category: "Android",
    motivation: "I was using Google Tasks regularly and wanted to build my own to-do list app that works as well as Google Tasks, but is more lightweight.",
    result: "Published on the Google Play Store and it replaced Google Tasks for me. I use it daily alongside the web version of it."
  },
  {
    id: 3,
    slug: "chotto-url",
    name: "Chotto URL",
    shortDescription: "Full-stack URL shortener with real-time click analytics, Swagger API docs, and Cloud Run deployment.",
    fullDescription:
      `
      - Developed a full-stack URL shortener with a React 19, Vite, and Tailwind CSS frontend connected to a Django REST Framework and PostgreSQL backend
      - Implemented URL deduplication, custom short-code generation, and real-time analytics tracking active links, total links, and click counts
      - Documented REST endpoints with interactive OpenAPI 3 schemas (Swagger UI and ReDoc) via drf-spectacular
      - Containerized the backend with Docker and Gunicorn and automated Docker Hub image publishing via GitHub Actions CI/CD
      - Deployed across Google Cloud Run and Nginx with fast redirect resolution and client-side URL validation
    `,
    skills: [
      "React", "Django REST Framework", "Tailwind CSS", "PostgreSQL",
      "Docker", "Google Cloud", "CI/CD", "Python", "JavaScript", "REST APIs", "Nginx", "Git"
    ],
    githubLink: "https://github.com/asiradnan/url-shortener",
    liveLink: "https://chottourl.asiradnan.com",
    image: "/projects/chotto_url.webp",
    status: "Completed",
    duration: "2 months",
    category: "Full Stack",
    motivation: "Wanted to create a fast, minimalist URL shortening service with live engagement statistics and well-documented REST APIs.",
    result: "Built and deployed a containerized URL shortener with real-time click tracking, automated Docker CI/CD, and interactive Swagger/ReDoc API docs."
  },
  {
    id: 17,
    slug: "coc-upgrade-tracker",
    name: "COC Upgrade Tracker (Android)",
    shortDescription: "Offline Clash of Clans upgrade tracker with multi-account JSON sync, stacked boost math, exact alarms and a live home widget.",
    fullDescription:
      `
      - **Tag-matched clipboard sync:** Paste a village export JSON (or switch back to the app to auto-detect it). Villages match by \`#TAG\`, so pasting never overwrites another account.
      - **Boost-adjusted finish times:** Computes real completion times for overlapping boosts: Builder Potion (10x) + Builder Bite (2x) = 11x, Research Potion (24x) + Study Soup (4x) = 27x, and Clock Tower (10x).
      - **Full village tracking:** Covers Home Village builders (including B.O.B and Goblin Builder), Crafted Defenses, TH18 Guardians, Laboratory (with maxed-lab detection and Goblin Researcher), Pet House, Helper Hut cooldowns, Builder Base, and Star Lab.
      - **Multi-account UI:** Shows exact 12h/24h finish times with compact \`Tomorrow\` / \`Dec 15\` labels, drag-to-reorder village list, looping village pager, undo on delete, and Daylight / Dark themes.
      - **Exact alerts & section toggles:** Schedules exact \`AlarmManager\` notifications when upgrades finish (restored after reboots and updates), with Settings toggles to turn idle tracking or alerts on/off per department.
      - **Live home screen widget:** Shows exact finish times, a live idle \`Chronometer\`, free-slot counts, and active boost status right on your home screen.
    `,
    skills: ["Android", "Kotlin", "Jetpack Compose", "MVVM", "CI/CD", "Git"],
    githubLink: "https://github.com/asiradnan/coc-upgrade-tracker",
    liveLink: "https://cocupgradetracker.asiradnan.com",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.asiradnan.cocupgradetracker",
    videoUrl: "https://youtu.be/4Jv5O1fvA-k",
    image: "/projects/coc_upgrade_tracker_promo.webp",
    images: [
      "/projects/coc_upgrade_tracker_promo.webp",
      "/projects/coc_upgrade_tracker_detail.webp",
      "/projects/coc_upgrade_tracker_detail_dark.webp",
      "/projects/coc_upgrade_tracker_home.webp",
      "/projects/coc_upgrade_tracker_home_dark.webp"
    ],
    status: "Completed",
    duration: "2 months",
    category: "Android",
    motivation: "I played across multiple Clash of Clans accounts and got tired of sitting through the game's loading screen and switching accounts just to check when my builders and labs would finish.",
    result: "Published on the Google Play Store. Now I just glance at the home screen widget or open the app offline to check every account in seconds."
  },
  {
    id: 18,
    slug: "family-shopping-list",
    name: "Family Shopping List",
    shortDescription: "Collaborative multi-family shopping list with signed email invites, SSO auth, and Taka cost tracking.",
    fullDescription:
      `
      - Built a collaborative shopping list web application with a vanilla JavaScript frontend and a containerized Django REST Framework + PostgreSQL backend
      - Integrated cross-subdomain Single Sign-On (SSO) and CSRF-protected cookie authentication across shoppinglist.asiradnan.com and accounts.asiradnan.com
      - Implemented multi-family group management allowing owners to create and rename families, switch active lists, and send cryptographically signed email invitation links (django.core.signing)
      - Added interactive item completion workflows using a native HTML <dialog> modal to record item prices in Taka and automatically compute total family spending
      - Containerized the REST API backend with Docker, uv, and Gunicorn
    `,
    skills: [
      "Django REST Framework", "JavaScript", "PostgreSQL",
      "Django", "Python", "Docker", "REST APIs", "HTML", "CSS", "Git"
    ],
    githubLink: "https://github.com/asiradnan/shoppinglist",
    liveLink: "https://shoppinglist.asiradnan.com",
    image: "/projects/shoppinglist_pending_plus_done.webp",
    images: [
      "/projects/shoppinglist_pending_plus_done.webp",
      "/projects/shoppinglist_adding.webp",
      "/projects/shoppinglist_nofamily_homepage.webp"
    ],
    status: "Completed",
    duration: "1 month",
    category: "Full Stack",
    motivation: "Created to replace scattered family chat messages with a shared, real-time household shopping list that also tracks purchase costs.",
    result: "Deployed a multi-family shopping platform with signed email invitations, centralized .asiradnan.com SSO, and live expense totals."
  },
  {
    id: 19,
    slug: "asir-tracker",
    name: "Asir Tracker",
    shortDescription: "Daily habit and metric range tracker with historical goal preservation, SSO auth, and Docker deployment.",
    fullDescription:
      `
      - Developed a full-stack daily habit and personal metric tracker using Django 6, PostgreSQL, HTML, and CSS
      - Designed custom target-range tracking (min_range to max_range) across 9 measurement units including Kilograms, Taka, Glasses, Steps, Reps, Pages, Minutes, Hours, and Kilometers
      - Preserved historical streak accuracy by snapshotting each tracker's active min/max goal range onto every daily Record at check-in time, ensuring future goal edits never distort past Goal vs. Miss records
      - Integrated centralized cross-subdomain Single Sign-On (SSO) with accounts.asiradnan.com via shared session cookies and a custom shadow User model
      - Containerized for production using Docker (python:3.12-slim + uv), Gunicorn, and WhiteNoise
    `,
    skills: ["Django", "PostgreSQL", "Docker", "Python", "HTML", "CSS", "Git"],
    githubLink: "https://github.com/asiradnan/tracker",
    liveLink: "https://tracker.asiradnan.com",
    image: "/projects/tracker_detail.webp",
    images: [
      "/projects/tracker_detail.webp",
      "/projects/tracker_home.webp",
      "/projects/tracker_create.webp"
    ],
    status: "Completed",
    duration: "1 month",
    category: "Full Stack",
    motivation: "Wanted a focused daily check-in tool that evaluates daily habits against flexible target ranges without losing historical accuracy when goals evolve.",
    result: "Shipped a containerized Django 6 habit and metric tracker with immutable daily goal snapshots and centralized SSO authentication."
  },
  {
    id: 8,
    slug: "periodic-table",
    name: "Periodic Table (Android)",
    shortDescription: "Bilingual (English/Bangla) Android chemistry reference for all 118 elements built with Jetpack Compose.",
    fullDescription:
      `
      - Built an interactive chemistry reference app for all 118 elements using Kotlin, Jetpack Compose, and Material 3
      - Engineered a bilingual English/Bangla localization system translating element names, chemical classifications, states of matter, and numeric properties into Bangla numerals (০–৯)
      - Implemented real-time search supporting element lookup by English name, Bangla script, or atomic symbol
      - Designed adaptive layouts targeting both phones and tablets/foldables (600dp+ breakpoints) with persistent theme and language preferences
      - Configured R8/ProGuard code shrinking and resource optimization for production distribution on Google Play
    `,
    skills: ["Kotlin", "Jetpack Compose", "Android", "MVVM", "Git"],
    githubLink: "https://github.com/asiradnan/Periodic-Table",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.asiradnan.periodictable",
    image: "/projects/periodic_table_android.webp",
    status: "Completed",
    duration: "2 months",
    category: "Android",
    motivation: "Created to provide students with a fast, offline, ad-free periodic table reference featuring native Bangla and English support.",
    result: "Published on Google Play Store with 118 detailed element profiles, instant bilingual search, and responsive phone/tablet layouts."
  },
  {
    id: 4,
    slug: "copypasta",
    name: "CopyPasta",
    shortDescription: "Frictionless cross-device text and file transfer web app powered by Django, Amazon S3, and CloudFront.",
    fullDescription:
      `
      - Built a frictionless cross-device text and file transfer web app using Django and PostgreSQL—requiring zero logins or software installs
      - Integrated Amazon S3 (via django-storages and boto3) with Amazon CloudFront CDN for fast media storage and delivery, paired with automatic S3 file cleanup on deletion
      - Implemented full CRUD key workflows allowing users to create, retrieve, update, or permanently purge shared text and files using a custom key
      - Configured GitHub Actions CI pipeline running automated unit tests and coverage checks on every push
      - Deployed on Amazon EC2 using Gunicorn and Nginx
    `,
    skills: [
      "Django", "PostgreSQL", "AWS", "Python", "CI/CD",
      "Nginx", "HTML", "CSS", "JavaScript", "Git"
    ],
    githubLink: "https://github.com/asiradnan/copypasta",
    liveLink: "https://copypasta.asiradnan.com",
    image: "/projects/copy_pasta.webp",
    status: "Completed",
    duration: "1 month",
    category: "Full Stack",
    motivation: "Built to solve the everyday friction of moving a snippet of text or a file between a phone and a desktop without signing into accounts or connecting cables.",
    result: "Deployed a cloud-backed transfer utility on AWS (EC2, S3, CloudFront) with automated CI testing and instant key-based retrieval."
  },
  {
    id: 9,
    slug: "send-wish",
    name: "Send Wish",
    shortDescription: "Anonymous email greeting web app supporting file attachments, containerized on Google Cloud Run.",
    fullDescription:
      `
      - Built an anonymous email greeting and messaging platform using Django, Python, HTML, and CSS
      - Implemented SMTP email dispatch via Django's EmailMessage API with support for custom subjects, message bodies, and multipart file/image attachments
      - Added real-time delivery status feedback using Django's messages framework
      - Containerized the application with Docker, Gunicorn, and WhiteNoise and deployed serverless containers on Google Cloud Run
    `,
    skills: ["Django", "Python", "Docker", "Google Cloud", "HTML", "CSS", "Git"],
    githubLink: "https://github.com/asiradnan/sendwish",
    liveLink: "https://sendwish.asiradnan.com/",
    image: "/projects/sendwish.webp",
    status: "Completed",
    duration: "1 month",
    category: "Full Stack",
    motivation: "Created to let users send surprise wishes, greetings, and attachments via email without exposing their personal email address.",
    result: "Shipped a containerized Django email service on Google Cloud Run supporting instant anonymous messages and file attachments."
  },
  {
    id: 10,
    slug: "tasbiha",
    name: "Tasbiha (Android)",
    shortDescription: "Offline zero-permission digital dhikr counter with custom targets, daily history, 7 languages with RTL, and left/right-hand layouts.",
    fullDescription:
      `
      - **One-tap counting & undoable reset:** Large primary increment button, decrement control, volume-key counting, and Reset Counter with an instant Undo snackbar.
      - **Built-in & custom dhikr presets:** Includes General, SubhanAllah, Alhamdulillah, and AllahuAkbar with Arabic script, per-dhikr saved counts, and round tracking, plus unlimited custom presets (\`33\`, \`34\`, \`99\`, \`100\`, custom, or no limit).
      - **Daily & lifetime history:** Tracks today's count, lifetime total, and recent daily activity completely offline.
      - **Left-hand & adaptive layouts:** Mirrors thumb controls in both portrait and two-pane landscape/tablet layouts, paired with System, Light, and Dark themes.
      - **Multilingual & mosque-safe feedback:** Localized across 7 languages (English, Arabic, Bengali, Indonesian, Urdu, Turkish, Malay) with full RTL support, toggleable haptics, keep-screen-on, and milestone chimes that respect Silent/Vibrate mode.
    `,
    skills: ["Kotlin", "Jetpack Compose", "Android", "Jetpack DataStore", "MVVM", "Git"],
    githubLink: "https://github.com/asiradnan/Tasbih-Counter",
    liveLink: "https://tasbiha.asiradnan.com",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.asiradnan.tasbihcounter",
    videoUrl: "https://youtu.be/2vl8fXiUFC4",
    image: "/projects/tasbiha_promo.webp",
    images: [
      "/projects/tasbiha_promo.webp",
      "/projects/tasbiha_light_right.webp",
      "/projects/tasbiha_light_left.webp",
      "/projects/tasbiha_dark_right.webp",
      "/projects/tasbiha_dark_history.webp"
    ],
    status: "Completed",
    duration: "1 month",
    category: "Android",
    motivation: "I was learning Jetpack Compose and wanted to practice by building a real app. A clean and simple tasbih counter app felt like the best to start with.",
    result: "What started as a practice project grew into a full Google Play release with zero permissions, 7 languages, left/right-hand layouts, and daily history."
  },
  {
    id: 7,
    slug: "qr-code",
    name: "QR Code",
    shortDescription: "Customizable high-DPI QR code generator with custom colors, deployed via Docker on Google Cloud Run.",
    fullDescription:
      `
      - Built a customizable QR code generator web app using Python, Django, and Pillow
      - Engineered in-memory PNG generation (BytesIO + Base64 encoding) without server disk writes, supporting custom foreground/background colors and dynamic print-resolution scaling
      - Set up automated CI testing with GitHub Actions and containerized deployment to Google Cloud Run via Docker and Google Cloud Build
    `,
    skills: ["Python", "Django", "Docker", "Google Cloud", "CI/CD", "HTML", "CSS", "JavaScript", "Nginx", "Git"],
    githubLink: "https://github.com/asiradnan/qrcode",
    liveLink: "https://qr.asiradnan.com/",
    image: "/projects/qr.webp",
    status: "Completed",
    duration: "1 month",
    category: "Full Stack",
    motivation: "Created to generate high-resolution, color-customized QR codes suitable for large-format printing without watermarks or sign-ups.",
    result: "Deployed a stateless, containerized QR generation tool on Google Cloud Run with automated Cloud Build and GitHub Actions CI."
  },
  {
    id: 11,
    slug: "tic-tac-toe",
    name: "Tic Tac Toe",
    shortDescription: "Interactive Tic Tac Toe game with single-player AI heuristics, move undo, and persistent score tracking.",
    fullDescription:
      `
      - Built a web-based Tic Tac Toe game using vanilla JavaScript, HTML, and CSS supporting both local 2-player and single-player vs. AI modes
      - Implemented rule-based AI win/block heuristics, move confirmation before AI turns, and single-step move undo
      - Added persistent multi-round score tracking, customizable player names, and automatic starting-player rotation for fair rematches
    `,
    skills: ["JavaScript", "HTML", "CSS", "Git"],
    githubLink: "https://github.com/asiradnan/Tic-Tac-Toe",
    liveLink: "https://tictactoe.asiradnan.com/",
    image: "/projects/tictactoe.webp",
    status: "Completed",
    duration: "1 week",
    category: "Mini Projects"
  },
  {
    id: 14,
    slug: "calculator",
    name: "Calculator",
    shortDescription: "Responsive web calculator supporting arithmetic, exponents, modulo, percentages, and Ans recall.",
    fullDescription:
      `
      - Built a responsive web calculator using vanilla JavaScript, HTML, and CSS
      - Implemented standard arithmetic operations alongside exponentiation (^), modulo/remainder (Rem), and percentage (%) evaluation
      - Added previous-answer (Ans) memory recall, scientific notation formatting for large numbers, and an On/Off power state toggle
    `,
    skills: ["JavaScript", "HTML", "CSS", "Git"],
    githubLink: "https://github.com/asiradnan/Calculator",
    liveLink: "https://calculator.asiradnan.com",
    image: "/projects/calculator.webp",
    status: "Completed",
    duration: "1 week",
    category: "Mini Projects"
  }
];

export const getProjectBySlug = (slug) =>
  projectsData.find((p) => p.slug === slug);

export const getProjectById = (id) =>
  projectsData.find((p) => p.id.toString() === String(id));

export const getProjectsBySkill = (skill) => {
  return projectsData.filter(project =>
    project.skills.some(projectSkill =>
      projectSkill.toLowerCase().includes(skill.toLowerCase())
    )
  );
};

export const getSkillsByProject = (projectId) => {
  const project = projectsData.find(p => p.id === projectId);
  return project ? project.skills : [];
};
