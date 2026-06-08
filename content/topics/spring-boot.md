---
id: "spring-boot"
title: "Spring Boot"
category: "Framework"
why_learn: "Spring Boot is the standard framework for building production-grade enterprise Java backends. It removes the massive XML configuration overhead of traditional Spring through convention-over-configuration, enabling developers to bootstrap, run, and scale microservices rapidly with embedded web servers."
prerequisites: ["java", "spring"]
pdfUrl: "/pdfs/spring-boot.pdf"
depth:
  beginner: "Understanding starter dependencies, @SpringBootApplication, embedded server (Tomcat), basic controller writing with @RestController."
  intermediate: "Profiles, configuration properties, Database integration (Spring Data JPA), Dependency Injection injection types, validation, and Exception handlers."
  advanced: "Custom auto-configuration, writing custom starters, Spring Boot Actuator, security configuration (OAuth2/JWT), and integration testing with @SpringBootTest."
  expert: "Spring Boot Native compilation with GraalVM, reactive programming with WebFlux, internal bean lifecycle customization, and memory footprint tuning."
common_mistakes:
  - "Placing application classes outside the root package, causing component scan to miss beans."
  - "Relying on field injection (@Autowired on fields) instead of constructor injection, making testing difficult."
  - "Including too many unnecessary starter dependencies, bloating the executable JAR size."
real_world_usage:
  - "Amazon: Uses Spring Boot to orchestrate modular backend microservices."
  - "Fintech Companies: Building high-security payment gateways with Spring Boot and Spring Security."
  - "Stripe: Utilizes Spring Boot in parts of its financial infrastructure for robust transaction handling."
mini_projects:
  - "Product Catalog API: A RESTful service with full CRUD operations, integrated H2 database, validation, and global error handling."
  - "Task Scheduler System: An API that schedules background tasks and sends simulated email alerts upon completion."
resources:
  - type: "documentation"
    title: "Official Spring Boot Reference Docs"
    url: "https://docs.spring.io/spring-boot/docs/current/reference/htmlsingle/"
  - type: "book"
    title: "Spring Boot in Action by Craig Walls"
    url: "https://www.manning.com/books/spring-boot-in-action"
  - type: "video"
    title: "Spring Boot Tutorial for Beginners - Amigoscode"
    url: "https://www.youtube.com/watch?v=9SGDpanrc8U"
---

## What is Spring Boot?
Spring Boot makes it easy to create stand-alone, production-grade Spring-based Applications that you can "just run". It takes an opinionated view of the Spring platform and third-party libraries so you can get started with minimum fuss. Most Spring Boot applications need very little Spring configuration.

## Key Features

### 1. Opinionated Starter Dependencies
Instead of manually copying database drivers, web frameworks, and validation jars into your project config, Spring Boot offers "starters". For example, adding `spring-boot-starter-web` automatically pulls in:
- Spring MVC
- Jackson (for JSON serialization)
- Tomcat (embedded web server)
- Logging utilities (Logback)

### 2. Auto-Configuration
Spring Boot looks at your classpath. If it sees `HSQLDB` and `spring-jdbc`, it automatically configures an in-memory database connection for you. If it sees `tomcat-embed`, it starts Tomcat. You can override any of these defaults easily in `application.properties` or `application.yml`.

### 3. Actuator
Actuator is a sub-project that adds production-ready features to your app. By exposing REST endpoints (like `/actuator/health`, `/actuator/metrics`), it allows DevOps systems to monitor database connections, heap usage, and server status dynamically.
