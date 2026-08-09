import { QuestionBank } from "@/lib/types";

export const networking: QuestionBank = {
  beginner: [
    {
      id: "net-b1",
      prompt: "What does IP stand for?",
      options: ["Internet Protocol", "Internal Process", "Internet Packet", "Information Path"],
      correctIndex: 0,
      explanation: "IP (Internet Protocol) handles addressing and routing packets between devices on a network.",
    },
    {
      id: "net-b2",
      prompt: "Which device forwards data between different networks?",
      options: ["Switch", "Router", "Hub", "Repeater"],
      correctIndex: 1,
      explanation: "A router connects distinct networks and forwards packets between them based on IP addresses.",
    },
    {
      id: "net-b3",
      prompt: "What does DNS stand for?",
      options: ["Domain Name System", "Data Network Service", "Digital Naming Standard", "Direct Network Setup"],
      correctIndex: 0,
      explanation: "DNS translates human-readable domain names into IP addresses.",
    },
    {
      id: "net-b4",
      prompt: "Which port does HTTP use by default?",
      options: ["21", "22", "80", "443"],
      correctIndex: 2,
      explanation: "Port 80 is the standard default port for unencrypted HTTP traffic.",
    },
    {
      id: "net-b5",
      prompt: "What does LAN stand for?",
      options: ["Local Area Network", "Large Access Node", "Linked Area Node", "Long Area Network"],
      correctIndex: 0,
      explanation: "A LAN is a network confined to a small geographic area, like a home or office.",
    },
    {
      id: "net-b6",
      prompt: "Which protocol is used to securely browse websites?",
      options: ["FTP", "HTTP", "HTTPS", "SMTP"],
      correctIndex: 2,
      explanation: "HTTPS layers TLS encryption over HTTP to secure data in transit.",
    },
    {
      id: "net-b7",
      prompt: "What is the purpose of an IP address?",
      options: [
        "To uniquely identify a device on a network",
        "To encrypt traffic",
        "To speed up a connection",
        "To store website content",
      ],
      correctIndex: 0,
      explanation: "An IP address uniquely identifies a device so data can be routed to and from it.",
    },
    {
      id: "net-b8",
      prompt: "What does Wi-Fi primarily provide?",
      options: ["Wired internet access", "Wireless local network connectivity", "Satellite communication", "A type of firewall"],
      correctIndex: 1,
      explanation: "Wi-Fi is a wireless networking technology that lets devices connect to a local network without cables.",
    },
    {
      id: "net-b9",
      prompt: "What does the acronym VPN stand for?",
      options: ["Virtual Private Network", "Verified Public Node", "Virtual Public Network", "Variable Path Node"],
      correctIndex: 0,
      explanation: "A VPN creates an encrypted tunnel over a public network, giving remote traffic the privacy of a private one.",
    },
    {
      id: "net-b10",
      prompt: "Which of these is a private IP address range?",
      options: ["8.8.8.8", "192.168.1.1", "1.1.1.1", "172.217.0.0"],
      correctIndex: 1,
      explanation: "192.168.0.0/16 is reserved for private networks and isn't routable on the public internet.",
    },
  ],
  intermediate: [
    {
      id: "net-i1",
      prompt: "What is the main difference between TCP and UDP?",
      options: [
        "TCP is connectionless; UDP is connection-oriented",
        "TCP guarantees delivery and order; UDP does not",
        "UDP is slower but more reliable",
        "There is no functional difference",
      ],
      correctIndex: 1,
      explanation:
        "TCP establishes a connection and guarantees ordered, reliable delivery via acknowledgments and retransmission, while UDP sends packets without those guarantees, favoring speed.",
    },
    {
      id: "net-i2",
      prompt: "What does subnetting a network primarily achieve?",
      options: [
        "It increases internet speed",
        "It divides a network into smaller segments for better management and security",
        "It encrypts network traffic",
        "It assigns MAC addresses",
      ],
      correctIndex: 1,
      explanation:
        "Subnetting splits a larger network into smaller logical segments, reducing broadcast traffic and improving organization and access control.",
    },
    {
      id: "net-i3",
      prompt: "Which layer of the OSI model does a switch primarily operate at?",
      options: ["Layer 1 (Physical)", "Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 7 (Application)"],
      correctIndex: 1,
      explanation:
        "Standard switches forward frames based on MAC addresses, which is Layer 2 (Data Link) functionality. Layer 3 switches add routing on top.",
    },
    {
      id: "net-i4",
      prompt: "What is the purpose of DHCP?",
      options: [
        "To resolve domain names to IP addresses",
        "To automatically assign IP addresses to devices on a network",
        "To encrypt traffic between hosts",
        "To block malicious traffic",
      ],
      correctIndex: 1,
      explanation:
        "DHCP (Dynamic Host Configuration Protocol) automatically hands out IP addresses and other network configuration to devices as they join.",
    },
    {
      id: "net-i5",
      prompt: "What does a subnet mask of 255.255.255.0 indicate?",
      options: [
        "A /24 network with 256 usable hosts",
        "A /24 network with 254 usable host addresses",
        "A /16 network",
        "A single-host network",
      ],
      correctIndex: 1,
      explanation:
        "255.255.255.0 is a /24 mask, giving 256 total addresses per subnet, minus the network and broadcast addresses, leaving 254 usable hosts.",
    },
    {
      id: "net-i6",
      prompt: "What is NAT (Network Address Translation) used for?",
      options: [
        "Translating domain names to IPs",
        "Allowing multiple devices on a private network to share a single public IP address",
        "Encrypting DNS queries",
        "Balancing load across servers",
      ],
      correctIndex: 1,
      explanation:
        "NAT rewrites private IP addresses to a shared public one (and back) as traffic crosses the network boundary, conserving public IPv4 addresses.",
    },
    {
      id: "net-i7",
      prompt: "What does the traceroute (or tracert) command show?",
      options: [
        "The MAC address of a device",
        "The path and latency of hops a packet takes to reach a destination",
        "The available bandwidth of a link",
        "The DNS cache of a machine",
      ],
      correctIndex: 1,
      explanation:
        "traceroute sends probes with increasing TTL values to reveal every router hop between source and destination, along with round-trip time.",
    },
    {
      id: "net-i8",
      prompt: "What is the function of a firewall?",
      options: [
        "To speed up network traffic",
        "To filter incoming and outgoing traffic based on defined security rules",
        "To assign IP addresses",
        "To cache DNS lookups",
      ],
      correctIndex: 1,
      explanation:
        "A firewall inspects traffic against a rule set and allows or blocks it, forming a core part of network perimeter security.",
    },
    {
      id: "net-i9",
      prompt: "What is the difference between a public and private IP address?",
      options: [
        "Public IPs are routable on the internet; private IPs are only valid within a local network",
        "Private IPs are faster",
        "Public IPs never change",
        "There is no difference",
      ],
      correctIndex: 0,
      explanation:
        "Public IP addresses are globally unique and routable across the internet, while private IPs (like 192.168.x.x) are only meaningful inside a local network.",
    },
    {
      id: "net-i10",
      prompt: "What does a /29 CIDR block provide?",
      options: ["256 addresses", "8 addresses total, 6 usable for hosts", "16 addresses", "2 addresses"],
      correctIndex: 1,
      explanation:
        "A /29 leaves 3 host bits, giving 2^3 = 8 total addresses; subtracting the network and broadcast addresses leaves 6 usable hosts.",
    },
  ],
  advanced: [
    {
      id: "net-a1",
      prompt: "What problem does BGP route flapping cause?",
      options: [
        "It has no real impact on networks",
        "Repeated route advertisement/withdrawal that can cause instability and excessive CPU load on routers",
        "It only affects DNS resolution",
        "It permanently blacklists an IP range",
      ],
      correctIndex: 1,
      explanation:
        "Route flapping happens when a route repeatedly becomes available and unavailable, forcing routers to constantly recompute paths — dampening mechanisms exist to suppress unstable routes.",
    },
    {
      id: "net-a2",
      prompt: "What is the purpose of the TCP three-way handshake?",
      options: [
        "To encrypt the connection",
        "To synchronize sequence numbers and establish a reliable connection before data transfer",
        "To compress data before sending",
        "To resolve the destination's MAC address",
      ],
      correctIndex: 1,
      explanation:
        "The SYN, SYN-ACK, ACK exchange lets both sides agree on initial sequence numbers and confirm they're ready to communicate reliably.",
    },
    {
      id: "net-a3",
      prompt: "What does MTU (Maximum Transmission Unit) define, and what happens when a packet exceeds it?",
      options: [
        "The maximum number of connections; excess connections are dropped",
        "The largest packet size a link can carry; oversized packets are fragmented or dropped depending on the Don't Fragment flag",
        "The maximum bandwidth of a link; nothing happens if exceeded",
        "The number of hops allowed; extra hops are ignored",
      ],
      correctIndex: 1,
      explanation:
        "MTU caps the largest frame a given link can transmit. If a packet exceeds it and the Don't Fragment bit is set, it's dropped and an ICMP error is typically returned; otherwise it gets fragmented.",
    },
    {
      id: "net-a4",
      prompt: "In IPv6, what replaces the need for NAT in most designs?",
      options: [
        "IPv6 still requires NAT in the same way as IPv4",
        "The vastly larger address space allows (mostly) direct global addressing of every device",
        "IPv6 has no addressing scheme",
        "Broadcast replaces NAT",
      ],
      correctIndex: 1,
      explanation:
        "IPv6's 128-bit address space is large enough that most devices can have globally unique addresses, reducing (though not fully eliminating) the historical need for NAT.",
    },
    {
      id: "net-a5",
      prompt: "What is the key difference between anycast and unicast routing?",
      options: [
        "Anycast delivers to a single specific host; unicast to the nearest of many hosts sharing an address",
        "Unicast delivers to a single specific host; anycast routes to the topologically nearest of multiple hosts sharing the same address",
        "They are identical concepts",
        "Anycast is only used for email",
      ],
      correctIndex: 1,
      explanation:
        "In anycast, multiple servers advertise the same IP address, and routing delivers each request to the nearest instance — commonly used by DNS root servers and CDNs.",
    },
    {
      id: "net-a6",
      prompt: "What does Path MTU Discovery (PMTUD) attempt to solve?",
      options: [
        "Finding the shortest AS path in BGP",
        "Determining the smallest MTU along a path so packets aren't unnecessarily fragmented",
        "Discovering open ports on a host",
        "Load balancing DNS queries",
      ],
      correctIndex: 1,
      explanation:
        "PMTUD sends packets with the Don't Fragment flag and uses resulting ICMP 'fragmentation needed' messages to learn the smallest MTU along the path, avoiding fragmentation.",
    },
    {
      id: "net-a7",
      prompt: "What is a key security weakness of ARP that ARP spoofing exploits?",
      options: [
        "ARP requires authentication that's easy to bypass",
        "ARP has no authentication, so a host can broadcast fake IP-to-MAC mappings that others will trust",
        "ARP encrypts traffic weakly",
        "ARP only works over IPv6",
      ],
      correctIndex: 1,
      explanation:
        "ARP was designed without authentication, so an attacker can broadcast forged replies associating their MAC address with another host's IP, enabling man-in-the-middle attacks.",
    },
    {
      id: "net-a8",
      prompt: "What is the primary purpose of QoS (Quality of Service) on a network?",
      options: [
        "To encrypt sensitive traffic",
        "To prioritize certain types of traffic (like voice or video) over others during congestion",
        "To assign static IP addresses",
        "To detect intrusions",
      ],
      correctIndex: 1,
      explanation:
        "QoS mechanisms classify and prioritize traffic so latency-sensitive applications get preferential treatment when bandwidth is constrained.",
    },
    {
      id: "net-a9",
      prompt: "What distinguishes a stateful firewall from a stateless one?",
      options: [
        "A stateful firewall tracks the state of active connections and allows return traffic automatically; a stateless one evaluates each packet independently",
        "A stateless firewall is always faster and more secure",
        "There is no real difference in modern firewalls",
        "Stateful firewalls only work on Layer 2",
      ],
      correctIndex: 0,
      explanation:
        "Stateful firewalls maintain a connection table so they can recognize return traffic for an established session, while stateless firewalls apply rules to each packet in isolation.",
    },
    {
      id: "net-a10",
      prompt: "Why is split-horizon used in distance-vector routing protocols?",
      options: [
        "To increase the maximum number of hops",
        "To prevent routing loops by not advertising a route back out the interface it was learned from",
        "To encrypt routing updates",
        "To speed up DNS resolution",
      ],
      correctIndex: 1,
      explanation:
        "Split-horizon avoids sending route information back toward the neighbor it was learned from, which helps prevent routing loops in protocols like RIP.",
    },
  ],
};
