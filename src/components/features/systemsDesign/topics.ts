export const TOPIC_GROUPS = [
  "Foundations",
  "Storing data",
  "Scaling data",
  "Moving data",
  "Staying up",
] as const;

export type TopicGroup = (typeof TOPIC_GROUPS)[number];

export interface Topic {
  slug: string;
  title: string;
  group: TopicGroup;
  summary: string;
  keyIdeas: { term: string; detail: string }[];
  takeaways: string[];
  terms: string[];
  examples: string[];
  interview: string;
  pitfalls: string[];
  practices: string[];
  check: { question: string; answer: string };
  monsterHunter: { title: string; summary: string };
}

export const topics: Topic[] = [
  {
    slug: "requirements-and-estimates",
    title: "Requirements and estimates",
    group: "Foundations",
    summary:
      "Every design starts by agreeing on what the system must do and how much work it will see. A few minutes spent on users, features, traffic and data size decides almost every later choice, from the database to the number of machines.",
    keyIdeas: [
      {
        term: "Functional requirements",
        detail:
          "What the system does: the actions users take and what they get back. Write them as a short list of verbs, such as post a photo, follow a user, see a feed. Anything not on the list is out of scope.",
      },
      {
        term: "Nonfunctional requirements",
        detail:
          "How well it must do it: latency targets, availability, durability, consistency and cost. These usually matter more to the design than the features do, because they decide where the hard parts are.",
      },
      {
        term: "Rough estimates",
        detail:
          "Turn users into requests per second and bytes per day. 1 million daily users making 10 requests each is about 10 million requests a day, or roughly 115 per second on average. Peak traffic is often 2 to 10 times the average.",
      },
      {
        term: "Read and write ratio",
        detail:
          "Most products read far more than they write. A feed might see 100 reads per write. The ratio tells you whether to spend effort on caching and replicas or on write throughput.",
      },
    ],
    takeaways: [
      "Ask questions before drawing boxes; the answers change the design.",
      "Numbers only need to be right within a factor of ten to guide decisions.",
      "State your assumptions out loud so the interviewer can correct them early.",
      "Storage grows every day, so estimate a year or five years ahead, not just today.",
    ],
    terms: [
      "Functional vs nonfunctional requirements",
      "Daily active users (DAU)",
      "Requests per second (QPS)",
      "Peak vs average load",
      "Read and write ratio",
      "Storage growth per year",
    ],
    examples: [
      "Estimating storage for a photo sharing app over five years",
      "Turning daily users into peak requests per second",
      "Deciding which features are out of scope for a chat app",
    ],
    interview:
      "Spend the first five minutes here. Confirm the core features, then say your numbers: users, requests per second at peak, data per day, and the latency you are aiming for. Write them in a corner of the board and refer back to them when you choose components.",
    pitfalls: [
      "Drawing an architecture before asking what it is for",
      "Designing for every feature instead of the core ones",
      "Forgetting peak traffic and sizing for the average",
      "Spending ten minutes on exact arithmetic",
    ],
    practices: [
      "Write down three to five core features and agree on them",
      "Round numbers aggressively: 86,400 seconds a day is about 100,000",
      "Separate read traffic from write traffic",
      "Revisit the requirements when a design choice depends on them",
    ],
    check: {
      question: "Roughly how many requests per second does 50 million requests a day mean?",
      answer:
        "A day has about 100,000 seconds, so it is around 500 requests per second on average (the exact figure is about 580). Peak traffic could be several times that, so you would plan for a few thousand.",
    },
    monsterHunter: {
      title: "Reading the quest board",
      summary:
        "Before you leave the village you read the whole quest: the target, the map, the time limit, how many carts the party can spare. A hunter who skips this packs fire weapons for a Teostra. Estimates are the same habit. Count how many hunters will take the quest each day and how many materials they will carry home, then plan the camp around that.",
    },
  },
  {
    slug: "latency-and-throughput",
    title: "Latency and throughput",
    group: "Foundations",
    summary:
      "Latency is how long one request takes; throughput is how many requests the system finishes per second. They are related but not the same, and the slowest requests matter more than the average suggests.",
    keyIdeas: [
      {
        term: "Percentiles",
        detail:
          "Report latency as p50, p95 and p99: the time under which 50, 95 and 99 percent of requests finish. The average hides slow requests, and those often come from your most active users.",
      },
      {
        term: "Tail latency adds up",
        detail:
          "A page that calls ten services in parallel waits for the slowest one. If each has a 1 percent chance of being slow, about 1 in 10 page loads hits a slow call. Fan out makes the tail everyone's problem.",
      },
      {
        term: "Throughput limits",
        detail:
          "Every resource has a ceiling: CPU, memory, disk, network, or a lock that only one request can hold. As load nears that ceiling, requests start to queue and latency rises sharply rather than gradually.",
      },
      {
        term: "Rough costs",
        detail:
          "Reading memory takes nanoseconds, a round trip inside a data center takes about half a millisecond, a disk seek takes milliseconds, and a request across a continent takes tens of milliseconds. These orders of magnitude explain why caches and nearby replicas help.",
      },
    ],
    takeaways: [
      "Talk about p99, not the average, when you set a latency goal.",
      "Queues form well before a resource is fully used, so leave headroom.",
      "Calls in sequence add their latencies; calls in parallel wait for the slowest.",
      "Distance costs time that no amount of code can remove.",
    ],
    terms: [
      "Latency vs throughput",
      "p50, p95, p99",
      "Tail latency",
      "Fan out",
      "Queueing delay",
      "Bandwidth",
      "Service level objective (SLO)",
    ],
    examples: [
      "Why a dashboard with twenty widgets feels slow when each backend is usually fast",
      "Adding a cache to cut p99 for a hot read path",
      "Serving users on two continents from nearby regions",
    ],
    interview:
      "Give a concrete target such as p99 under 200 ms for reads. When you add a network hop, a queue or a fan out, say what it does to latency. If the interviewer pushes on slowness, ask whether the problem is the median or the tail.",
    pitfalls: [
      "Quoting average latency as the goal",
      "Running servers near full CPU and calling it efficient",
      "Chaining many service calls in sequence on the request path",
      "Ignoring time spent on the network",
    ],
    practices: [
      "Measure and alert on percentiles",
      "Keep utilization low enough that queues stay short",
      "Run independent calls in parallel with a timeout",
      "Move work off the request path when the user does not need to wait",
    ],
    check: {
      question: "Why report p99 latency instead of the average?",
      answer:
        "The average hides the slowest requests. p99 says how slow the worst 1 in 100 requests is, and a page that makes many backend calls hits that tail often, so it shapes what users actually feel.",
    },
    monsterHunter: {
      title: "Draw speed and damage per minute",
      summary:
        "A Great Sword charge hits hard but takes a long time; dual blades land many quick hits. One is about the time for a single attack, the other about damage over the whole fight. Your worst moments matter most too: the one slow sheathe when the Rathalos charges is the one that carts you, not your average draw speed.",
    },
  },
  {
    slug: "load-balancing",
    title: "Load balancing and scaling out",
    group: "Foundations",
    summary:
      "When one server is not enough you can buy a bigger one or add more of the same. Adding more needs a load balancer to spread requests and servers that keep no user state of their own.",
    keyIdeas: [
      {
        term: "Vertical vs horizontal scaling",
        detail:
          "Vertical scaling means a bigger machine: simple, but it has a ceiling and stays a single point of failure. Horizontal scaling means more machines: it grows further and survives failures, but needs coordination.",
      },
      {
        term: "Stateless services",
        detail:
          "If a server keeps sessions or uploads in its own memory, every request from that user must return to it. Keep that state in a shared store such as a database or cache, and any server can handle any request.",
      },
      {
        term: "Balancing strategies",
        detail:
          "Round robin sends requests in turn. Least connections sends them to the least busy server. Hashing on a key such as the user ID sends the same user to the same server, which helps local caches.",
      },
      {
        term: "Health checks",
        detail:
          "The balancer regularly checks each server and stops sending traffic to one that fails. This is what turns extra servers into availability, not just capacity.",
      },
    ],
    takeaways: [
      "Scale vertically until it hurts, then design for horizontal scaling.",
      "Statelessness is what makes adding servers easy.",
      "A load balancer is itself a component that can fail, so run more than one.",
      "Health checks and automatic removal matter as much as spreading load.",
    ],
    terms: [
      "Vertical vs horizontal scaling",
      "Stateless service",
      "Round robin",
      "Least connections",
      "Sticky sessions",
      "Health check",
      "Layer 4 vs layer 7 balancing",
      "Autoscaling",
    ],
    examples: [
      "Putting a web tier behind a load balancer",
      "Moving sessions from server memory into a shared cache",
      "Autoscaling workers based on queue length",
    ],
    interview:
      "Draw clients, a load balancer and several identical app servers early, then say where state lives. If you need sticky sessions, explain why and what happens when that server dies.",
    pitfalls: [
      "Keeping session data in one server's memory",
      "Treating the load balancer as something that never fails",
      "Health checks that only test whether the process is running",
      "Scaling the app tier while the database is the real bottleneck",
    ],
    practices: [
      "Keep app servers stateless and disposable",
      "Run balancers in pairs or use a managed service",
      "Make health checks exercise real dependencies, cheaply",
      "Scale on a signal that reflects load, such as CPU or queue depth",
    ],
    check: {
      question: "Why do stateless app servers make horizontal scaling easier?",
      answer:
        "Any server can handle any request, so the balancer can send traffic anywhere, new servers can join at once, and losing a server loses no user data. State lives in shared stores that are scaled separately.",
    },
    monsterHunter: {
      title: "Spreading the party across the fight",
      summary:
        "Four hunters on one monster beat one hunter with a bigger sword, as long as nobody carries something only they can use. If one hunter holds every trap and gets carted, the hunt stalls. Keep the shared supplies in the camp box so any hunter can pick up the job, and have someone watching who is down so the others cover.",
    },
  },
  {
    slug: "data-models",
    title: "Data models and choosing a database",
    group: "Storing data",
    summary:
      "The shape of your data and the questions you ask of it decide which kind of database fits. Relational, document, key value, wide column and graph stores each make some queries easy and others painful.",
    keyIdeas: [
      {
        term: "Relational",
        detail:
          "Tables with rows, joins and transactions. A strong default when data is structured and related, such as orders, users and payments, and when you need constraints and flexible queries.",
      },
      {
        term: "Document",
        detail:
          "Each record is a self contained document, often JSON. Good when you read and write a whole object at once, such as a user profile, and when fields vary. Joins across documents are weaker.",
      },
      {
        term: "Key value and wide column",
        detail:
          "Key value stores look up a value by its key and are very fast and easy to spread across machines. Wide column stores group data by a partition key and suit huge volumes of writes, such as events or messages.",
      },
      {
        term: "Graph",
        detail:
          "Nodes and edges, built for questions about relationships several steps away, such as friends of friends or fraud rings. Other models can store graphs, but these queries get slow and awkward.",
      },
    ],
    takeaways: [
      "Start from your access patterns: what you read, how often and by which key.",
      "A relational database is a safe default until a specific need rules it out.",
      "Choose a NoSQL store for a concrete reason, such as write volume or a simple key lookup.",
      "Larger systems often use several stores, each for what it does best.",
    ],
    terms: [
      "Schema on write vs schema on read",
      "Normalization vs denormalization",
      "Joins",
      "Document store",
      "Key value store",
      "Wide column store",
      "Graph database",
    ],
    examples: [
      "Storing orders and payments relationally",
      "Storing chat messages in a wide column store keyed by conversation",
      "Using a graph store for social recommendations",
    ],
    interview:
      "Justify the database from the access patterns you listed, not from popularity. Say what the main query looks like and how the chosen store answers it, then mention what would make you switch.",
    pitfalls: [
      "Picking a database before knowing the queries",
      "Choosing NoSQL for scale the product will never reach",
      "Forcing relationship heavy data into documents",
      "Ignoring the need for transactions",
    ],
    practices: [
      "List the top queries and design the schema for them",
      "Denormalize deliberately where reads dominate",
      "Keep one source of truth when data is copied into other stores",
      "Prefer tools the team can operate well",
    ],
    check: {
      question: "When would you choose a document store over a relational database?",
      answer:
        "When records are mostly read and written as one self contained object, fields vary between records, and you rarely need joins or transactions across records. A user profile with settings is a typical fit.",
    },
    monsterHunter: {
      title: "Organizing the item box",
      summary:
        "Some hunters sort the box by type so any recipe can be traced across shelves; others keep a full loadout per set so one grab equips everything. The first is relational, the second is a document per loadout. The hunter notes that track which monster drops which part are a graph. Sort the box by how you actually reach for things.",
    },
  },
  {
    slug: "indexes",
    title: "Indexes and storage engines",
    group: "Storing data",
    summary:
      "An index is an extra structure that makes lookups fast at the cost of slower writes and more storage. Underneath, most databases use either B trees, which update data in place, or LSM trees, which append and merge.",
    keyIdeas: [
      {
        term: "Why indexes help",
        detail:
          "Without an index, finding rows means scanning the whole table. An index keeps keys sorted or hashed so the database jumps straight to matching rows, turning a full scan into a few page reads.",
      },
      {
        term: "B trees",
        detail:
          "A balanced tree of fixed size pages, updated in place. Lookups take a few page reads even for huge tables. Most relational databases use them, and they are good at reads and range queries.",
      },
      {
        term: "LSM trees",
        detail:
          "Writes go to memory and are flushed to sorted files that are merged in the background. Writes are fast and sequential; reads may check several files, helped by Bloom filters. Common in stores built for heavy writes.",
      },
      {
        term: "Write ahead log",
        detail:
          "Before changing data, the database appends the change to a log on disk. After a crash it replays the log, so committed changes are not lost.",
      },
    ],
    takeaways: [
      "Every index speeds up some reads and slows down every write to that table.",
      "Index the columns you filter and sort on, in the order your queries use them.",
      "B trees favor reads; LSM trees favor writes.",
      "A query that cannot use an index scans everything.",
    ],
    terms: [
      "Primary vs secondary index",
      "Composite index",
      "Covering index",
      "B tree",
      "LSM tree",
      "Compaction",
      "Bloom filter",
      "Write ahead log (WAL)",
    ],
    examples: [
      "Adding an index on (user_id, created_at) for a user's recent posts",
      "Choosing a store built on LSM trees for a metrics pipeline",
      "Reading a query plan to find a full table scan",
    ],
    interview:
      "When you name a table, name the index its main query needs. If writes are very heavy, mention that each index adds write cost and that stores built on LSM trees handle write volume well.",
    pitfalls: [
      "Indexing every column just in case",
      "Composite indexes with columns in the wrong order",
      "Wrapping an indexed column in a function so the index cannot be used",
      "Forgetting that indexes take memory and disk",
    ],
    practices: [
      "Design indexes from real query patterns",
      "Check query plans for slow queries",
      "Drop indexes nothing uses",
      "Match the storage engine to the read and write mix",
    ],
    check: {
      question: "What is the trade off of adding an index?",
      answer:
        "Reads that use it get much faster, but every insert, update and delete must also update the index, so writes get slower and the index takes extra storage.",
    },
    monsterHunter: {
      title: "The hunter's notes",
      summary:
        "Finding which monster drops a Rathalos Ruby by flipping through every page takes forever; the index in the back of the hunter's notes takes you straight there. Keeping that index current costs a little each time you record a new monster. Some scribes rewrite the page each time; others jot notes on scraps and copy them in neatly at camp.",
    },
  },
  {
    slug: "caching",
    title: "Caching",
    group: "Storing data",
    summary:
      "A cache keeps copies of data somewhere faster than the source, usually in memory. It cuts latency and load on the database, but every cache brings the question of what happens when the copy goes stale.",
    keyIdeas: [
      {
        term: "Cache aside",
        detail:
          "The app checks the cache first; on a miss it reads the database and stores the result in the cache. Simple and common. The cache only holds data that was actually asked for.",
      },
      {
        term: "Write through and write back",
        detail:
          "Write through updates the cache and the database together, keeping them in step. Write back updates the cache and writes to the database later, which is faster but risks losing data if the cache fails.",
      },
      {
        term: "Invalidation and expiry",
        detail:
          "When the source changes, the cached copy must be deleted or updated. A time to live (TTL) bounds how stale data can get even if an invalidation is missed.",
      },
      {
        term: "Eviction",
        detail:
          "Memory is limited, so the cache removes entries when full. Least recently used (LRU) is the usual policy: data nobody has asked for lately goes first.",
      },
    ],
    takeaways: [
      "Cache data that is read often and changes rarely.",
      "Decide how stale each kind of data is allowed to be.",
      "Always set a TTL as a safety net.",
      "Plan for the cache being empty or down; the database must survive it.",
    ],
    terms: [
      "Cache hit and miss",
      "Hit ratio",
      "Cache aside",
      "Write through",
      "Write back",
      "TTL",
      "LRU eviction",
      "CDN",
      "Thundering herd",
    ],
    examples: [
      "Caching user profiles in Redis with a TTL",
      "Serving images and scripts from a CDN",
      "Protecting the database when a popular key expires",
    ],
    interview:
      "Add a cache for a specific hot read, then say three things: the pattern (usually cache aside), how entries are invalidated or expire, and what happens on a cold start. That covers what interviewers probe.",
    pitfalls: [
      "Caching data that must always be current, such as balances",
      "No TTL, so stale data lives forever after a missed invalidation",
      "Many requests rebuilding the same expired key at once",
      "A database that falls over whenever the cache restarts",
    ],
    practices: [
      "Pick a staleness budget per kind of data",
      "Let one request rebuild a missing key while others wait or get the old value",
      "Add a little randomness to TTLs so keys do not expire together",
      "Watch the hit ratio and memory use",
    ],
    check: {
      question: "What is a thundering herd, and how do you prevent it?",
      answer:
        "A popular key expires and many requests miss at once, all hitting the database together. Prevent it by letting a single request rebuild the key while the rest wait or use the old value, and by spreading out expiry times.",
    },
    monsterHunter: {
      title: "Potions in the pouch",
      summary:
        "Running back to camp for every potion would end the hunt, so you carry a few in the pouch. The pouch is small, so you drop what you have not used in a while. When the box gets restocked with better potions, the ones in your pouch are out of date until you swap them. And if four hunters all run to the box at once, nobody is fighting.",
    },
  },
  {
    slug: "transactions",
    title: "Transactions and isolation",
    group: "Storing data",
    summary:
      "A transaction groups several reads and writes so they succeed or fail together. Isolation levels decide how much concurrent transactions can see of each other, trading safety for speed.",
    keyIdeas: [
      {
        term: "ACID",
        detail:
          "Atomic: all or nothing. Consistent: the data's rules hold before and after. Isolated: concurrent transactions do not interfere. Durable: committed data survives crashes.",
      },
      {
        term: "Common anomalies",
        detail:
          "Dirty reads see uncommitted data. Lost updates happen when two transactions read, change and write the same value and one overwrites the other. Write skew happens when two transactions each check a condition and both act, breaking a rule together.",
      },
      {
        term: "Isolation levels",
        detail:
          "Read committed stops dirty reads. Snapshot isolation gives each transaction a consistent view of the data. Serializable isolation makes the result the same as running transactions one at a time, preventing every anomaly at a performance cost.",
      },
      {
        term: "Locks and versions",
        detail:
          "Databases implement isolation with locks, which make conflicting transactions wait, or with multiple versions of rows, which let readers see an older version while writers continue.",
      },
    ],
    takeaways: [
      "Use a transaction whenever several writes must happen together.",
      "Know which isolation level your database uses by default; it is rarely serializable.",
      "Lost updates and write skew are real bugs, not theory.",
      "Transactions across services are much harder than inside one database.",
    ],
    terms: [
      "ACID",
      "Atomicity",
      "Dirty read",
      "Lost update",
      "Write skew",
      "Read committed",
      "Snapshot isolation",
      "Serializable isolation",
      "MVCC",
    ],
    examples: [
      "Transferring money between two accounts",
      "Two doctors both leaving the on call rota at once",
      "Selling the last seat on a flight twice",
    ],
    interview:
      "Point out where correctness needs a transaction, such as payments or inventory, and say how you prevent double booking: a serializable transaction, a row lock with SELECT FOR UPDATE, or a unique constraint.",
    pitfalls: [
      "Reading a value, changing it in code and writing it back without a lock",
      "Assuming the default isolation level prevents every race",
      "Holding transactions open during slow network calls",
      "Trying to span one transaction across several services",
    ],
    practices: [
      "Keep transactions short",
      "Use atomic operations such as UPDATE ... SET count = count + 1",
      "Lean on unique constraints to stop duplicates",
      "Retry transactions that fail because of conflicts",
    ],
    check: {
      question: "What is a lost update, and name one way to prevent it?",
      answer:
        "Two transactions read the same value, both modify it, and the second write overwrites the first, so one change disappears. Prevent it with an atomic update, a row lock (SELECT FOR UPDATE), a version check, or serializable isolation.",
    },
    monsterHunter: {
      title: "Crafting at the smithy",
      summary:
        "Forging armor takes the zenny and every material in one go; the smithy never takes your Rathalos Plates and then runs out of fire. If two hunters sharing a box both plan to use the last Wyvern Gem, one of them must find out before the smith starts hammering, or someone walks away with half a weapon.",
    },
  },
  {
    slug: "replication",
    title: "Replication",
    group: "Scaling data",
    summary:
      "Replication keeps copies of the same data on several machines. It protects against losing a machine, lets reads spread across replicas and puts data closer to users, but copies can lag behind each other.",
    keyIdeas: [
      {
        term: "Single leader",
        detail:
          "All writes go to one leader, which streams changes to followers. Reads can go to followers. Simple and common, but the leader limits write throughput and its failure needs a failover.",
      },
      {
        term: "Synchronous vs asynchronous",
        detail:
          "Synchronous replication waits for a follower to confirm before telling the client the write succeeded: safer, slower. Asynchronous replication confirms right away: faster, but a crash can lose recent writes.",
      },
      {
        term: "Replication lag",
        detail:
          "Followers trail the leader by milliseconds to seconds. A user might write something and then not see it when the next read hits a lagging replica.",
      },
      {
        term: "Multiple leaders and leaderless",
        detail:
          "With several leaders, or with no leader and quorum reads and writes, the system accepts writes in more places and survives more failures, but concurrent writes to the same data must be resolved.",
      },
    ],
    takeaways: [
      "Replicas give you availability and read capacity, not write capacity.",
      "Asynchronous replication means reads from replicas can be stale.",
      "Failover is risky: two nodes can both believe they are the leader.",
      "Conflicts are the price of accepting writes in more than one place.",
    ],
    terms: [
      "Leader and follower",
      "Read replica",
      "Synchronous vs asynchronous replication",
      "Replication lag",
      "Failover",
      "Split brain",
      "Read your own writes",
      "Quorum",
    ],
    examples: [
      "Sending reads to replicas while writes go to the primary",
      "Reading a user's own profile from the leader after an edit",
      "Keeping a replica in another region for disaster recovery",
    ],
    interview:
      "When you add read replicas, say what happens with lag and give one fix, such as reading from the leader for a short time after a user writes. If you mention failover, mention how you avoid two leaders.",
    pitfalls: [
      "Assuming replicas are always current",
      "Showing users stale data right after they change it",
      "Automatic failover that promotes a replica missing recent writes",
      "Treating replication as a backup; deletes replicate too",
    ],
    practices: [
      "Route reads that must be fresh to the leader",
      "Monitor replication lag and alert on it",
      "Practice failover before you need it",
      "Keep separate backups that cannot be overwritten by replication",
    ],
    check: {
      question:
        "A user updates their profile and immediately sees the old version. Why, and how do you fix it?",
      answer:
        "The write went to the leader but the read hit a follower that had not caught up yet. Fix it by reading that user's own data from the leader for a short window after they write, or by waiting until the replica has the change.",
    },
    monsterHunter: {
      title: "Copies of the hunting map",
      summary:
        "The guild keeps one master map, and each camp gets a copy carried by a Palico runner. Hunters can read any copy, but a far camp's map might not show the cave that collapsed this morning yet. If the master map burns, a camp copy takes its place, as long as two camps do not both declare themselves the new master.",
    },
  },
  {
    slug: "sharding",
    title: "Sharding",
    group: "Scaling data",
    summary:
      "Sharding splits data across machines so each holds only part of it. It is how a dataset grows beyond one server's disk and write capacity, and the choice of shard key decides whether the load spreads evenly.",
    keyIdeas: [
      {
        term: "Shard key",
        detail:
          "The field that decides which shard holds a record, such as user ID. A good key spreads data and traffic evenly and keeps data that is queried together on the same shard.",
      },
      {
        term: "Range vs hash sharding",
        detail:
          "Range sharding keeps keys in sorted ranges, which is good for range scans but can create hot shards. Hash sharding spreads keys evenly but makes range queries hit every shard.",
      },
      {
        term: "Hot spots",
        detail:
          "A celebrity account or a popular product can send most traffic to one shard. Splitting that key further or adding a random suffix spreads it out.",
      },
      {
        term: "Rebalancing",
        detail:
          "Adding machines means moving data. Consistent hashing or many small fixed partitions let you move only a fraction of the data instead of reshuffling everything.",
      },
    ],
    takeaways: [
      "Shard only when one machine truly cannot hold the data or writes.",
      "The shard key is the most important decision and the hardest to change.",
      "Queries that do not include the shard key must ask every shard.",
      "Plan for hot keys and for adding capacity.",
    ],
    terms: [
      "Shard (partition)",
      "Shard key",
      "Range sharding",
      "Hash sharding",
      "Consistent hashing",
      "Hot spot",
      "Rebalancing",
      "Scatter and gather query",
    ],
    examples: [
      "Sharding messages by conversation ID",
      "Handling a celebrity whose posts get millions of reads",
      "Adding shards without downtime",
    ],
    interview:
      "Name the shard key and defend it: it should match the main query and spread load. Then say what queries become expensive and how you would handle a hot key.",
    pitfalls: [
      "Sharding by a key with few values, such as country",
      "Sharding by timestamp, which sends all new writes to one shard",
      "Joins and transactions that need several shards",
      "Rebalancing schemes that move most of the data",
    ],
    practices: [
      "Choose a key with many values and even traffic",
      "Keep data used together on the same shard",
      "Use many small partitions so they can be moved easily",
      "Track the load on each shard",
    ],
    check: {
      question: "Why is sharding by creation time usually a bad idea?",
      answer:
        "All new writes have recent timestamps, so they all land on the newest shard while the others sit idle. One shard becomes a hot spot for writes.",
    },
    monsterHunter: {
      title: "Dividing the hunting grounds",
      summary:
        "The guild splits the regions between squads so no single squad patrols the whole world. Split by region and the squad covering the Ancient Forest during Rathalos season gets swamped; split by a hash of each monster's name and every squad shares the work. Redrawing the borders later means moving crews, so draw them well.",
    },
  },
  {
    slug: "consistency",
    title: "Consistency and consensus",
    group: "Scaling data",
    summary:
      "When data lives on several machines, they can disagree. Consistency models describe what readers are guaranteed to see, and consensus lets machines agree on one value even when some of them fail.",
    keyIdeas: [
      {
        term: "Strong vs eventual consistency",
        detail:
          "Linearizability, the strongest model, makes the system behave as if there were one copy: once a write succeeds, every later read sees it. Eventual consistency only promises replicas will agree if writes stop.",
      },
      {
        term: "CAP",
        detail:
          "During a network partition, a system must choose between answering every request (availability) and never returning stale data (consistency). Without a partition, the real trade off is usually latency against consistency.",
      },
      {
        term: "Quorums",
        detail:
          "With n replicas, requiring w acknowledgments for a write and r for a read, where w + r > n, means every read overlaps at least one replica that has the latest write.",
      },
      {
        term: "Consensus",
        detail:
          "Algorithms such as Raft and Paxos let a group agree on a leader or a sequence of values despite failures, as long as a majority is reachable. Tools such as etcd and ZooKeeper provide this for locks and leader election.",
      },
    ],
    takeaways: [
      "Pick the consistency each feature needs; a like count can be eventual, a balance cannot.",
      "Linearizability (about one object's latest value) is not serializability (about transactions running in some order).",
      "Consensus needs a majority, so run an odd number of nodes, usually three or five.",
      "Use an existing coordination service rather than writing your own consensus.",
    ],
    terms: [
      "Linearizability",
      "Eventual consistency",
      "Read your own writes",
      "CAP theorem",
      "Network partition",
      "Quorum (w + r > n)",
      "Leader election",
      "Raft and Paxos",
      "Fencing token",
    ],
    examples: [
      "Electing a single leader for a scheduled job",
      "Choosing eventual consistency for a view counter",
      "Using a lock with a fencing token to protect a file",
    ],
    interview:
      "For each piece of data, say whether it needs strong or eventual consistency and why. If you need one leader or a lock, say you would use a coordination service built on consensus, and mention what happens during a network partition.",
    pitfalls: [
      "Claiming a system is consistent, available and tolerant of partitions all at once",
      "Mixing up linearizability and serializability",
      "Running consensus on two nodes, which cannot form a majority after one fails",
      "Trusting a lock after a long pause without a fencing token",
    ],
    practices: [
      "Decide consistency per feature, not per system",
      "Use quorums when you need fresh reads from a leaderless store",
      "Rely on etcd, ZooKeeper or your database for coordination",
      "Protect shared resources with fencing tokens",
    ],
    check: {
      question: "What is the difference between linearizability and serializability?",
      answer:
        "Linearizability is about single objects: once a write completes, every later read sees it, as if there were one copy. Serializability is about transactions: the result equals running them one at a time in some order. A system can have one without the other.",
    },
    monsterHunter: {
      title: "Agreeing on the next quest",
      summary:
        "Four hunters in different corners of the map must agree on which monster to chase next. If the radio drops, each hunter either keeps acting on what they last heard or waits until the party reconnects. The party only commits when at least three agree, and a hunter who blacked out for a minute checks the latest call before swinging.",
    },
  },
  {
    slug: "queues-and-streams",
    title: "Queues and event streams",
    group: "Moving data",
    summary:
      "A message queue or event log lets one part of a system hand work to another without waiting for it. This smooths out bursts of traffic, isolates failures and lets several consumers react to the same event.",
    keyIdeas: [
      {
        term: "Queues",
        detail:
          "A producer adds jobs, and workers take them off and process them. Each message goes to one worker. Good for background tasks such as sending email or resizing images.",
      },
      {
        term: "Event logs",
        detail:
          "Systems such as Kafka keep an ordered log of events that several consumers read at their own pace, and that can be replayed. Good when many services react to the same events.",
      },
      {
        term: "Delivery guarantees",
        detail:
          "At most once may lose messages; at least once may deliver duplicates. Exactly once processing needs cooperation from the consumer, usually by making processing idempotent.",
      },
      {
        term: "Back pressure",
        detail:
          "When consumers fall behind, the queue grows. You can add workers, slow down producers or shed load, but you must notice it first by watching queue length and message age.",
      },
    ],
    takeaways: [
      "Put slow or unreliable work behind a queue so users do not wait for it.",
      "Assume duplicates and make consumers idempotent.",
      "Order is only guaranteed within a partition or a FIFO queue, and only while one consumer handles it at a time.",
      "Messages that keep failing need somewhere to go.",
    ],
    terms: [
      "Producer and consumer",
      "Message queue",
      "Event log",
      "Topic and partition",
      "Consumer group",
      "At least once delivery",
      "Idempotent consumer",
      "Dead letter queue",
      "Back pressure",
    ],
    examples: [
      "Sending welcome emails from a queue after signup",
      "Publishing an order placed event that billing, shipping and analytics all read",
      "Absorbing a traffic spike with a queue in front of workers",
    ],
    interview:
      "Use a queue when work can happen later or when several services need the same event. Say what happens on duplicates and failures: idempotent handlers, retries with a limit, and a dead letter queue.",
    pitfalls: [
      "Assuming each message arrives exactly once",
      "Expecting global ordering across partitions",
      "Retrying poison messages forever",
      "Not monitoring how far behind consumers are",
    ],
    practices: [
      "Give each message an ID and ignore IDs already processed",
      "Partition by the key whose order matters, such as user ID",
      "Move messages to a dead letter queue after a few failures",
      "Alert on queue depth and the age of the oldest message",
    ],
    check: {
      question: "With at least once delivery, how do you stop a payment from being charged twice?",
      answer:
        "Make the consumer idempotent: give each message a unique ID, record processed IDs, and skip any message already handled. The payment provider's idempotency key does the same job on their side.",
    },
    monsterHunter: {
      title: "The quest counter",
      summary:
        "Hunters drop requests at the counter and Felyne couriers pick them up when they can; nobody stands at the counter waiting. If a courier trips and the request gets delivered twice, the smith checks the request number so you are not charged for two weapons. Requests nobody can fill go in a separate pile for the guild to look at.",
    },
  },
  {
    slug: "batch-and-stream-processing",
    title: "Batch and stream processing",
    group: "Moving data",
    summary:
      "Batch jobs process a large, fixed set of data at once, such as last night's logs. Stream processors handle events continuously as they arrive. Many systems use both: streams for fresh results, batches for complete and corrected ones.",
    keyIdeas: [
      {
        term: "Batch processing",
        detail:
          "Read a large input, transform it, write an output, then stop. Jobs can be rerun from the same input if they fail or have a bug. MapReduce and Spark are classic examples.",
      },
      {
        term: "Stream processing",
        detail:
          "Consume an unbounded flow of events and update results as each arrives, with latency in seconds. Used for fraud alerts, live dashboards and keeping search indexes in sync.",
      },
      {
        term: "Windows",
        detail:
          "Streams never end, so aggregates are computed over windows, such as clicks per minute. Events can arrive late, so the processor must decide how long to wait for them.",
      },
      {
        term: "Derived data",
        detail:
          "Caches, search indexes and analytics tables can all be built from a log of source events. If one is wrong, rebuild it by replaying the log.",
      },
    ],
    takeaways: [
      "Batch is simpler and easy to rerun; stream is fresher and more complex.",
      "Keep raw input so you can reprocess after a bug.",
      "Event time and processing time differ, and late events are normal.",
      "Treat indexes and caches as derived views of a source of truth.",
    ],
    terms: [
      "Batch job",
      "Stream processor",
      "MapReduce",
      "Event time vs processing time",
      "Tumbling and sliding windows",
      "Late events",
      "Change data capture",
      "Derived data",
    ],
    examples: [
      "A nightly job that builds recommendations",
      "Real time fraud detection on card payments",
      "Keeping a search index in sync with change data capture",
    ],
    interview:
      "Ask how fresh the result must be. Minutes or hours points to batch; seconds points to streaming. Mention keeping the raw events so you can recompute when logic changes.",
    pitfalls: [
      "Building a streaming pipeline when a nightly job would do",
      "Throwing away raw data after processing",
      "Counting events by arrival time when event time matters",
      "Jobs that cannot safely run twice",
    ],
    practices: [
      "Start with batch and add streaming where freshness pays off",
      "Store immutable raw events",
      "Make jobs idempotent so reruns are safe",
      "Use change data capture instead of writing to two systems from the app",
    ],
    check: {
      question: "Why keep the raw events after a pipeline has processed them?",
      answer:
        "If the processing logic had a bug or needs to change, you can replay the raw events and rebuild the output correctly. Without them, the mistake is permanent.",
    },
    monsterHunter: {
      title: "Expedition hauls and live tracking",
      summary:
        "After a long expedition you sort the whole haul at camp: everything gathered, counted once, done again if you miscounted. During a hunt the scoutflies report tracks the moment they find them, so you react while the monster is still near. Keep the raw haul until it is sorted, in case you need to count again.",
    },
  },
  {
    slug: "apis-and-schemas",
    title: "APIs and schema changes",
    group: "Moving data",
    summary:
      "Services talk through APIs and store data in formats that will change over time. Designing for change means old and new versions keep working together while they run side by side.",
    keyIdeas: [
      {
        term: "API styles",
        detail:
          "REST maps resources to URLs and HTTP verbs and is easy to cache and debug. gRPC uses typed schemas and binary messages for fast calls between services. GraphQL lets clients ask for exactly the fields they need.",
      },
      {
        term: "Backward and forward compatibility",
        detail:
          "Backward compatible: new code reads data written by old code. Forward compatible: old code reads data written by new code. During a rolling deploy you need both.",
      },
      {
        term: "Safe changes",
        detail:
          "Adding an optional field is safe. Removing a field, renaming one or changing its type breaks somebody. Schema formats such as Protocol Buffers and Avro make the rules explicit.",
      },
      {
        term: "Pagination and limits",
        detail:
          "Lists should be paginated. A cursor that points to the last item seen stays correct while data changes, unlike page numbers with offsets.",
      },
    ],
    takeaways: [
      "Old and new versions always run at the same time during deploys.",
      "Add fields freely; remove or rename them only after nothing reads them.",
      "Version public APIs and give clients time to move.",
      "Paginate every list endpoint.",
    ],
    terms: [
      "REST",
      "gRPC",
      "GraphQL",
      "Backward compatibility",
      "Forward compatibility",
      "Protocol Buffers and Avro",
      "API versioning",
      "Cursor pagination",
    ],
    examples: [
      "Adding a field to a mobile API without breaking old app versions",
      "Renaming a database column in several safe steps",
      "Designing a paginated feed endpoint",
    ],
    interview:
      "Sketch the two or three main endpoints with their inputs and outputs. Mention pagination for lists and an idempotency key for writes that clients may retry.",
    pitfalls: [
      "Removing a field old clients still read",
      "Offset pagination that skips or repeats items as data changes",
      "Exposing database tables directly as the API",
      "Breaking changes without a version",
    ],
    practices: [
      "Change schemas in steps: add, migrate, then remove",
      "Use cursor pagination for feeds",
      "Accept an idempotency key on create endpoints",
      "Document and version public APIs",
    ],
    check: {
      question: "How do you rename a database column without downtime?",
      answer:
        "Add the new column, write to both, backfill old rows, switch reads to the new column, stop writing the old one, and finally drop it. Each step works with both the old and the new code.",
    },
    monsterHunter: {
      title: "Updating the guild card",
      summary:
        "When the guild adds a new field to the hunter's guild card, older cards still have to scan at the gate, and new cards have to work at villages that have not upgraded their readers yet. So the guild only ever adds lines to the card, and retires one only after every village stops reading it.",
    },
  },
  {
    slug: "fault-tolerance",
    title: "Timeouts, retries and idempotency",
    group: "Staying up",
    summary:
      "In a distributed system, networks drop messages, machines pause and services slow down. Timeouts, careful retries and operations that are safe to repeat keep one failure from spreading into an outage.",
    keyIdeas: [
      {
        term: "Timeouts",
        detail:
          "Every call over the network needs a timeout. Without one, a slow dependency ties up threads and connections until the caller also fails.",
      },
      {
        term: "Retries with backoff",
        detail:
          "Retry failures that are likely temporary, waiting longer each time and adding random jitter. Immediate retries from many clients can turn a small problem into an overload.",
      },
      {
        term: "Idempotency",
        detail:
          "An operation is idempotent if doing it twice has the same effect as once. A timeout does not tell you whether the request succeeded, so retries are only safe for idempotent operations, often made so with an idempotency key.",
      },
      {
        term: "Circuit breakers",
        detail:
          "After repeated failures, stop calling the broken dependency for a while and fail fast or use a fallback. This gives it time to recover and keeps your own service responsive.",
      },
    ],
    takeaways: [
      "A timeout means unknown, not failed.",
      "Retry with exponential backoff and jitter, and cap the attempts.",
      "Make writes idempotent so retries cannot double charge or double send.",
      "Degrade gracefully when a dependency is down.",
    ],
    terms: [
      "Timeout",
      "Exponential backoff",
      "Jitter",
      "Retry storm",
      "Idempotency key",
      "Circuit breaker",
      "Graceful degradation",
      "Bulkhead",
    ],
    examples: [
      "A payment API that accepts an idempotency key",
      "Showing cached recommendations when the recommendation service is down",
      "Limiting retries so a brief outage does not become a long one",
    ],
    interview:
      "When a service calls another, say what happens if it is slow or down: the timeout, whether you retry, why the retry is safe, and what the user sees meanwhile.",
    pitfalls: [
      "Network calls without timeouts",
      "Retrying immediately and forever",
      "Retrying writes that are not idempotent",
      "One slow dependency taking down every page",
    ],
    practices: [
      "Set timeouts based on the latency you expect",
      "Use exponential backoff with jitter",
      "Require idempotency keys for operations with side effects",
      "Keep separate connection pools for separate dependencies",
    ],
    check: {
      question:
        "A request to charge a card times out. Why is retrying risky, and how do you make it safe?",
      answer:
        "The charge may have succeeded and only the response was lost, so a retry could charge twice. Send an idempotency key with the request so the provider recognizes the retry and returns the first result instead of charging again.",
    },
    monsterHunter: {
      title: "When the flare goes unanswered",
      summary:
        "You fire an SOS flare and wait, but not forever; after a while you plan without help. You fire again, spacing the flares out so you do not draw every monster on the map. If the first hunter did arrive and you just did not see them, the second flare should not summon a second party to split the reward.",
    },
  },
  {
    slug: "rate-limiting",
    title: "Rate limiting",
    group: "Staying up",
    summary:
      "Rate limiting caps how many requests a client can make in a period. It protects services from overload and abuse and keeps one noisy user from slowing everyone else down.",
    keyIdeas: [
      {
        term: "Token bucket",
        detail:
          "Each client has a bucket that refills with tokens at a steady rate up to a maximum. Each request spends a token; with none left, the request is rejected. It allows short bursts while enforcing an average rate.",
      },
      {
        term: "Window counters",
        detail:
          "A fixed window counts requests per minute but allows double bursts at window edges. A sliding window smooths this by weighting the previous window or tracking recent request times.",
      },
      {
        term: "Where to limit",
        detail:
          "Limits can live in an API gateway, in each service or in a shared store such as Redis so every server sees the same counts. Limit by user, API key or IP address depending on the threat.",
      },
      {
        term: "Responding",
        detail:
          "Reject with HTTP 429 Too Many Requests and a Retry-After header so well behaved clients know when to come back.",
      },
    ],
    takeaways: [
      "Limit by the identity you trust most: API key, then user, then IP.",
      "A shared counter keeps limits consistent across many servers.",
      "Allow short bursts but enforce the average rate.",
      "Tell clients when they can retry.",
    ],
    terms: [
      "Token bucket",
      "Leaky bucket",
      "Fixed window",
      "Sliding window",
      "HTTP 429",
      "Retry-After header",
      "API gateway",
      "Load shedding",
    ],
    examples: [
      "Limiting login attempts per account and per IP",
      "Per key quotas for a public API",
      "Shedding low priority traffic during overload",
    ],
    interview:
      "Choose an algorithm (token bucket is a safe answer), say where the counters live and what key you limit on, and describe the response clients get. Mention what happens if the counter store is unavailable.",
    pitfalls: [
      "Counting in each server's memory so limits multiply with servers",
      "Limiting only by IP, which punishes shared networks",
      "Fixed windows that allow double bursts",
      "Failing closed and blocking everyone when the limiter's store is down",
    ],
    practices: [
      "Keep counters in a fast shared store",
      "Pick limits per endpoint based on cost",
      "Return 429 with Retry-After",
      "Decide ahead of time whether to fail open or closed",
    ],
    check: {
      question: "Why does a token bucket allow bursts while still enforcing an average rate?",
      answer:
        "Unused tokens accumulate up to the bucket's size, so a quiet client can spend several at once. Over time it can never use more than the refill rate, so the average stays bounded.",
    },
    monsterHunter: {
      title: "Gathering limits in the field",
      summary:
        "A mining spot only gives up so much ore before it needs time to regrow, so one greedy hunter cannot strip it bare for the rest of the party. Save your visits and you can mine several times in a row, but over a whole expedition nobody takes more than the spot regrows.",
    },
  },
  {
    slug: "monitoring",
    title: "Monitoring and alerting",
    group: "Staying up",
    summary:
      "You cannot fix what you cannot see. Metrics, logs and traces show how a system behaves in production, and good alerts wake someone only when users are actually affected.",
    keyIdeas: [
      {
        term: "Metrics",
        detail:
          "Numbers over time: request rate, error rate, latency percentiles, queue depth, CPU. Cheap to store and good for dashboards and alerts.",
      },
      {
        term: "Logs and traces",
        detail:
          "Logs record individual events with detail. Traces follow one request across services and show where its time went, which is how you find the slow hop in a long chain.",
      },
      {
        term: "Golden signals",
        detail:
          "Latency, traffic, errors and saturation summarize the health of most services. Watching these four catches most problems.",
      },
      {
        term: "SLOs and alerts",
        detail:
          "A service level objective such as 99.9 percent of requests under 300 ms defines good enough. Alert when you are burning through the error budget, not on every CPU spike.",
      },
    ],
    takeaways: [
      "Alert on symptoms users feel, not on every internal cause.",
      "Every alert should need a human to act.",
      "Traces explain latency across services.",
      "Define success as an SLO before arguing about reliability.",
    ],
    terms: [
      "Metrics, logs, traces",
      "Golden signals",
      "SLI, SLO, SLA",
      "Error budget",
      "Distributed tracing",
      "Dashboards",
      "On call",
      "Alert fatigue",
    ],
    examples: [
      "An alert on error rate above 1 percent for five minutes",
      "A trace showing one slow database query inside a checkout",
      "A dashboard for queue depth and consumer lag",
    ],
    interview:
      "Close your design with how you would know it is healthy: the key metrics, the SLO, and what pages someone at night. It shows you think about running the system, not just building it.",
    pitfalls: [
      "Alerting on everything until people ignore alerts",
      "Logging without request IDs, so events cannot be connected",
      "Only watching averages",
      "No monitoring on queues and background jobs",
    ],
    practices: [
      "Track the golden signals for every service",
      "Attach a request ID to every log line and trace",
      "Write an SLO and alert on error budget burn",
      "Review alerts regularly and delete noisy ones",
    ],
    check: {
      question: "Why alert on user facing symptoms rather than on causes like high CPU?",
      answer:
        "High CPU may not hurt anyone, while users can suffer with CPU looking fine. Alerting on symptoms such as error rate and latency means every page reflects real impact, which keeps alerts trusted.",
    },
    monsterHunter: {
      title: "Reading the monster's tells",
      summary:
        "A veteran watches for the limp, the drool and the angry glow rather than counting every swing. Those signs say the fight has changed and it is time to act. The Handler's field notes record each hunt so you can trace exactly when the Diablos started burrowing. A party that panics at every roar never lands a hit.",
    },
  },
];
