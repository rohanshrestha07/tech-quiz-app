import { QuestionBank } from "@/lib/types";

export const cloud: QuestionBank = {
  beginner: [
    {
      id: "cl-b1",
      prompt: "What does IaaS stand for?",
      options: ["Internet as a Service", "Infrastructure as a Service", "Interface as a Service", "Integration as a Service"],
      correctIndex: 1,
      explanation: "IaaS provides virtualized computing resources like servers, storage, and networking over the internet.",
    },
    {
      id: "cl-b2",
      prompt: "Which of these is a major public cloud provider?",
      options: ["Amazon Web Services", "Microsoft Word", "Adobe Photoshop", "WordPress"],
      correctIndex: 0,
      explanation: "AWS is one of the three dominant public cloud providers, alongside Azure and Google Cloud.",
    },
    {
      id: "cl-b3",
      prompt: "What is 'the cloud' in simple terms?",
      options: [
        "A single physical server in your office",
        "On-demand computing resources delivered over the internet from remote data centers",
        "A type of local hard drive",
        "A programming language",
      ],
      correctIndex: 1,
      explanation: "Cloud computing delivers compute, storage, and other services on demand from provider-managed data centers.",
    },
    {
      id: "cl-b4",
      prompt: "What does SaaS mean?",
      options: ["Software as a Service", "Server as a Storage", "Security as a Service", "System as a Service"],
      correctIndex: 0,
      explanation: "SaaS delivers fully managed software applications over the internet, like Gmail or Salesforce.",
    },
    {
      id: "cl-b5",
      prompt: "What is object storage commonly used for (e.g., AWS S3)?",
      options: [
        "Running virtual machines",
        "Storing large amounts of unstructured data like files, images, and backups",
        "Running SQL queries directly",
        "Managing DNS records",
      ],
      correctIndex: 1,
      explanation: "Object storage services like S3 are optimized for storing and retrieving large volumes of unstructured data at scale.",
    },
    {
      id: "cl-b6",
      prompt: "What does 'scalability' mean in cloud computing?",
      options: [
        "The ability to reduce costs to zero",
        "The ability to increase or decrease resources to match demand",
        "The physical size of a data center",
        "A fixed number of servers",
      ],
      correctIndex: 1,
      explanation: "Scalability refers to a system's ability to handle increased (or decreased) load by adjusting allocated resources.",
    },
    {
      id: "cl-b7",
      prompt: "What is a 'region' in cloud provider terminology?",
      options: [
        "A pricing tier",
        "A geographic area containing one or more data centers",
        "A type of virtual machine",
        "A security group",
      ],
      correctIndex: 1,
      explanation: "A region is a distinct geographic location, like 'us-east-1', that hosts a cluster of the provider's data centers.",
    },
    {
      id: "cl-b8",
      prompt: "What is a virtual machine (VM)?",
      options: [
        "A physical server",
        "A software-based emulation of a physical computer",
        "A type of network cable",
        "A cloud billing unit",
      ],
      correctIndex: 1,
      explanation: "A VM emulates a full computer system in software, allowing multiple isolated VMs to run on one physical host.",
    },
    {
      id: "cl-b9",
      prompt: "What does 'pay-as-you-go' pricing mean in cloud services?",
      options: [
        "You pay a large upfront fee only",
        "You pay only for the resources you actually consume",
        "Pricing is fixed regardless of usage",
        "The service is always free",
      ],
      correctIndex: 1,
      explanation: "Pay-as-you-go billing charges based on actual consumption, avoiding the upfront capital cost of owning hardware.",
    },
    {
      id: "cl-b10",
      prompt: "What is the purpose of a Content Delivery Network (CDN)?",
      options: [
        "To store user passwords",
        "To cache and serve content from locations closer to users, reducing latency",
        "To manage billing",
        "To run background cron jobs",
      ],
      correctIndex: 1,
      explanation: "A CDN distributes cached copies of content across edge locations worldwide, cutting the distance data travels to users.",
    },
  ],
  intermediate: [
    {
      id: "cl-i1",
      prompt: "What is the main advantage of auto-scaling groups?",
      options: [
        "They guarantee zero downtime deployments",
        "They automatically adjust the number of running instances based on demand or defined metrics",
        "They eliminate the need for load balancers",
        "They reduce storage costs only",
      ],
      correctIndex: 1,
      explanation:
        "Auto-scaling groups monitor metrics (like CPU usage) and add or remove instances automatically to match capacity to demand.",
    },
    {
      id: "cl-i2",
      prompt: "What problem does a load balancer solve?",
      options: [
        "It encrypts data at rest",
        "It distributes incoming traffic across multiple servers to avoid overloading any single one",
        "It compresses outgoing responses",
        "It manages DNS zone files",
      ],
      correctIndex: 1,
      explanation:
        "A load balancer spreads incoming requests across a pool of backend servers, improving availability and preventing any one server from being overwhelmed.",
    },
    {
      id: "cl-i3",
      prompt: "What is the difference between horizontal and vertical scaling?",
      options: [
        "Horizontal scaling adds more machines; vertical scaling adds more resources (CPU/RAM) to an existing machine",
        "Vertical scaling adds more machines; horizontal scaling adds more resources to one machine",
        "They mean the same thing",
        "Horizontal scaling only applies to databases",
      ],
      correctIndex: 0,
      explanation:
        "Horizontal scaling (scale-out) adds more instances to share load, while vertical scaling (scale-up) increases the capacity of a single instance.",
    },
    {
      id: "cl-i4",
      prompt: "What is an availability zone?",
      options: [
        "A billing category",
        "An isolated data center (or group of them) within a region, designed to be independent of failures in other zones",
        "A type of firewall rule",
        "A backup schedule",
      ],
      correctIndex: 1,
      explanation:
        "Availability zones are physically separate data centers within a region, connected by low-latency links, letting applications survive the failure of a single zone.",
    },
    {
      id: "cl-i5",
      prompt: "What is Infrastructure as Code (IaC)?",
      options: [
        "Writing application business logic",
        "Managing and provisioning infrastructure through machine-readable definition files instead of manual configuration",
        "A billing model",
        "A type of container runtime",
      ],
      correctIndex: 1,
      explanation:
        "IaC tools like Terraform or CloudFormation let teams define infrastructure declaratively in version-controlled files, making provisioning repeatable and auditable.",
    },
    {
      id: "cl-i6",
      prompt: "What is the main purpose of a VPC (Virtual Private Cloud)?",
      options: [
        "To provide a logically isolated network within a cloud provider where you control IP ranges, subnets, and routing",
        "To speed up compute instances",
        "To manage user billing accounts",
        "To provide free storage",
      ],
      correctIndex: 0,
      explanation:
        "A VPC gives you an isolated virtual network inside the provider's cloud, where you define your own IP addressing, subnets, and connectivity rules.",
    },
    {
      id: "cl-i7",
      prompt: "What is a key benefit of serverless computing (e.g., AWS Lambda)?",
      options: [
        "You must always provision and manage the underlying servers",
        "You pay based on server uptime regardless of usage",
        "Code runs in response to events without managing servers, and you're billed based on actual execution",
        "It requires manual scaling configuration",
      ],
      correctIndex: 2,
      explanation:
        "Serverless platforms run your code in response to triggers, automatically managing the underlying infrastructure and billing per invocation/execution time.",
    },
    {
      id: "cl-i8",
      prompt: "What does 'multi-tenancy' mean in a cloud context?",
      options: [
        "Each customer gets a dedicated physical server",
        "Multiple customers share the same underlying infrastructure while their data and resources remain logically isolated",
        "Only one customer can use a service at a time",
        "It refers to multiple cloud regions",
      ],
      correctIndex: 1,
      explanation:
        "Multi-tenant architecture lets a provider serve many customers on shared infrastructure while enforcing strict logical isolation between them.",
    },
    {
      id: "cl-i9",
      prompt: "What is the purpose of a Content Delivery Network's edge cache invalidation?",
      options: [
        "To permanently delete origin content",
        "To force cached copies at edge locations to refresh when origin content changes",
        "To block traffic from certain countries",
        "To rotate SSL certificates",
      ],
      correctIndex: 1,
      explanation:
        "Cache invalidation tells edge locations to discard a stale cached version so the next request fetches updated content from the origin.",
    },
    {
      id: "cl-i10",
      prompt: "What is the shared responsibility model in cloud security?",
      options: [
        "The cloud provider is responsible for everything, including customer data",
        "The customer is responsible for everything, including physical hardware",
        "Security responsibilities are divided: the provider secures the underlying infrastructure, and the customer secures what they build/configure on top",
        "There is no defined division of responsibility",
      ],
      correctIndex: 2,
      explanation:
        "Cloud providers secure the physical infrastructure and core services, while customers remain responsible for securing their data, access controls, and configurations built on top.",
    },
  ],
  advanced: [
    {
      id: "cl-a1",
      prompt: "What is the main trade-off of eventual consistency in distributed cloud databases?",
      options: [
        "It guarantees the fastest possible read after every write, with no downsides",
        "Reads may temporarily return stale data in exchange for higher availability and lower latency",
        "It only applies to relational databases",
        "It eliminates the need for replication",
      ],
      correctIndex: 1,
      explanation:
        "Eventually consistent systems accept that replicas may briefly diverge after a write, trading strict consistency for improved availability and performance — a core trade-off described by the CAP theorem.",
    },
    {
      id: "cl-a2",
      prompt: "What does the CAP theorem state about distributed systems?",
      options: [
        "A system can guarantee Consistency, Availability, and Partition tolerance simultaneously at all times",
        "During a network partition, a distributed system must choose between consistency and availability",
        "It applies only to cloud object storage",
        "It's a theorem about billing costs",
      ],
      correctIndex: 1,
      explanation:
        "CAP theorem states that when a network partition occurs, a distributed system can provide either strict consistency or availability, but not both simultaneously.",
    },
    {
      id: "cl-a3",
      prompt: "What is a 'cold start' in serverless computing?",
      options: [
        "When a function fails due to a bug",
        "The added latency incurred when a new execution environment must be initialized before running a function for the first time (or after inactivity)",
        "A scheduled restart of a database",
        "A billing discount applied to unused compute",
      ],
      correctIndex: 1,
      explanation:
        "A cold start occurs when the platform has to spin up a fresh container/runtime for a function, adding latency compared to a 'warm' instance that's already initialized.",
    },
    {
      id: "cl-a4",
      prompt: "In Kubernetes, what is the primary role of the control plane's scheduler?",
      options: [
        "It stores cluster configuration data",
        "It assigns newly created pods to nodes based on resource requirements and constraints",
        "It handles DNS resolution inside the cluster",
        "It manages persistent storage volumes exclusively",
      ],
      correctIndex: 1,
      explanation:
        "The kube-scheduler watches for unscheduled pods and selects a suitable node for each based on resource availability, affinity rules, taints/tolerations, and other constraints.",
    },
    {
      id: "cl-a5",
      prompt: "What is the difference between blue-green and canary deployment strategies?",
      options: [
        "They are the same strategy with different names",
        "Blue-green switches all traffic at once between two full environments; canary gradually shifts a small percentage of traffic to the new version first",
        "Canary requires downtime; blue-green never does",
        "Blue-green only applies to databases",
      ],
      correctIndex: 1,
      explanation:
        "Blue-green maintains two full production environments and cuts traffic over instantly, while canary releases gradually route a subset of traffic to the new version to validate it before a full rollout.",
    },
    {
      id: "cl-a6",
      prompt: "What is a key risk that a service mesh (like Istio) helps mitigate in microservice architectures?",
      options: [
        "It has no security-related benefit",
        "Lack of visibility, encryption, and consistent policy enforcement across service-to-service traffic",
        "It replaces the need for a container runtime",
        "It eliminates the need for load balancing entirely",
      ],
      correctIndex: 1,
      explanation:
        "A service mesh adds a dedicated infrastructure layer for service-to-service communication, typically handling mTLS encryption, retries, observability, and traffic policy consistently across services.",
    },
    {
      id: "cl-a7",
      prompt: "What does idempotency mean in the context of designing cloud APIs?",
      options: [
        "An operation always fails on retry",
        "Making the same request multiple times produces the same result as making it once, which is critical for safe retries",
        "It refers to encrypting API payloads",
        "It means an API has no side effects at all",
      ],
      correctIndex: 1,
      explanation:
        "Idempotent operations can be safely retried after a failure or timeout without unintended side effects, which is essential in distributed systems where network failures make retries common.",
    },
    {
      id: "cl-a8",
      prompt: "What is the primary purpose of a Web Application Firewall (WAF) at the edge of a cloud architecture?",
      options: [
        "To speed up database queries",
        "To filter and monitor HTTP traffic for common attack patterns like SQL injection and cross-site scripting",
        "To manage DNS failover only",
        "To compress static assets",
      ],
      correctIndex: 1,
      explanation:
        "A WAF inspects incoming HTTP(S) requests against rule sets designed to detect and block common web application attacks before they reach the origin.",
    },
    {
      id: "cl-a9",
      prompt: "What is a 'noisy neighbor' problem in multi-tenant cloud environments?",
      options: [
        "A billing dispute between two customers",
        "One tenant's excessive resource usage degrading performance for other tenants sharing the same physical infrastructure",
        "A DNS misconfiguration",
        "An issue unique to single-tenant deployments",
      ],
      correctIndex: 1,
      explanation:
        "Because multi-tenant infrastructure shares underlying physical resources, one tenant consuming disproportionate CPU, disk I/O, or network bandwidth can degrade performance for co-located tenants.",
    },
    {
      id: "cl-a10",
      prompt: "Why might a distributed system use consistent hashing for data partitioning?",
      options: [
        "It requires re-mapping all keys whenever a node is added or removed",
        "It minimizes the number of keys that need to be remapped when nodes are added or removed, compared to simple modulo hashing",
        "It guarantees strong consistency across replicas",
        "It's only relevant to caching, never storage",
      ],
      correctIndex: 1,
      explanation:
        "Consistent hashing arranges nodes and keys on a hash ring so that adding or removing a node only reshuffles a small fraction of keys, unlike naive modulo-based hashing which reshuffles nearly everything.",
    },
  ],
};
