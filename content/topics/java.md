---
id: "java"
title: "Java Programming"
category: "Language"
why_learn: "Java is one of the most widely used enterprise programming languages in the world. It provides robust OOP paradigms, high performance via the JVM, strong typing, and excellent multithreading capabilities. Learning Java gives you a deep understanding of memory management, garbage collection, and compilation, which makes learning other backend technologies much easier."
prerequisites: ["none"]
pdfUrl: "/pdfs/java.pdf"
depth:
  beginner: "Variables, basic control flow, functions, OOP basics (Classes, Objects, Inheritance, Polymorphism)."
  intermediate: "Collections framework (List, Set, Map), Exception handling, Generics, Lambdas, and Streams API."
  advanced: "Concurrency utilities (java.util.concurrent), JVM Internals (ClassLoaders, Garbage Collection algorithms, JIT Compiler), Memory Model (Stack vs. Heap)."
  expert: "Low-latency garbage collection tuning, byte-code manipulation, framework writing, performance profiling and heap dump analysis."
common_mistakes:
  - "Neglecting memory management and keeping unused references inside static collections, causing leaks."
  - "Using floating-point numbers (float/double) for monetary operations instead of BigDecimal, leading to precision errors."
  - "Not understanding that Java passes objects by value of their references, leading to unintended mutations."
real_world_usage:
  - "Netflix: Powering high-throughput REST APIs and microservice gateways."
  - "Major Global Banks: Processing billions of transactions in secure, multi-threaded core ledger engines."
  - "Android OS: Java is the founding language for the Android ecosystem apps."
mini_projects:
  - "Student Management CLI System: Implements CRUD logic and serializes data to a local file."
  - "Multi-threaded Web Crawler: Crawls web pages concurrently using Java ExecutorService and Thread Pools."
resources:
  - type: "documentation"
    title: "Official Oracle JDK Documentation"
    url: "https://docs.oracle.com/en/java/"
  - type: "book"
    title: "Effective Java by Joshua Bloch"
    url: "https://www.oreilly.com/library/view/effective-java/9780134686097/"
  - type: "video"
    title: "Java Programming Course for Beginners - freeCodeCamp"
    url: "https://www.youtube.com/watch?v=A74TOX803D0"
---

## What is Java?
Java is a class-based, object-oriented, high-level programming language designed to have as few implementation dependencies as possible. The central philosophy of Java is **"Write Once, Run Anywhere" (WORA)**, meaning compiled Java code can run on all platforms that support Java without the need for recompilation.

## The Java Virtual Machine (JVM)
At the heart of Java is the JVM. When you write Java code (`.java`), it is compiled by `javac` into intermediate **bytecode** (`.class` files), rather than machine-specific native code. The JVM interprets or compiles this bytecode into machine code at runtime using the **Just-In-Time (JIT) Compiler**.

This abstraction allows Java to be cross-platform, but it also introduces the need for the JVM to manage memory for you via **Garbage Collection (GC)**.

### OOP Principles in Java
Java strictly enforces object-oriented programming. To master Java, you must understand:
1. **Encapsulation**: Hiding internal states and exposing them only through methods (getters/setters).
2. **Inheritance**: Creating hierarchical relationships between classes to reuse code.
3. **Polymorphism**: The ability for objects of different classes to respond to the same method call (Overloading vs. Overriding).
4. **Abstraction**: Hiding implementation details using Abstract Classes and Interfaces.
