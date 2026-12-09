/* SingleStore Partner Training Camp — course content.
   Edit text here; the player (player.js) renders whatever is in COURSE. */
window.COURSE = {
  title: "Partner Training Camp",
  subtitle: "SingleStore partner onboarding",
  passingScore: 80,
  contactEmail: "partners@singlestore.com",
  modules: [
    /* ───────────────────────── WELCOME ───────────────────────── */
    {
      id: "welcome", short: "Welcome", emoji: "🏁", minutes: 3,
      screens: [
        {
          type: "hero",
          kicker: "Welcome to",
          title: "Partner Training Camp",
          lead: "Our job is simple: get you to your first SingleStore win, fast. This course gives you the story, the strategy, and the support to make it happen.",
          bubble: "Hey, I'm SQrL, your Training Camp coach. Let's get you conversation-ready! 🐿️",
          facts: [
            { icon: "⏱️", label: "About 40 minutes" },
            { icon: "🧩", label: "6 short modules" },
            { icon: "🏆", label: "Certification at the end" }
          ]
        },
        {
          type: "requirements",
          kicker: "Before you start",
          title: "Let's make it official ✍️",
          lead: "Training Camp is for partners who are ready to sell. Before you go further, confirm the two agreements below are signed.",
          attest: [
            "My organization has signed the SingleStore Non-Disclosure Agreement (NDA).",
            "My organization has signed the SingleStore Partner Agreement."
          ],
          rulesTitle: "Requirements to sell SingleStore",
          rules: [
            { icon: "✅", title: "Complete this onboarding", text: "Finish all six modules and pass the final certification with a score of 80% or higher." },
            { icon: "🔁", title: "Keep your certification current", text: "Certification renews every year. The annual refresh covers updated guidelines plus new enablement, marketing, and sales updates." }
          ],
          note: "Haven't signed yet? Email partners@singlestore.com and we'll get you set up first."
        },
        {
          type: "path",
          kicker: "How Training Camp works",
          title: "Your path to conversation-ready",
          lead: "Each module is short and ends with a quick knowledge check. Some screens ask you to think about your own customers. Those answers are just for you, and you can send them to us to kick off planning.",
          steps: [
            { emoji: "⚡", title: "Know SingleStore", text: "What we do and why it matters" },
            { emoji: "🎯", title: "Spot the right customer", text: "Signals, industries, and buyers" },
            { emoji: "🗣️", title: "Sell it", text: "The pitch, discovery, and value" },
            { emoji: "📦", title: "Package it", text: "Build offers customers want to buy" },
            { emoji: "🤝", title: "Win together", text: "Bring us in early, especially for events" },
            { emoji: "🧰", title: "Your toolkit", text: "Resources, support, and next steps" },
            { emoji: "🏆", title: "Certify", text: "Score 80% or higher to earn your certificate" }
          ]
        }
      ]
    },

    /* ───────────────────── MODULE 1: KNOW SINGLESTORE ───────────────────── */
    {
      id: "m1", short: "Know SingleStore", emoji: "⚡", minutes: 6, number: 1,
      screens: [
        {
          type: "intro",
          title: "Know SingleStore",
          lead: "Before you can sell it, you need to explain it in one breath. Here's what SingleStore is, how customers buy it, and the proof behind it.",
          goals: ["Explain SingleStore in a sentence", "Know the ways customers deploy and buy", "Have three proof points ready"],
          bubble: "Pro tip: the best partners can explain us in under 20 seconds. Let's get you there."
        },
        {
          type: "content",
          kicker: "The big idea",
          title: "One platform. Real-time everything.",
          blocks: [
            { t: "lead", text: "SingleStore is a distributed SQL database for real-time AI and analytics. It lets customers <b>transact, analyze, and search</b> their data in real time, all in one platform." },
            { t: "p", text: "Most companies run a patchwork of databases: one for transactions, another for analytics, another for search, and now one more for AI. Every extra system adds cost, delay, and things that break. SingleStore replaces the patchwork." },
            { t: "flip", hint: "Tap each card to flip it", cards: [
              { front: "💳 Transact", back: "Handle high volumes of fast transactions as data arrives." },
              { front: "📊 Analyze", back: "Run analytics on live data in milliseconds, not overnight batches." },
              { front: "🔎 Search", back: "Full-text, vector, and hybrid search in the same engine." },
              { front: "🤖 Power AI", back: "Vector embeddings are searchable as soon as they land, so AI apps run on live, governed data." }
            ]}
          ]
        },
        {
          type: "content",
          kicker: "Under the hood",
          title: "What makes it different",
          blocks: [
            { t: "grid", items: [
              { icon: "🧬", title: "Multi-model in one engine", text: "Relational (SQL), JSON, vector, full-text, and time-series data live together. No stitching required." },
              { icon: "🚀", title: "Built for speed at scale", text: "Distributed architecture that scales out on demand and returns fast queries on large datasets." },
              { icon: "🔌", title: "Speaks MySQL", text: "MySQL wire-compatible, so existing tools, drivers, and skills plug right in." },
              { icon: "🌊", title: "Brings data in fast", text: "Built-in pipelines ingest from sources like Kafka, Amazon S3, and MySQL. It can also power apps with data from Snowflake, BigQuery, Databricks, Redshift, or Iceberg." }
            ]}
          ]
        },
        {
          type: "content",
          kicker: "How customers buy",
          title: "Deploy it their way",
          blocks: [
            { t: "duo", items: [
              { tag: "Cloud", title: "SingleStore Helios", text: "Our fully managed cloud service, available on AWS, Microsoft Azure, and Google Cloud. The fastest path to value." },
              { tag: "Your environment", title: "SingleStore Self-Managed", text: "Runs on-premises or in a hybrid setup, for customers who need to control their own infrastructure." }
            ]},
            { t: "callout", icon: "🛒", text: "<b>Cloud marketplaces:</b> customers can also buy SingleStore through the <b>AWS</b> and <b>Google Cloud</b> marketplaces. More on why that matters in Module 4." }
          ]
        },
        {
          type: "content",
          kicker: "Proof points",
          title: "Numbers worth remembering",
          blocks: [
            { t: "stats", items: [
              { value: "100+", label: "customers with $1B+ in annual revenue" },
              { value: "40+", label: "industries served" },
              { value: "50+", label: "countries with SingleStore customers" }
            ]},
            { t: "stories", items: [
              { name: "Siemens", metric: "100,000", text: "concurrent users supported, with 10–100x performance gains using SingleStore vector capabilities on AWS." },
              { name: "RightSense", metric: "24 hrs → 1 sec", text: "Time to insight after making SingleStore the serving layer for its AI-powered martech platform." },
              { name: "SKAI", metric: "50%", text: "Cut in hardware needs, with better real-time insights. Delivered with an SI partner." }
            ]}
          ]
        },
        {
          type: "check",
          title: "Module 1 knowledge check",
          questions: [
            { q: "In one platform, SingleStore lets customers ___ their data in real time.", options: ["Transact, analyze, and search", "Back up and archive", "Visualize and report", "Label and annotate"], answer: 0, why: "SingleStore unifies transactions, analytics, and search (including vector search for AI) in one engine." },
            { q: "What is SingleStore Helios?", options: ["Our fully managed cloud service on AWS, Azure, and Google Cloud", "An on-premises hardware appliance", "A BI dashboard tool", "A partner program tier"], answer: 0, why: "Helios is the fully managed cloud offering. Self-Managed covers on-prem and hybrid." },
            { q: "How many concurrent users does Siemens support with SingleStore?", options: ["100,000", "1,000", "10,000", "500"], answer: 0, why: "Siemens supports 100,000 concurrent users, with 10–100x performance gains." }
          ]
        }
      ]
    },

    /* ───────────────────── MODULE 2: SPOT THE RIGHT CUSTOMER ───────────────────── */
    {
      id: "m2", short: "Spot the right customer", emoji: "🎯", minutes: 6, number: 2,
      screens: [
        {
          type: "intro",
          title: "Spot the right customer",
          lead: "Your time is valuable. This module helps you spend it on customers where SingleStore wins.",
          goals: ["Recognize the pain signals", "Know where we win by industry", "Know who to talk to"],
          bubble: "Great sellers don't chase everyone. They chase the right ones. 🎯"
        },
        {
          type: "content",
          kicker: "Listen for these",
          title: "Six signals a customer needs SingleStore",
          blocks: [
            { t: "signals", items: [
              { icon: "🧩", text: "<b>Database sprawl.</b> They stitch together separate systems for transactions, analytics, search, and vectors." },
              { icon: "🐢", text: "<b>Slow on live data.</b> Dashboards or customer-facing apps lag or time out as data and users grow." },
              { icon: "⏳", text: "<b>Stale data.</b> The warehouse is great for history but can't serve real-time, low-latency queries." },
              { icon: "📈", text: "<b>Scaling walls.</b> Single-node databases like Postgres, MySQL, or Aurora are hitting their limits." },
              { icon: "🤖", text: "<b>AI ambitions.</b> They're building GenAI, RAG, or agent apps that need vector search on live data." },
              { icon: "💸", text: "<b>Rising costs.</b> Licenses, infrastructure, and the people needed to run all those systems keep climbing." }
            ]}
          ]
        },
        {
          type: "content",
          kicker: "Where we win",
          title: "Industries and use cases",
          blocks: [
            { t: "grid", items: [
              { icon: "🏦", title: "Financial services", text: "Fraud detection, risk analytics, and real-time transactions." },
              { icon: "📣", title: "Martech & adtech", text: "Real-time segmentation, brand safety, and campaign analytics." },
              { icon: "🏭", title: "Manufacturing, retail & logistics", text: "Predictive maintenance, demand forecasting, and live operations." },
              { icon: "📡", title: "Telecom", text: "Modernizing legacy systems, including Oracle Exadata replacements." },
              { icon: "💻", title: "SaaS & software builders", text: "Fast, customer-facing analytics built into their own products." },
              { icon: "🧠", title: "AI-first teams", text: "RAG, semantic search, and agentic apps on live data." }
            ]}
          ]
        },
        {
          type: "content",
          kicker: "Who to talk to",
          title: "The people in the room",
          blocks: [
            { t: "personas", items: [
              { icon: "🧭", title: "Technical leaders", text: "CTO, VP of Engineering, Head of Data or Data Platform. They own the architecture and feel the pain of sprawl." },
              { icon: "🛠️", title: "Builders", text: "Data architects, application developers, and AI/ML engineers. They care about speed, simplicity, and familiar SQL." },
              { icon: "💼", title: "Business owners", text: "Leaders accountable for cost and speed to market. They care about lower TCO and faster launches." }
            ]}
          ]
        },
        {
          type: "scenario",
          kicker: "Try it",
          title: "Which prospect is the best fit?",
          prompt: "You have time for one meeting this week. Who gets it?",
          options: [
            { text: "A SaaS company whose customer dashboards time out as usage grows. They run Postgres, Elasticsearch, and a separate vector database.", correct: true, feedback: "Nailed it. Database sprawl plus slow performance on live data are two classic signals." },
            { text: "A small team that's happy with weekly batch reports and has no plans to change.", correct: false, feedback: "Not this one. No real-time need and no pain means no urgency." },
            { text: "A company looking for a spreadsheet tool for its finance team.", correct: false, feedback: "Not a fit. SingleStore is a data platform, not an end-user productivity tool." }
          ]
        },
        {
          type: "reflect",
          kicker: "Your turn",
          title: "Think about your book of business",
          prompts: [
            { id: "fit1", label: "Name two customers you work with today who show at least one of the six signals." },
            { id: "fit2", label: "Which signal did you see, and who in that account feels it most?" }
          ],
          note: "Your answers stay with this course. In Module 5 you can send them to our partner team to start planning together."
        },
        {
          type: "check",
          title: "Module 2 knowledge check",
          questions: [
            { q: "Which of these is a strong signal that a customer needs SingleStore?", options: ["They stitch together separate databases for transactions, analytics, search, and vectors", "They are happy with weekly batch reports", "They need a new email marketing tool", "They just bought new laptops for the team"], answer: 0, why: "Database sprawl is one of the six signals in this module." },
            { q: "In financial services, which use cases came up?", options: ["Fraud detection, risk analytics, and real-time transactions", "Payroll and benefits administration", "Branch furniture procurement", "Paper statement printing"], answer: 0, why: "Fraud detection, risk analytics, and real-time transactions are core financial services wins." },
            { q: "Which group typically owns the architecture and feels the pain of database sprawl?", options: ["Technical leaders like the CTO, VP of Engineering, or Head of Data Platform", "Facilities managers", "Recruiters", "Customer support agents"], answer: 0, why: "Technical leaders own the architecture. Builders and business owners matter too." }
          ]
        }
      ]
    },

    /* ───────────────────── MODULE 3: SELL IT ───────────────────── */
    {
      id: "m3", short: "Sell it", emoji: "🗣️", minutes: 7, number: 3,
      screens: [
        {
          type: "intro",
          title: "Sell it",
          lead: "Now let's put it into words: a pitch you can say naturally, questions that uncover real pain, and a value story that beats a price fight.",
          goals: ["Deliver the pitch in three beats", "Run better discovery", "Lead with value, not price"],
          bubble: "You don't need to sound like us. You need to sound like you, with our story built in. 🎤"
        },
        {
          type: "content",
          kicker: "The pitch",
          title: "Three beats: Problem → SingleStore → Outcome",
          blocks: [
            { t: "beats", items: [
              { n: "1", title: "Problem", text: "Your apps run on a patchwork of databases. It's slow, fragile, and expensive." },
              { n: "2", title: "SingleStore", text: "One platform to transact, analyze, and search data in real time." },
              { n: "3", title: "Outcome", text: "Faster apps, lower total cost, and a foundation that's ready for AI." }
            ]},
            { t: "pitch", label: "Say it out loud (about 20 seconds)", text: "“Most teams run their apps on a patchwork of databases: one for transactions, one for analytics, another for search and AI. That's slow, fragile, and expensive. SingleStore replaces the patchwork with one platform that lets you transact, analyze, and search your data in real time. Your apps get faster, your costs go down, and you're ready for AI.”" }
          ]
        },
        {
          type: "content",
          kicker: "Discovery",
          title: "Five questions that uncover the pain",
          blocks: [
            { t: "numbered", items: [
              "“Walk me through the systems behind your app or analytics today. How many databases are involved?”",
              "“Where do things slow down as your data or user count grows?”",
              "“How fresh does your data need to be? What happens when it's minutes or hours old?”",
              "“What AI projects are on your roadmap, and what data will they need?”",
              "“What does running all of this cost you in licenses, infrastructure, and people?”"
            ]},
            { t: "callout", icon: "👂", text: "Listen more than you talk. Every answer maps back to one of the six signals from Module 2." }
          ]
        },
        {
          type: "content",
          kicker: "Value over price",
          title: "Win on value, not discounts",
          blocks: [
            { t: "p", text: "When price comes up, don't race to a discount. Shift the conversation to <b>total cost of ownership (TCO)</b>. Three levers make the case:" },
            { t: "grid", items: [
              { icon: "🧹", title: "Consolidation", text: "Fewer systems to license, run, secure, and staff." },
              { icon: "⚙️", title: "Efficiency", text: "Do more with less infrastructure. SKAI cut its hardware needs by 50%." },
              { icon: "🏎️", title: "Speed to market", text: "Ship real-time and AI features faster when the data lives in one place." }
            ]}
          ]
        },
        {
          type: "content",
          kicker: "Competitive quick hits",
          title: "When they say “we already use…”",
          blocks: [
            { t: "compare", items: [
              { them: "A data warehouse (like Snowflake)", us: "Warehouses are built for historical analysis and struggle with real-time, low-latency queries at high concurrency. SingleStore serves live apps, and can even run on data from your warehouse or lake." },
              { them: "Postgres, MySQL, or Aurora", us: "Great until they hit single-node limits. SingleStore scales horizontally and adds real-time analytics on top of fast transactions." },
              { them: "An analytics engine (like ClickHouse)", us: "Strong for some analytics but limited on complex multi-table joins and transactions. SingleStore does both." },
              { them: "A standalone vector database", us: "One more system to run. SingleStore puts vector and structured search in one engine, on live data." }
            ]},
            { t: "callout", icon: "🙌", text: "Position SingleStore alongside what they have, not against everything they've built. Often the first win is one high-value workload." }
          ]
        },
        {
          type: "reflect",
          kicker: "Your turn",
          title: "Make the pitch yours",
          prompts: [
            { id: "pitch1", label: "Where does SingleStore fit in a pitch or service you already deliver?" },
            { id: "pitch2", label: "Which discovery question will you try in your next customer conversation?" }
          ],
          note: "Coming up in Module 5: we'll help you work our talking points into the pitch you already give."
        },
        {
          type: "check",
          title: "Module 3 knowledge check",
          questions: [
            { q: "What are the three beats of the SingleStore pitch, in order?", options: ["Problem → SingleStore → Outcome", "Price → Features → Discount", "Outcome → Problem → Contract", "Demo → Pricing → Problem"], answer: 0, why: "Start with the customer's problem, introduce SingleStore, and land the outcome." },
            { q: "When price comes up, what should you lead with?", options: ["Total cost of ownership: consolidation, efficiency, and speed to market", "An immediate discount", "A longer contract term", "Changing the subject"], answer: 0, why: "Win on value. TCO is built on consolidation, efficiency, and speed to market." },
            { q: "Compared with a data warehouse, where does SingleStore stand out?", options: ["Real-time, low-latency queries at high concurrency on live data", "Storing paper records", "Long-term cold archiving only", "Email delivery"], answer: 0, why: "Warehouses are built for historical analysis. SingleStore serves live, real-time apps." }
          ]
        }
      ]
    },

    /* ───────────────────── MODULE 4: PACKAGE IT ───────────────────── */
    {
      id: "m4", short: "Package it", emoji: "📦", minutes: 7, number: 4,
      screens: [
        {
          type: "intro",
          title: "Package it",
          lead: "Customers buy outcomes, not databases. The partners who win build SingleStore into offers that solve a specific problem for a specific buyer.",
          goals: ["Know how each partner type goes to market", "Sketch an offer around SingleStore", "Think land-and-expand"],
          bubble: "This is where you get strategic. Let's build something customers want to buy. 📦"
        },
        {
          type: "tabs",
          kicker: "Find your lane",
          title: "How each partner type goes to market",
          tabs: [
            { label: "Channel", emoji: "🛒", who: "Resellers, VARs, distributors, MSPs", does: "Buy, resell, and bill the customer.", goal: "Reach more buyers and keep transactions simple.", ideas: ["Bundle a SingleStore subscription with your setup and support services", "Offer a real-time analytics starter package for a target industry", "Add managed services on top for ongoing revenue"] },
            { label: "SI & consulting", emoji: "🧠", who: "Systems integrators and consultancies", does: "Advise, design, and implement. SIs don't resell the license.", goal: "Influence enterprise deals and make sure deployments succeed.", ideas: ["A short real-time readiness or architecture assessment", "Migration services from legacy or sprawling databases", "Real-time analytics and GenAI/RAG application builds"] },
            { label: "Tech / ISV", emoji: "🔗", who: "Software and technology companies", does: "Integrate their product with ours through APIs or native connectors.", goal: "Stickier products, shared customers, and co-marketing.", ideas: ["Build a native connector or integration", "Use SingleStore as the engine behind your product's real-time features", "Launch a joint solution and go to market together"] },
            { label: "Cloud marketplace", emoji: "☁️", who: "Deals transacted through AWS or Google Cloud", does: "Customers buy SingleStore through their cloud provider's marketplace.", goal: "Remove procurement friction and speed up deals.", ideas: ["Marketplace purchases can often count toward a customer's existing cloud commitments", "Fewer new-vendor hurdles for procurement", "Pair the purchase with your services for a complete offer"] }
          ]
        },
        {
          type: "content",
          kicker: "Think strategically",
          title: "Land, prove, expand",
          blocks: [
            { t: "beats", items: [
              { n: "🛬", title: "Land", text: "Start with one high-value workload where real-time matters most." },
              { n: "✅", title: "Prove", text: "Show measurable results: speed, cost, or a new capability." },
              { n: "🌱", title: "Expand", text: "Grow into consolidation, new apps, and AI use cases across the account." }
            ]},
            { t: "callout", icon: "💡", text: "The first deal is the doorway. Plan the expansion story from day one, and build your services around each stage." }
          ]
        },
        {
          type: "reflect",
          kicker: "Packaging canvas",
          title: "Sketch your SingleStore offer",
          prompts: [
            { id: "pkg1", label: "Who is the buyer, and what problem does your offer solve?" },
            { id: "pkg2", label: "What's in the box? (SingleStore plus your services, integration, or support)" },
            { id: "pkg3", label: "Where do you land first, and how would you expand?" }
          ],
          note: "Rough is fine. We'll refine it together when you share it with the partner team."
        },
        {
          type: "check",
          title: "Module 4 knowledge check",
          questions: [
            { q: "What best describes how SI and consulting partners work with SingleStore?", options: ["They advise, design, and implement, but don't resell the license", "They buy, resell, and bill the customer", "They only build native connectors", "They host SingleStore events"], answer: 0, why: "SIs drive and deliver deployments. Channel partners are the ones who resell and bill." },
            { q: "Why can buying through the AWS or Google Cloud marketplace appeal to customers?", options: ["Purchases can often count toward their existing cloud commitments", "It's the only way to buy SingleStore", "It removes the need for any services", "It skips the partner agreement"], answer: 0, why: "Marketplaces reduce procurement friction and can draw down existing cloud commitments." },
            { q: "What does “land, prove, expand” recommend?", options: ["Start with one high-value workload, prove results, then grow across the account", "Sell the biggest possible deal on day one", "Discount heavily to land, then raise prices", "Wait for the customer to call you"], answer: 0, why: "Win one workload, show measurable results, then expand into consolidation and AI." }
          ]
        }
      ]
    },

    /* ───────────────────── MODULE 5: WIN TOGETHER ───────────────────── */
    {
      id: "m5", short: "Win together", emoji: "🤝", minutes: 6, number: 5,
      screens: [
        {
          type: "intro",
          title: "Win together",
          lead: "You don't have to do this alone. The earlier you bring us in, the more we can help. That goes double for your events.",
          goals: ["Know how we support you", "Share events early", "Get conversation-ready"],
          bubble: "Teamwork makes the deal work. Loop us in early and often! 🤝"
        },
        {
          type: "content",
          kicker: "How we work together",
          title: "Bring us in early",
          blocks: [
            { t: "grid", items: [
              { icon: "🗺️", title: "Plan together", text: "Share target accounts and opportunities early so we can align on strategy." },
              { icon: "🧑‍💻", title: "Bring in experts", text: "Our partner team connects you with the right SingleStore people for technical and sales support." },
              { icon: "🎨", title: "Co-brand", text: "We'll help you put SingleStore into your materials, under your brand." },
              { icon: "📣", title: "Go to market", text: "Events, webinars, and campaigns land better when we plan them together." }
            ]}
          ]
        },
        {
          type: "content",
          kicker: "Your events, amplified",
          title: "Share upcoming events early 📅",
          blocks: [
            { t: "lead", text: "Speaking at a conference? Hosting a webinar or customer roundtable? Tell us <b>as soon as it's on your calendar</b>." },
            { t: "beats", items: [
              { n: "🧠", title: "We strategize", text: "Agree on the audience, the angle, and the outcome you want." },
              { n: "🎨", title: "We co-brand", text: "Your materials, with SingleStore built in." },
              { n: "🎤", title: "You get conversation-ready", text: "We work our talking points into a pitch you already know and like." }
            ]},
            { t: "include", title: "What to send", items: ["Event name, date, and location or format", "Who's in the audience", "Your goals for the event", "Materials you plan to use"] },
            { t: "mail", label: "Email partners@singlestore.com", subject: "Upcoming event: [event name]", body: "Hi SingleStore Partners team,\n\nWe have an upcoming event we'd like to plan together.\n\nEvent name:\nDate:\nLocation / format:\nAudience:\nOur goals:\nMaterials we plan to use:\n\nThanks!" }
          ]
        },
        {
          type: "share",
          kicker: "Kick off planning",
          title: "Send us your Training Camp notes",
          lead: "Here's everything you wrote in Modules 2–4. Send it to the partner team and we'll use it to plan your first wins together.",
          subject: "Training Camp notes: let's plan together"
        },
        {
          type: "check",
          title: "Module 5 knowledge check",
          questions: [
            { q: "Why should you share upcoming events with SingleStore early?", options: ["So we can strategize, co-brand your materials, and work our talking points into your pitch", "So SingleStore can take over the event", "Because events need SingleStore's legal approval", "So the event can be cancelled"], answer: 0, why: "Early notice lets us strategize together, co-brand, and get you conversation-ready." },
            { q: "Where do you send upcoming events and planning requests?", options: ["partners@singlestore.com", "support@aws.com", "Your customer's IT help desk", "Nowhere; we'll find out ourselves"], answer: 0, why: "Email partners@singlestore.com." },
            { q: "What does “conversation-ready” mean in Training Camp?", options: ["SingleStore talking points are built into a pitch you're already comfortable with", "Memorizing a long script word for word", "Reading the product docs aloud", "Only answering questions about price"], answer: 0, why: "We work our talking points into the pitch you already give, so it sounds like you." }
          ]
        }
      ]
    },

    /* ───────────────────── MODULE 6: TOOLKIT ───────────────────── */
    {
      id: "m6", short: "Your toolkit", emoji: "🧰", minutes: 3, number: 6,
      screens: [
        {
          type: "content",
          kicker: "Module 6 · Your toolkit",
          title: "Everything you need to succeed",
          blocks: [
            { t: "timeline", items: [
              { icon: "🏆", title: "Pass your certification", text: "Score 80% or higher on the final certification, coming up next." },
              { icon: "🗂️", title: "Get your digital room", text: "After training, we deliver a digital room with your partner collateral, ready to use with customers." },
              { icon: "🤝", title: "Plan your first wins", text: "Meet with the partner team to plan accounts, offers, and upcoming events." },
              { icon: "🔁", title: "Recertify every year", text: "The annual refresh covers updated guidelines plus new enablement, marketing, and sales updates." }
            ]},
            { t: "duo", items: [
              { tag: "Questions?", title: "partners@singlestore.com", text: "Your line to the partner team for questions, events, co-branding, and deal support." },
              { tag: "Extra credit 📚", title: "“Time Is Now” by Raj Verma", text: "Our CEO's 2024 book lays out the core thesis behind SingleStore and why real-time data matters." }
            ]}
          ]
        },
        {
          type: "content",
          kicker: "Recap",
          title: "The 7 Brilliant Basics, partner edition",
          blocks: [
            { t: "basics", items: [
              { title: "Master the product", text: "Transact, analyze, and search in real time, in one platform." },
              { title: "Profile your clients", text: "Spot the six signals and find the right people." },
              { title: "Process matters", text: "Bring SingleStore in early and plan together." },
              { title: "Perfect the story", text: "Problem → SingleStore → Outcome." },
              { title: "Advance the sale", text: "Land one workload, prove it, expand." },
              { title: "Value over price", text: "Lead with TCO: consolidation, efficiency, speed." },
              { title: "Disciplined execution", text: "Stay certified, stay current, keep showing up." }
            ]},
            { t: "callout", icon: "🏁", text: "Ready? The final certification has 15 questions on what you just learned. You need 80% (12 of 15) to pass." }
          ]
        },
        {
          type: "check",
          title: "Module 6 knowledge check",
          questions: [
            { q: "When and how do you receive your partner collateral?", options: ["After training, in a digital room we deliver to you", "Before you sign the NDA", "Only at an in-person event", "Printed and mailed every quarter"], answer: 0, why: "Collateral comes after training, delivered in your digital room." },
            { q: "What does the annual recertification cover?", options: ["Updated guidelines plus new enablement, marketing, and sales updates", "Only a new NDA signature", "A one-question survey", "Nothing; certification never expires"], answer: 0, why: "Recertify every year to stay current on guidelines and new enablement, marketing, and sales updates." }
          ]
        }
      ]
    }
  ],

  /* ───────────────────── FINAL CERTIFICATION (15 Qs, 80% to pass) ───────────────────── */
  final: [
    { m: "welcome", q: "What must your organization have in place before starting Partner Training Camp?", options: ["A signed NDA and a signed Partner Agreement", "A SingleStore Helios account", "A completed customer case study", "Nothing; agreements come later"], answer: 0 },
    { m: "welcome", q: "What are the two requirements to sell SingleStore?", options: ["Complete this onboarding and keep your certification current every year", "Attend one event and buy a license", "Sign up for the newsletter and follow us online", "Close one deal and submit a case study"], answer: 0 },
    { m: "m1", q: "Which types of data can live together in SingleStore's single engine?", options: ["Relational (SQL), JSON, vector, full-text, and time-series", "Only relational data", "Only vector embeddings", "Only spreadsheets"], answer: 0 },
    { m: "m1", q: "SingleStore is wire-compatible with which database, so existing tools plug right in?", options: ["MySQL", "Oracle", "MongoDB", "Microsoft Access"], answer: 0 },
    { m: "m1", q: "Which option runs on-premises or in a hybrid setup?", options: ["SingleStore Self-Managed", "SingleStore Helios", "A cloud marketplace listing", "A digital room"], answer: 0 },
    { m: "m1", q: "What result did RightSense see after making SingleStore its serving layer?", options: ["Time to insight went from 24 hours to 1 second", "A 10% increase in storage", "Moving off the cloud entirely", "Replacing its sales team"], answer: 0 },
    { m: "m2", q: "A SaaS company's dashboards time out as usage grows, and it runs Postgres, Elasticsearch, and a separate vector database. How strong a fit is it?", options: ["Strong fit: database sprawl plus slow performance on live data", "Poor fit: they already have databases", "No fit: SaaS companies don't buy databases", "Can't tell without their logo"], answer: 0 },
    { m: "m2", q: "Which of these is NOT one of the six signals from Module 2?", options: ["The team is happy with weekly batch reports and has no plans to change", "Single-node databases are hitting scaling limits", "They're building AI apps that need vector search on live data", "Costs to run many systems keep climbing"], answer: 0 },
    { m: "m3", q: "Which is one of the discovery questions from Module 3?", options: ["“How many databases are involved in your app or analytics today?”", "“Can you sign today if I give you a discount?”", "“What's your favorite database brand?”", "“Do you want the premium plan?”"], answer: 0 },
    { m: "m3", q: "Which proof point backs up the efficiency lever of the value story?", options: ["SKAI cut its hardware needs by 50%", "Siemens doubled its office space", "RightSense hired 100 engineers", "SingleStore was founded in 2011"], answer: 0 },
    { m: "m4", q: "Which partner type buys, resells, and bills the customer?", options: ["Channel partners (resellers, VARs, distributors, MSPs)", "SI and consulting partners", "Tech and ISV partners", "Event sponsors"], answer: 0 },
    { m: "m4", q: "How do Tech and ISV partners typically work with SingleStore?", options: ["They integrate their product with ours through APIs or native connectors", "They resell licenses only", "They provide office space", "They run the annual certification"], answer: 0 },
    { m: "m4", q: "What packaging principle opens Module 4?", options: ["Customers buy outcomes, not databases", "Always lead with the lowest price", "Sell the database alone, with no services", "Package only for the largest accounts"], answer: 0 },
    { m: "m5", q: "When should you tell SingleStore about an upcoming event?", options: ["As soon as it's on your calendar", "The day before", "After the event is over", "Only if it has more than 1,000 attendees"], answer: 0 },
    { m: "m6", q: "What happens after you pass this certification?", options: ["You receive a digital room with your partner collateral", "Your NDA expires", "You're done until a customer calls", "Your certification lasts forever"], answer: 0 }
  ]
};
