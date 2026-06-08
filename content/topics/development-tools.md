---
id: "development-tools"
title: "Development & Tools"
category: "Tools"
why_learn: "Development tools are the accelerators of daily coding tasks. Git ensures code versioning, branches, and team collaboration. Linux CLI tools allow you to debug servers, check ports, and monitor process memory. Build automation tools like Maven or Gradle package your Java dependencies, compile source files, and run tests automatically."
prerequisites: ["none"]
pdfUrl: "/pdfs/development-tools.pdf"
depth:
  beginner: "Git commits, pushes, basic Linux file navigation (cd, ls, pwd, cat), and compiling Java with javac."
  intermediate: "Git branch merging, rebase, resolving conflicts, piping commands (grep, awk, xargs), and writing Maven pom.xml configuration."
  advanced: "Git cherry-pick, reflog, writing complex bash scripts, writing custom Gradle tasks, and debugging remote Java threads via CLI."
  expert: "Optimizing monorepo builds, writing custom compiler plugins, setting up highly secure remote server access, and profiling disk I/O bottlenecks."
common_mistakes:
  - "Committing sensitive configurations (like passwords, API keys) or compiler build artifacts (`/target`, `.class`) to Git repositories."
  - "Running command operations as root (`sudo`) in production environments without scoping permissions."
  - "Manually copying dependency `.jar` files into the classpath instead of utilizing Maven/Gradle configuration."
real_world_usage:
  - "DevOps CI/CD Pipelines: Automatically pulling git branches, running gradle test tasks, and packing artifacts."
  - "Production Debugging: Using `top`, `grep`, and `tail -f` to scan microservice logs in real-time during live outages."
  - "GitHub/GitLab: Powering collaborative code reviews and PR checks."
mini_projects:
  - "Log Parsing Bash Tool: Write a shell script that downloads an application log file, extracts all requests resulting in 500 Server Errors, and prints a count grouped by URL."
  - "Java Maven Boilerplate: Set up a multi-module Maven project where one module contains Core Entities and the other has a Web Service referencing it."
resources:
  - type: "documentation"
    title: "Git Pro Book"
    url: "https://git-scm.com/book/en/v2"
  - type: "video"
    title: "The Missing Semester of Your CS Education - MIT"
    url: "https://missing.csail.mit.edu/"
---

## Core Development Tools
A professional backend developer spends significant time on the command line, configuring builds, and managing versions.

### 1. Git (Version Control)
Git tracks changes in source files. Key operations include:
- **Committing**: Saving local snapshots of work.
- **Branching**: Working on parallel features without affecting the production line.
- **Rebasing / Merging**: Integrating changes from other branches.
- **Reflog**: Recovering deleted commits or branches.

### 2. Linux & Command Line Basics
Most backend servers run on Linux. Master these utilities:
- `ls`, `cd`, `pwd`, `mkdir`: Directory navigation and management.
- `cat`, `less`, `tail -f`: Viewing and tracking file content.
- `grep`, `find`: Searching text or files.
- `ps`, `top`, `kill`: Monitoring and managing server processes.
- `curl`, `netstat`, `telnet`: Network routing and connectivity tests.

### 3. Build Automation (Maven / Gradle)
Java relies on dependency management tools:
- **Maven**: Structured around `pom.xml`. Relies on a strict XML hierarchy and lifecycle (clean, compile, test, package, install).
- **Gradle**: Structured around Groovy or Kotlin DSL (`build.gradle`). Provides dynamic build scripting, incremental builds, and faster build speeds due to build daemon caching.
