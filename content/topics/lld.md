---
id: "lld"
title: "LLD"
category: "Design"
why_learn: "Low Level Design (LLD) is the art of writing clean, maintainable, and extensible code. It bridges the gap between raw syntax and system-wide architecture. Master SOLID principles, design patterns, and class relationships (inheritance vs composition) so you can build backend software that is easy to extend, test, and adapt to changing requirements."
prerequisites: ["java"]
pdfUrl: "/pdfs/lld.pdf"
depth:
  beginner: "Understanding class structures, access modifiers, interface inheritance, and basic UML notation."
  intermediate: "Applying the 5 SOLID design principles, composition over inheritance, and Creational design patterns (Factory, Singleton, Builder)."
  advanced: "Structural and Behavioral patterns (Adapter, Decorator, Observer, Strategy, State), and writing mock-based unit tests."
  expert: "Refactoring legacy codebases, designing modular plugin architectures, and writing custom framework annotations."
common_mistakes:
  - "Violating Single Responsibility (SRP) by writing massive 'God Classes' that handle network, database, and logic concurrently."
  - "Over-engineering code by applying complex design patterns early, causing bloated codebases."
  - "Coupling code directly to concrete implementations instead of abstract interfaces."
real_world_usage:
  - "Spring Framework: Extensively uses Bean Factory (Creational), Template Method (Behavioral), and Proxy (Structural) design patterns."
  - "Java standard library: Uses Decorator pattern in I/O classes (`BufferedReader(new FileReader(...))`)."
  - "Desktop UIs: Using the Observer pattern for event listeners and action handlers."
mini_projects:
  - "Parking Lot Design: Write complete, object-oriented Java code for a Parking Lot system supporting multi-floor parking, vehicle types, ticketing, and payment strategies."
  - "Custom Rules Strategy Engine: Implement a tax calculation module that dynamically switches calculator strategies based on country input using Strategy and Factory patterns."
resources:
  - type: "book"
    title: "Design Patterns: Elements of Reusable Object-Oriented Software (GoF)"
    url: "https://www.oreilly.com/library/view/design-patterns-elements/0201633612/"
  - type: "video"
    title: "Low Level Design Bootcamp - codingsick"
    url: "https://www.google.com/search?q=low+level+design+tutorials"
---

## What is Low Level Design (LLD)?
Low Level Design deals with class design, object relationships, database schema details, and interface specifications. It ensures that the code written to implement system requirements is clean, clean of code smells, and modular.

---

## SOLID Principles
The five SOLID principles are the bedrock of object-oriented design:
1. **Single Responsibility Principle (SRP)**: A class should have only one reason to change.
2. **Open-Closed Principle (OCP)**: Software entities should be open for extension but closed for modification.
3. **Liskov Substitution Principle (LSP)**: Objects of a superclass should be replaceable with objects of its subclasses without breaking the application.
4. **Interface Segregation Principle (ISP)**: Clients should not be forced to depend on interfaces they do not use (prefer small, specific interfaces).
5. **Dependency Inversion Principle (DIP)**: Depend on abstractions (interfaces), not concrete implementations.

---

## Essential Gang of Four (GoF) Design Patterns
Design patterns are reusable solutions to common software design problems. They are grouped into three categories:

### 1. Creational Patterns (Object Creation)
- **Singleton**: Guarantees a class has only one instance and provides a global access point.
- **Factory Method**: Defines an interface for creating objects, but lets subclasses decide which class to instantiate.
- **Builder**: Separates complex object construction from its representation (frequently used in Java: `User.builder().name("John").build()`).

### 2. Structural Patterns (Class/Object Assembly)
- **Adapter**: Permits incompatible interfaces to work together by wrapping one class.
- **Decorator**: Dynamically adds behavior to an object without altering its structure.
- **Proxy**: Provides a placeholder object to control access to the original object.

### 3. Behavioral Patterns (Object Collaboration)
- **Observer**: Defines a one-to-many dependency so that when one object changes state, all dependents are notified.
- **Strategy**: Defines a family of algorithms, encapsulates each one, and makes them interchangeable at runtime.
