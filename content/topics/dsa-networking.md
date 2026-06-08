---
id: "dsa-networking"
title: "DSA & Networking"
category: "Computer Science"
why_learn: "Data Structures, Algorithms (DSA) and Networking are the dual pillars of backend engineering. DSA teaches you how to store and manipulate data efficiently in memory (saving time and cost). Networking teaches you how data moves across host machines over routers, sockets, and protocols, enabling you to build fast, distributed systems."
prerequisites: ["java"]
pdfUrl: "/pdfs/dsa-networking.pdf"
depth:
  beginner: "Basic arrays, linked lists, complexity analysis (Big O), and TCP vs UDP protocols."
  intermediate: "HashMaps, binary search, tree traversals, DNS resolution, IP routing, and subnet masks."
  advanced: "Graph algorithms, dynamic programming, socket programming, SSL/TLS handshake, and HTTP/2 multiplexing."
  expert: "Distributed consensus (Raft, Paxos), high-throughput TCP window tuning, and designing geo-replicated network routing."
common_mistakes:
  - "Using O(N^2) algorithms on production datasets, causing massive CPU spikes and system freezes."
  - "Assuming network calls are instantaneous and reliable, leading to missing timeout configurations."
  - "Re-instantiating HTTP client sockets for every request instead of reusing connection pools, causing socket exhaustion."
real_world_usage:
  - "Google Maps: Runs Dijkstra's and A* graph search algorithms over worldwide network graphs."
  - "E-commerce Search: Uses HashMaps and Trie structures for autocomplete and instant product search indexing."
  - "Security: SSL/TLS protocols encrypt banking transactions and login credentials dynamically."
mini_projects:
  - "Socket Chat App: Build a CLI-based chat application in Java where multiple clients connect to a server socket and exchange messages in real time using threads."
  - "LRU Cache Implementation: Implement a thread-safe Least Recently Used (LRU) Cache from scratch using a Doubly Linked List and a HashMap."
resources:
  - type: "book"
    title: "Introduction to Algorithms (CLRS)"
    url: "https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
  - type: "video"
    title: "Computer Networks Course - freeCodeCamp"
    url: "https://www.youtube.com/watch?v=IPvYjXofLQ8"
---

## Why DSA Matters in Backend Development
Backend code handles data. Writing inefficient code consumes cloud compute resources, raising server costs and slowing down users.
- **Data Structures**: Decide how data is structured in memory (e.g., Arrays for indexing, Linked Lists for insertions, Trees for hierarchies, Maps for key-value lookups).
- **Algorithms**: Step-by-step processes to solve problems. We analyze performance using **Big O Notation** (time and space complexity).

---

## Computer Networking Essentials
Backend systems are rarely isolated. They communicate over network layers.

### The OSI Model vs TCP/IP Model
To understand communication, developers use the OSI layers:
1. **Application Layer**: HTTP, FTP, SMTP (data format)
2. **Presentation/Session Layer**: Encryption, serialization (JSON)
3. **Transport Layer**: TCP (reliable connection, flow control) vs UDP (fast fire-and-forget streaming)
4. **Network Layer**: IP routing, routing packets between hosts
5. **Data Link/Physical Layers**: Network hardware, ethernet cables, Wi-Fi radio frequencies

### The SSL/TLS Handshake
HTTPS is HTTP over SSL/TLS. Before data is sent:
- Client and server exchange hello messages and cryptography options.
- The server sends its public certificate.
- Client verifies certificate legitimacy using Certificate Authorities.
- A symmetric session key is generated, ensuring encrypted communication.
