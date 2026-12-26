export interface Chapter {
  number: number;
  slug: string;
  title: string;
  difficulty: string;
  readingTime: string;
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

export const BOOK_PARTS = [
  { name: "Foundations of Data Systems", chapters: [1, 2, 3, 4] },
  { name: "Distributed Data", chapters: [5, 6, 7, 8, 9] },
  { name: "Derived Data", chapters: [10, 11, 12] },
];

export const chapters: Chapter[] = [
  {
    number: 1,
    slug: "reliable-scalable-maintainable",
    title: "Reliable, Scalable, and Maintainable Applications",
    difficulty: "Beginner",
    readingTime: "2-3 hours",
    summary:
      "Introduction to what makes an application data-intensive (handling large quantity, complexity, or velocity of data) as opposed to compute-intensive. The chapter outlines the foundational concerns for any data system: reliability, scalability, and maintainability. It also surveys standard data system components (databases, caches, search indexes, stream and batch processors) that are often combined to build complex applications.",
    keyIdeas: [
      {
        term: "Reliability",
        detail:
          "The system should continue to function correctly even when faults occur (e.g. hardware failures, software bugs, human error). Distinguish faults (individual component failures) from failures (the system as a whole stops working). Techniques like redundancy and fault-tolerant design improve reliability.",
      },
      {
        term: "Scalability",
        detail:
          "The system's performance should scale reasonably with increased load (data volume, traffic, or complexity). Introduces metrics for load (throughput, QPS, etc.) and performance (latency). Emphasizes looking at percentile latencies (e.g. p95, p99) rather than just averages, since tail latency (worst-case delays) strongly affect user experience.",
      },
      {
        term: "Maintainability",
        detail:
          "Over time systems evolve and are worked on by many people, so they must be built for easy maintenance and adaptation. Kleppmann highlights three aspects: Operability (making life easy for ops/DevOps to keep the system running smoothly), Simplicity (managing complexity so the system is easier to understand and change), and Evolvability (ability to make changes, add features, and manage schema or software upgrades over time).",
      },
      {
        term: "Combining tools",
        detail:
          "Modern data systems often compose multiple specialized components (e.g. using a database for storage, a cache for speed, a search index for querying, a stream processor for async tasks, etc.). The API hides the integration of these components, essentially creating a custom data platform out of building blocks.",
      },
    ],
    takeaways: [
      "Reliable, scalable, maintainable systems don't happen by accident; they result from careful design focusing on these concerns from the start.",
      "Reliability means expecting things to go wrong and designing to prevent faults from becoming user-visible failures (through redundancy, replication, etc.).",
      "Scalability requires measuring system performance under load and designing architectures (often distributed, 'shared-nothing' systems) that can expand capacity.",
      "Maintainability means the system can be understood and modified by engineers over its lifetime. Good abstractions, clear code, thorough monitoring/telemetry, and minimizing complexity help avoid creating fragile 'legacy' systems.",
    ],
    terms: [
      "Fault vs Failure",
      "Throughput vs Latency",
      "Percentile (p99) latency",
      "Tail latency",
      "Head-of-line blocking",
      "Vertical scaling vs Horizontal scaling (shared-nothing)",
      "Elastic scaling (auto-scaling) vs manual scaling",
      "Operability, Simplicity, Evolvability",
    ],
    examples: [
      "Web service handling requests and tail latency",
      "Single powerful server vs cluster of commodity servers",
      "Database replication for fault tolerance",
      "Load balancing across multiple servers",
    ],
    interview:
      "Open every design answer with requirements and load: requests per second, the ratio of reads to writes, data size, and a latency target stated as a percentile. Then say what can fail and how you would notice.",
    pitfalls: [
      "Underestimating failure modes",
      "Not measuring performance metrics",
      "Ignoring technical debt",
      "Over-engineering solutions",
    ],
    practices: [
      "Design for failure",
      "Measure everything",
      "Document system behavior",
      "Plan for growth",
      "Regular performance testing",
    ],
    check: {
      question: "Why report p99 latency instead of the average?",
      answer:
        "The average hides the slowest requests, which often belong to the most active users with the most data. p99 says how slow the worst 1 in 100 requests is, and a page that makes many backend calls hits that tail often.",
    },
    monsterHunter: {
      title: "Reliable, Scalable, and Maintainable Monster Hunter Guilds",
      summary:
        "How to build a Monster Hunter Guild that can handle massive quests, rare monster events, and evolving hunter teams. Focuses on reliability (no failed hunts!), scalability (handling Elder Dragon invasions), and maintainability (keeping the guild hall running and hunters happy).",
    },
  },
  {
    number: 2,
    slug: "data-models",
    title: "Data Models and Query Languages",
    difficulty: "Intermediate",
    readingTime: "3-4 hours",
    summary:
      "Survey of different data models and their query languages, and how the choice of data model affects application design. The chapter compares the relational model with newer document (NoSQL) and graph data models, discussing their strengths, weaknesses, and use cases. It emphasizes that data modeling is fundamental - the way data is structured in a system influences how you think about problems and what is easy or hard to do.",
    keyIdeas: [
      {
        term: "Relational model",
        detail:
          "Data is organized in tables with rows and columns, with a fixed schema and powerful SQL for queries (good for structured data and many-to-many relationships).",
      },
      {
        term: "Document model",
        detail:
          "Data is stored as hierarchical JSON/BSON documents, often schema-flexible and stored denormalized (good for nesting one-to-many data, schema flexibility, and locality of data reads). Joins are weaker in pure document stores, so many-to-many relationships can be awkward.",
      },
      {
        term: "Graph model",
        detail:
          "Data as vertices (nodes) and edges (relationships), suited for highly interconnected data. Two common approaches: property graphs (e.g. Neo4j) which store arbitrary key-value properties on nodes/edges, and triple stores (RDF/SPARQL, or Datomic's entity-attribute-value model) which represent data as subject; predicate; object triples.",
      },
      {
        term: "Query language paradigms",
        detail:
          "Declarative (you specify what result you want, e.g. SQL, Datalog, Cypher) vs Imperative (you specify how to navigate the data, e.g. using a step-by-step traversal API like Gremlin for graphs).",
      },
    ],
    takeaways: [
      "There is no one 'best' data model: the optimal choice depends on the nature of the data and how the application queries it.",
      "Data models profoundly affect how you structure your application's data processing.",
      "The choice of query language (SQL vs NoSQL API vs graph query) also influences developer productivity and bug risk.",
    ],
    terms: [
      "Schema-on-write vs Schema-on-read",
      "Normalization vs Denormalization",
      "Declarative vs Imperative queries",
      "Datalog, Cypher, SPARQL",
      "One-to-many vs many-to-many",
      "Property graphs",
      "Triple stores",
    ],
    examples: [
      "User data with blog posts in different models",
      "Social network traversals in graph vs relational models",
      "E-commerce product catalog in document vs relational models",
    ],
    interview:
      "Pick the data model from the access patterns: documents for records that are read together as one tree, relational for many to many relationships and joins, and graphs when questions follow connections several hops away.",
    pitfalls: [
      "Choosing the wrong data model for the use case",
      "Over-normalization",
      "Ignoring query performance",
      "Poor schema design",
    ],
    practices: [
      "Start with the simplest model that works",
      "Consider query patterns early",
      "Plan for schema evolution",
      "Document data model decisions",
    ],
    check: {
      question:
        "A résumé site stores each profile with its jobs and schools. Why does a document model fit, and what would push you back toward relational?",
      answer:
        "Each profile is read as one tree, so a document gives locality and needs no joins. Once companies and schools become shared entities with their own pages and you query across profiles, the many to many links favor relational joins.",
    },
    monsterHunter: {
      title: "Monster Data Models and Hunter Query Languages",
      summary:
        "How to catalog monsters, their weaknesses, and loot tables. Compares the classic Hunter's Notes (relational model) with new research logs (document model) and monster family trees (graph model).",
    },
  },
  {
    number: 3,
    slug: "storage-and-retrieval",
    title: "Storage and Retrieval",
    difficulty: "Advanced",
    readingTime: "4-5 hours",
    summary:
      "How databases internally store data on disk and retrieve it efficiently. This chapter dives into storage engine architecture, comparing log-structured storage (append-only logs and LSM-trees) vs. page-oriented storage (B-Tree indexes), and also touches on data warehousing storage (columnar formats) and indexing strategies. It distinguishes systems optimized for OLTP (transaction processing) vs. OLAP (analytics) workloads.",
    keyIdeas: [
      {
        term: "Log-Structured Storage & LSM-Trees",
        detail:
          "Many write-optimized databases use a log-based approach, appending writes to disk sequentially. Data is organized in segments and merged in the background. One implementation is the Log-Structured Merge-Tree (LSM), which maintains a memory buffer (memtable) and periodically writes sorted segments to disk (SSTables), merging and compacting them over time.",
      },
      {
        term: "Hash Indexes vs Sorted Indexes",
        detail:
          "A simple form of log-structured storage uses hash maps in memory to point to file offsets (as in Bitcask/Riak), which is fast for key-value lookups but doesn't support efficient range scans. Sorted-string tables (SSTables) enable merging and range queries by keeping data sorted by key.",
      },
      {
        term: "B-Trees",
        detail:
          "The most common index structure for databases, optimized for random reads/writes on disk. B-Trees organize data in fixed-size blocks (pages), maintaining a tree of keys that guides search to the correct page.",
      },
      {
        term: "Storage and Retrieval in OLTP vs OLAP",
        detail:
          "OLTP systems favor row-based storage (storing all columns of a row together) for quick reads/writes of single records, whereas OLAP systems (data warehouses) often use columnar storage; storing each column separately for compression and efficient scans on columns of interest.",
      },
    ],
    takeaways: [
      "Storage engines use different structures under the hood, and understanding these helps in choosing the right database for your use case.",
      "The design of indexing structures (hash vs sorted, B-tree vs LSM) affects not only performance but also capabilities.",
      "OLAP vs OLTP divergence: one size does not fit all. Systems optimized for analytics use very different storage optimizations than systems for handling high rates of small transactions.",
      "Many modern databases blend approaches (some use B-tree indexes but also log-structured techniques, or offer both row and column storage in one system).",
    ],
    terms: [
      "LSM-Tree",
      "B-Tree/B+Tree",
      "Write-Ahead Log",
      "Column-oriented storage",
      "Compaction",
      "Bloom filters",
      "SSTables",
    ],
    examples: [
      "B-Tree structure showing pages and child pointers",
      "LSM-tree workflow with memtable and SSTables",
      "Columnar storage for analytics",
    ],
    interview:
      "When asked which database to use, describe the write and read pattern: LSM trees for heavy write throughput, B-trees for predictable reads and updates in place, and column stores for analytics scans. Every index speeds reads and slows writes.",
    pitfalls: [
      "Ignoring write amplification",
      "Poor index selection",
      "Inadequate monitoring",
      "Not considering storage characteristics",
    ],
    practices: [
      "Choose appropriate storage engine",
      "Monitor storage metrics",
      "Regular maintenance",
      "Backup strategies",
    ],
    check: {
      question: "Why are LSM trees usually faster for writes than B-trees?",
      answer:
        "They turn writes into sequential appends to a log and an in memory table, then sort and merge on disk in the background. A B-tree has to find and rewrite a page in place, which means random writes plus a write ahead log entry.",
    },
    monsterHunter: {
      title: "Storage and Retrieval in the Item Box",
      summary:
        "How the item box and supply chest keep your potions, traps, and monster parts organized. Compares pouch management (log-structured) with item box sorting (B-Tree), and how to quickly retrieve the right item mid-hunt.",
    },
  },
  {
    number: 4,
    slug: "encoding-and-evolution",
    title: "Encoding and Evolution",
    difficulty: "Intermediate",
    readingTime: "2-3 hours",
    summary:
      "Data encoding formats and how data evolves over time. This chapter discusses how to serialize data for storage or communication, and how to handle schema changes and compatibility as applications evolve. It covers formats like JSON, XML, and binary encodings (Thrift, Protocol Buffers, Avro) and delves into schema evolution strategies for backward and forward compatibility.",
    keyIdeas: [
      {
        term: "Encoding Formats",
        detail:
          "Different ways to encode data structures: human-readable text formats (JSON, XML, CSV) vs. binary formats (Thrift, ProtoBuf, Avro). Text formats are flexible and easy for debugging but larger in size; binary formats are compact and often faster to parse.",
      },
      {
        term: "Schema Evolution",
        detail:
          "How to change the structure of data without breaking compatibility. The idea of backward compatibility (new readers can still understand old data) and forward compatibility (old readers can skip over or default new fields in new data).",
      },
      {
        term: "Data Flow and APIs",
        detail:
          "Discusses how data is encoded when sent between services and how APIs evolve. There's a section on RPC (Remote Procedure Calls) vs REST/HTTP+JSON, and the pitfalls of making services too tightly coupled.",
      },
      {
        term: "Evolution in Practice",
        detail:
          "Strategies like adding new fields with default values, using versioning in APIs, or message formats. If you control both client and server upgrades, one strategy is to deploy servers that can handle both old and new formats during a transition.",
      },
    ],
    takeaways: [
      "Choosing an appropriate data encoding is important for efficient communication and future-proofing.",
      "Always design protocols and storage with evolution in mind: assume that at some point you will need to add or change fields.",
      "There is no silver bullet for backwards compatibility, but the chapter gives guidelines (add only optional fields or fields with defaults, remove only optional fields, and never reuse a removed field's tag).",
      "Decoupling is key: services communicating via a well-defined, evolvable API (or via an event log) can be changed independently.",
    ],
    terms: [
      "Schema Evolution",
      "Backward/Forward Compatibility",
      "RPC vs REST",
      "Idempotency",
      "Protocol Buffers",
      "Avro Schema",
      "Thrift",
    ],
    examples: [
      "Evolving a data schema with new fields",
      "RPC definition changes and versioning",
      "API versioning strategies",
    ],
    interview:
      "When services or clients upgrade at different times, say how old and new versions coexist: add optional fields with defaults, never reuse a field tag, and roll out code that can read the new format before code that writes it.",
    pitfalls: [
      "Breaking changes in APIs",
      "Poor versioning strategy",
      "Inadequate documentation",
      "Ignoring backward compatibility",
    ],
    practices: [
      "Design for evolution",
      "Maintain backward compatibility",
      "Document changes thoroughly",
      "Use appropriate encoding formats",
    ],
    check: {
      question:
        "A new server writes a field that old servers do not know. Which kind of compatibility does that need, and what should the old server do?",
      answer:
        "Forward compatibility: old code reading newer data. The old server should ignore the unknown field and, if it rewrites the record, keep the field instead of dropping it.",
    },
    monsterHunter: {
      title: "Encoding and Evolution of Hunter Tools",
      summary:
        "How hunter gadgets and gear evolve over time. Discusses how to upgrade and modify weapons, and how to keep compatibility with old monster parts and new upgrades.",
    },
  },
  {
    number: 5,
    slug: "replication",
    title: "Replication",
    difficulty: "Advanced",
    readingTime: "3-4 hours",
    summary:
      "Replication is keeping copies of the same data on multiple nodes. This chapter explores why and how systems replicate data for reliability and scalability, and compares different replication architectures (leader-based, multi-leader, leaderless). It also covers consistency issues that arise with replication and how to handle them.",
    keyIdeas: [
      {
        term: "Reasons for Replication",
        detail:
          "To increase data reliability/availability (if one node dies, others have a copy), to improve read throughput (many nodes can serve read queries in parallel), and to reduce latency by placing data closer to users (geo-replication).",
      },
      {
        term: "Leader-based (Single-Leader) Replication",
        detail:
          "One node acts as the leader (primary) and clients send all writes to this leader. The leader serializes the writes (defining an order) and then propagates the changes to follower replicas (secondary nodes).",
      },
      {
        term: "Multi-Leader Replication (Master-Master)",
        detail:
          "Multiple nodes accept writes (useful for multi-datacenter setups, collaborative apps, or offline clients syncing later). Each leader asynchronously replicates its writes to the other leaders.",
      },
      {
        term: "Leaderless Replication",
        detail:
          "Used by Dynamo-style systems (Cassandra, Riak, Amazon Dynamo). There is no single leader; any replica can accept writes which are sent to all replicas. Consistency is achieved via quorums.",
      },
    ],
    takeaways: [
      "Replication is essential for fault tolerance and scaling reads, but it introduces the challenge of keeping data copies consistent.",
      "With any replication, one must decide on consistency guarantees for the application: strong consistency vs eventual consistency.",
      "Handling failover correctly in leader-based systems is hard (further explored in later chapters with consensus).",
      "Multi-leader and leaderless systems avoid single points of failure for writes but push complexity to conflict resolution.",
    ],
    terms: [
      "Synchronous vs Asynchronous replication",
      "Failover",
      "Split brain",
      "Quorum (W+R>N)",
      "Eventual consistency",
      "Read-after-write consistency",
      "Monotonic reads",
    ],
    examples: [
      "Leader failure and follower promotion",
      "Write conflicts in multi-leader systems",
      "Quorum-based read/write operations",
    ],
    interview:
      "Expect questions about replication lag and failover. Explain read your own writes (read from the leader, or wait until the replica has caught up) and quorums: with n replicas, w + r > n means every read overlaps the latest write.",
    pitfalls: [
      "Split brain scenarios",
      "Inconsistent replication",
      "Poor failover handling",
      "Network partition issues",
    ],
    practices: [
      "Monitor replication lag",
      "Test failover procedures",
      "Implement proper quorum",
      "Handle conflicts gracefully",
    ],
    check: {
      question:
        "With 5 replicas, a write waits for 3 acknowledgments. How many replicas must a read ask so it always sees that write?",
      answer:
        "3. w + r > n needs r > 5 - 3 = 2, so a read of 3 replicas always includes at least one that has the write.",
    },
    monsterHunter: {
      title: "Replication: Palico Backup and Felyne Teams",
      summary:
        "How to ensure your hunts never fail by bringing backup Palicoes and forming Felyne teams. Discusses leader-based (main hunter), multi-leader (co-op), and leaderless (Palico-only) strategies for success.",
    },
  },
  {
    number: 6,
    slug: "partitioning",
    title: "Partitioning",
    difficulty: "Advanced",
    readingTime: "3-4 hours",
    summary:
      "Partitioning (also called sharding) data across multiple nodes to scale beyond the limits of a single machine. This chapter covers how data is split into partitions, how to route queries to the right partition, and challenges like uneven data distribution, rebalancing, and operations across partitions.",
    keyIdeas: [
      {
        term: "What is Partitioning",
        detail:
          "Instead of every node having all data, each node has only a subset (partition) of the data. Different systems call partitions by various names; shard, region, tablet, vnode, etc.",
      },
      {
        term: "Partitioning Strategies",
        detail:
          "By Key Range (assign continuous ranges of a key space to each partition) and By Hash of Key (apply a hash function to the key and use that to determine the partition).",
      },
      {
        term: "Secondary Indexes in a Partitioned DB",
        detail:
          "Local index per shard (scatter-gather) vs Global index. Each approach has trade-offs between read efficiency and write complexity.",
      },
      {
        term: "Rebalancing Partitions",
        detail:
          "As nodes are added or removed, or data distribution changes, you may need to move data between partitions. Strategies include fixed number of partitions with virtual nodes and dynamic partitioning.",
      },
    ],
    takeaways: [
      "Proper partitioning is essential for scalable systems, but it adds complexity in query processing and data management.",
      "Once partitioned, coordination becomes necessary: you need a way to route requests to the right partition.",
      "Distributed transactions or joins across partitions are not straightforward.",
      "Rebalancing shards is non-trivial; a good design tries to minimize the need for frequent rebalancing.",
    ],
    terms: [
      "Sharding",
      "Consistent Hashing",
      "Virtual nodes",
      "Scatter-gather query",
      "Hot spots",
      "Key range vs hash partitioning",
      "Data locality",
    ],
    examples: [
      "Consistent hashing ring for partition assignment",
      "Query routing in a partitioned system",
      "Hot spot mitigation strategies",
    ],
    interview:
      "Choose the partition key out loud. Hash partitioning spreads load but loses range queries; key ranges keep range queries but risk hot spots. Explain how a celebrity's key or a timestamp key becomes a hot spot and how to split it.",
    pitfalls: [
      "Uneven data distribution",
      "Hot spots",
      "Complex query patterns",
      "Rebalancing overhead",
    ],
    practices: [
      "Choose appropriate partitioning strategy",
      "Monitor partition distribution",
      "Plan for rebalancing",
      "Consider query patterns",
    ],
    check: {
      question: "Why is partitioning a write heavy log by the current date a bad choice?",
      answer:
        "Every write for today lands on the same partition, which becomes a hot spot while the others sit idle. Putting something spread out first in the key, such as a sensor id, distributes the writes.",
    },
    monsterHunter: {
      title: "Partitioning: Dividing the Hunting Grounds",
      summary:
        "How to split up the map for efficient monster tracking and gathering. Covers sharding the Ancient Forest, assigning zones, and rebalancing when monsters migrate.",
    },
  },
  {
    number: 7,
    slug: "transactions",
    title: "Transactions",
    difficulty: "Advanced",
    readingTime: "3-4 hours",
    summary:
      "In distributed systems or databases, a transaction is a mechanism to group multiple reads/writes into a single logical operation that either completely succeeds or fails. This chapter explains the principles of database transactions, the ACID properties, isolation levels, and how transactions can be implemented. It digs into concurrency issues and how databases ensure consistency when many transactions execute in parallel.",
    keyIdeas: [
      {
        term: "ACID Properties",
        detail:
          "Atomicity (all or nothing), Consistency (the transaction moves the database from one valid state to another), Isolation (concurrent transactions don't interfere), Durability (once committed, data won't be lost). Kleppmann points out that consistency is mostly a property of the application, which defines what valid means, rather than of the database.",
      },
      {
        term: "Isolation and Concurrency",
        detail:
          "The most subtle property is isolation: how to make concurrent operations result in the same state as some serial order of transactions.",
      },
      {
        term: "Anomalies and Concurrency Bugs",
        detail: "Examples include Dirty read, Lost update, Write skew, and Phantom reads.",
      },
      {
        term: "Techniques for Implementing Serializability",
        detail:
          "Two-Phase Locking (2PL), Serializable Snapshot Isolation (SSI), and Actual Serial Execution or Single-Threaded approaches.",
      },
    ],
    takeaways: [
      "Transactions are a powerful abstraction for simplifying concurrency in applications.",
      "The strongest guarantees (serializable) can have performance costs, so many systems default to slightly weaker isolation.",
      "Achieving ACID across nodes is hard (2PC and possible blocking).",
      "Many NoSQL systems chose to forgo distributed transactions to gain scalability, but this means developers have to handle cross-partition consistency manually.",
    ],
    terms: [
      "ACID",
      "Isolation levels",
      "Two-phase locking",
      "MVCC",
      "Serializability",
      "Deadlocks",
      "Write skew",
    ],
    examples: ["Bank account transfers", "Ticket booking system", "Inventory management"],
    interview:
      "Booking, payment and inventory questions are about concurrency. Name the anomaly (lost update, write skew, double booking) and the fix: an atomic update, SELECT FOR UPDATE, a unique constraint, or serializable isolation.",
    pitfalls: ["Deadlocks", "Lost updates", "Dirty reads", "Poor isolation level choice"],
    practices: [
      "Choose appropriate isolation level",
      "Keep transactions short",
      "Handle deadlocks gracefully",
      "Monitor transaction performance",
    ],
    check: {
      question:
        "Two doctors each check that the other is still on call, then both go off call. Which anomaly is this, and what prevents it?",
      answer:
        "Write skew: both transactions read the same rows and then updated different ones. Serializable isolation prevents it, and so does locking the rows that were read with SELECT FOR UPDATE.",
    },
    monsterHunter: {
      title: "Transactions: The Art of Trading and Crafting",
      summary:
        "How to ensure fair trades and successful crafting. Explains the rules of trading, crafting multiple items at once, and making sure no materials are lost in the process.",
    },
  },
  {
    number: 8,
    slug: "distributed-trouble",
    title: "The Trouble with Distributed Systems",
    difficulty: "Advanced",
    readingTime: "3-4 hours",
    summary:
      "An eye-opening tour of the numerous ways distributed systems can fail or behave unexpectedly. This chapter is a cautionary discussion of the inherent challenges when you have a system spread across multiple machines: unreliable networks, clock skew, process pause (e.g. GC), partial failures, etc. It sets the stage for why achieving the guarantees we want (like consistency and reliability) is so hard in distributed environments.",
    keyIdeas: [
      {
        term: "Partial Failures",
        detail:
          "Unlike a single machine, in a distributed system components can fail independently. One node might crash or be slow, but others are fine.",
      },
      {
        term: "Unreliable Networks",
        detail:
          "Networks can drop messages, deliver them out of order, duplicate them, or arbitrarily delay them.",
      },
      {
        term: "Unreliable Clocks",
        detail:
          "Each machine has its own clock and they are never perfectly synchronized. Even with NTP, clocks can drift by milliseconds or more.",
      },
      {
        term: "Process Pauses and GC",
        detail:
          "In a distributed system, any node might halt unpredictably (e.g., stop-the-world garbage collection pauses a Java process for seconds).",
      },
      {
        term: "Consensus is Hard",
        detail:
          "It's hinted that reaching agreement in distributed systems is fundamentally tricky due to the above issues.",
      },
    ],
    takeaways: [
      "Distributed systems amplify the potential for things to go wrong. We must design with defensive principles.",
      "There's no perfect solution to these issues: only mitigations.",
      "A node cannot trust its own view of the situation: decisions such as declaring a node dead are made by a quorum of nodes.",
      "Understanding these fundamental challenges is necessary when building or using distributed data systems.",
    ],
    terms: [
      "Network partition",
      "Clock drift",
      "Stop-the-world GC",
      "Fencing token",
      "Byzantine failures",
      "Timeouts and failure detection",
      "Process pauses",
    ],
    examples: [
      "Network partition scenarios",
      "Clock synchronization issues",
      "GC-induced pauses in distributed systems",
    ],
    interview:
      "Show that you design for partial failure: timeouts with retries and idempotency keys, no reliance on synchronized clocks to order events, and fencing tokens so a paused old leader cannot overwrite newer data.",
    pitfalls: [
      "Assuming perfect networks",
      "Ignoring clock drift",
      "Not handling partitions",
      "Poor failure detection",
    ],
    practices: [
      "Design for partial failures",
      "Use appropriate timeouts",
      "Implement proper fencing",
      "Monitor system health",
    ],
    check: {
      question:
        "A lock holder pauses for 30 seconds of garbage collection, its lease expires, and another client takes the lock. How do you stop the first client's late write?",
      answer:
        "Fencing tokens: the lock service hands out an increasing number with each lease, and the storage rejects any write carrying a token lower than one it has already seen.",
    },
    monsterHunter: {
      title: "The Trouble with Monster Ecosystems",
      summary:
        "A look at the chaos of the New World: unpredictable monster behavior, weather changes, and Palico mishaps. Why hunting is never as simple as it seems.",
    },
  },
  {
    number: 9,
    slug: "consistency-and-consensus",
    title: "Consistency and Consensus",
    difficulty: "Advanced",
    readingTime: "4-5 hours",
    summary:
      "This chapter tackles the algorithms and concepts that allow a distributed system to agree on data or an order of operations, which is crucial for achieving strong consistency. It covers consistency models like linearizability and causal consistency, and explains consensus algorithms and primitives such as total order broadcast and the Paxos, Raft and Zab algorithms that underpin fault-tolerant agreement in distributed databases.",
    keyIdeas: [
      {
        term: "Consistency Models",
        detail:
          "The strongest model discussed is Linearizability (also known as atomic or strong consistency), which means every operation behaves as if it occurred instantaneously at some point between its invocation and completion.",
      },
      {
        term: "Causal Consistency",
        detail:
          "A slightly weaker model is causal consistency, which ensures that if one operation causally affects another, then everyone must see A before B.",
      },
      {
        term: "Total Order Broadcast (Atomic Broadcast)",
        detail: "This is introduced as a communication primitive equivalent to consensus.",
      },
      {
        term: "Consensus and Algorithms",
        detail:
          "The chapter explains that certain problems like linearizable compare-and-swap register or atomic transaction commit are equivalent to consensus.",
      },
    ],
    takeaways: [
      "Linearizability in a distributed system comes at a cost: it usually needs consensus, and it is slowed by network delays.",
      "It's highlighted that many practical systems provide a linearizable core which larger distributed systems then rely on.",
      "The chapter also reinforces the difference between safety and liveness: consensus algorithms ensure no two nodes decide differently (safety) but under extreme conditions they might halt progress (liveness sacrificed to maintain safety).",
      "In essence, if you need absolute ordering (like a transaction log or a unique sequence generator), you will likely use a consensus-based approach, accepting the overhead.",
    ],
    terms: [
      "Linearizability",
      "Causal consistency",
      "Total order broadcast",
      "Paxos/Raft",
      "ZAB",
      "Quorum",
      "Leader election",
    ],
    examples: [
      "Distributed lock service",
      "Leader election in a cluster",
      "Consensus in distributed databases",
    ],
    interview:
      "Leader election, unique ids and distributed locks need consensus. Say you would use a proven service such as ZooKeeper or etcd rather than build it, and keep linearizability and serializability apart.",
    pitfalls: [
      "Poor consistency model choice",
      "Ignoring liveness properties",
      "Complex consensus implementations",
      "Network partition handling",
    ],
    practices: [
      "Choose appropriate consistency model",
      "Use proven consensus algorithms",
      "Monitor consensus performance",
      "Handle leader failures gracefully",
    ],
    check: {
      question: "What is the difference between linearizability and serializability?",
      answer:
        "Linearizability is a recency guarantee on a single object: once a write completes, every later read sees it. Serializability is about transactions behaving as if they ran one at a time, in some order that need not match real time.",
    },
    monsterHunter: {
      title: "Consistency and Consensus: Deciding the Next Hunt",
      summary:
        "How the guild decides which monster to hunt next. Covers voting, consensus, and making sure everyone agrees before heading out.",
    },
  },
  {
    number: 10,
    slug: "batch-processing",
    title: "Batch Processing",
    difficulty: "Intermediate",
    readingTime: "3-4 hours",
    summary:
      "This chapter shifts focus to derived data: how to process large data sets in bulk (offline, not user request-driven) to compute results like analytics, reports, or transformations. It covers the principles of batch processing with systems like Hadoop MapReduce and its successors, and how batch workflows turn raw data into useful aggregated data.",
    keyIdeas: [
      {
        term: "MapReduce Paradigm",
        detail:
          "Introduced by Google and popularized via Apache Hadoop, MapReduce was a pioneering batch processing model.",
      },
      {
        term: "Joining Data in Batch",
        detail:
          "Real-world batch jobs often need to combine multiple datasets. MapReduce can perform joins in two main approaches: Reduce-side join and Map-side join.",
      },
      {
        term: "Evolution beyond MapReduce",
        detail:
          "Newer dataflow engines (like Apache Spark, Apache Flink, or Tez) offer more flexible paradigms.",
      },
      {
        term: "Data Pipelines and Workflow",
        detail:
          "The chapter also touches on the idea of workflow managers or pipeline orchestration.",
      },
    ],
    takeaways: [
      "Batch processing is about throughput over latency: crunching large volumes of data efficiently.",
      "The MapReduce model, while not as dominant now, introduced key ideas for scaling out data processing.",
      "Modern batch engines improve on MapReduce by supporting more complex workflows in one job.",
      "Having recomputability and storing raw data is valuable; if you have the raw logs, you can always derive new insights with batch jobs later.",
    ],
    terms: [
      "MapReduce",
      "Shuffle",
      "DAG of tasks",
      "Checkpointing",
      "Data lineage",
      "Sort-merge join",
      "Data skew",
    ],
    examples: [
      "Word count in MapReduce",
      "Join operations in batch processing",
      "Log analysis pipeline",
      "ETL workflows",
    ],
    interview:
      "For analytics, reports and rebuilding indexes, describe a batch pipeline: immutable input, a job that reads all of it, and output written to a new location so a bad run can be thrown away and rerun.",
    pitfalls: [
      "Poor data partitioning",
      "Inefficient joins",
      "Resource underutilization",
      "Lack of monitoring",
    ],
    practices: [
      "Design for fault tolerance",
      "Optimize data locality",
      "Monitor job progress",
      "Plan resource allocation",
    ],
    check: {
      question:
        "Why should a batch job write its output to a new location instead of updating the live database in place?",
      answer:
        "The input never changes, so a buggy job can be fixed and rerun while the old output stays in use until the new one is checked. Writing into the live database row by row is slow and leaves partial results when a job fails.",
    },
    monsterHunter: {
      title: "Batch Processing: Gathering Expeditions and Resource Runs",
      summary:
        "How to efficiently gather resources in bulk. Explains the principles of gathering expeditions, mining runs, and how to process large amounts of loot at once.",
    },
  },
  {
    number: 11,
    slug: "stream-processing",
    title: "Stream Processing",
    difficulty: "Advanced",
    readingTime: "4-5 hours",
    summary:
      "Complementing batch, this chapter focuses on stream processing; processing data continuously as it arrives, for low-latency insights. It covers message passing systems, event streams, and techniques for handling unbounded data in real time (or near-real time), including topics like message brokers, event time vs processing time, windowing, and fault tolerance in stream jobs.",
    keyIdeas: [
      {
        term: "Differences from Batch",
        detail:
          "Stream processing deals with unbounded data (potentially infinite streams of events), as opposed to fixed-size batch inputs.",
      },
      {
        term: "Messaging Systems",
        detail:
          "The chapter outlines how data is delivered in streams: Direct peer-to-peer messaging, Message Queues/Brokers, and Log-based brokers.",
      },
      {
        term: "Time and Order in Streams",
        detail:
          "A big challenge is that events can arrive out of order or late. The chapter differentiates event time vs processing time.",
      },
      {
        term: "Windowing",
        detail:
          "Because streams are infinite, to compute aggregates you define windows (time bounds), for example counting events per minute, or a sliding 1-hour window updated every 5 minutes.",
      },
    ],
    takeaways: [
      "Streaming systems complement batch by handling data that never stops coming.",
      "Designing streaming pipelines requires thinking about time progression and incomplete data.",
      "There are inherent trade-offs in correctness vs latency: waiting longer yields more complete data but increases output latency.",
      "Integrating streams with existing systems calls for patterns like CDC or event sourcing to avoid consistency problems.",
    ],
    terms: [
      "Event time",
      "Watermarks",
      "Windowing",
      "Exactly-once processing",
      "Backpressure",
      "Stream-table duality",
      "CEP (Complex Event Processing)",
    ],
    examples: [
      "Real-time metrics computation",
      "Streaming joins",
      "Fraud detection system",
      "Real-time recommendations",
    ],
    interview:
      "Real time feeds, notifications and fraud checks lead to streams. Explain a log based broker such as Kafka, consumer offsets, partitions for ordering, and that exactly once usually means at least once delivery plus idempotent processing.",
    pitfalls: [
      "Late event handling",
      "State management complexity",
      "Resource management",
      "Processing guarantees",
    ],
    practices: [
      "Design for out-of-order events",
      "Implement proper backpressure",
      "Monitor streaming metrics",
      "Plan for state recovery",
    ],
    check: {
      question:
        "A user's events must be processed in order, but the topic has many partitions. How do you keep each user's events in order?",
      answer:
        "Use the user id as the partition key. All of a user's events then go to one partition, and order is kept within a partition.",
    },
    monsterHunter: {
      title: "Stream Processing: Real-Time Monster Tracking",
      summary:
        "How to track monsters in real time as they move across the map. Covers Scoutflies, event alerts, and handling unbounded monster movement.",
    },
  },
  {
    number: 12,
    slug: "future-of-data-systems",
    title: "The Future of Data Systems",
    difficulty: "Intermediate",
    readingTime: "2-3 hours",
    summary:
      "A forward-looking discussion on emerging trends and the author's perspective on where data-intensive applications are headed. It revisits the themes of the book (reliability, scalability, maintainability, batch/stream unification, etc.) and speculates on improvements and new paradigms that could shape the future of databases and data processing.",
    keyIdeas: [
      {
        term: "Weaknesses in Current Systems",
        detail:
          "Distributed transactions (XA/2PC) are known to have poor performance and fault-tolerance characteristics.",
      },
      {
        term: "Unification of Batch and Stream",
        detail:
          "Today's pipelines often use a Lambda architecture: batch jobs for accuracy and streaming for speed, which adds complexity.",
      },
      {
        term: "Unbundling the Database",
        detail:
          "Instead of one monolithic database doing everything, we might have specialized components connected by streams of events.",
      },
      {
        term: "Better Guarantees and Self-Healing",
        detail: "The author muses about higher-level guarantees that future systems could provide.",
      },
    ],
    takeaways: [
      "The data systems field is still evolving; the 'ideal' system that is scalable, strongly consistent, easy to use, and flexible is a moving target.",
      "One specific direction is to reduce the complexity that organizations face today in glueing together dozens of specialized systems.",
      "The chapter conveys optimism that we can do better than today's status quo.",
      "It also suggests breaking up monoliths and treating the log as the core abstraction.",
    ],
    terms: [
      "Lambda Architecture",
      "Event sourcing",
      "Change Data Capture",
      "Distributed ledger",
      "GDPR",
      "Polyglot persistence",
    ],
    examples: [
      "Unified batch/stream processing",
      "Event-driven architecture",
      "Privacy-preserving analytics",
      "Self-healing systems",
    ],
    interview:
      "A strong way to finish a design: keep one source of truth as an event log, derive caches, search indexes and analytics from it with change data capture, and rebuild any derived store by replaying the log.",
    pitfalls: [
      "Over-engineering",
      "Ignoring privacy concerns",
      "Premature optimization",
      "Neglecting security",
    ],
    practices: [
      "Design for evolution",
      "Consider ethical implications",
      "Plan for privacy",
      "Stay informed of trends",
    ],
    check: {
      question:
        "What does change data capture give you that writing to the database and the search index from application code does not?",
      answer:
        "One ordered stream of changes taken from the database, so the index applies writes in the same order. Two separate writes from the application can race or half fail and leave the stores disagreeing.",
    },
    monsterHunter: {
      title: "The Future of Monster Hunting Guilds",
      summary:
        "A look at the next generation of guilds: new lands, new monsters, and new technologies. How the guild will evolve to face even greater threats.",
    },
  },
];
