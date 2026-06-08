---
id: "cloud-deployment"
title: "Cloud & Deployment"
category: "DevOps"
why_learn: "Writing code that runs on your local machine is only half the battle. To deliver value to users, your application must run on cloud servers. Cloud & Deployment teaches you how to containerize applications using Docker, configure environment variables for security, automate testing using CI/CD pipelines, and deploy code to servers."
prerequisites: ["development-tools"]
pdfUrl: "/pdfs/cloud-deployment.pdf"
depth:
  beginner: "Configuring environment variables, deploying to PaaS platforms (like Render, Railway), and reading application logs."
  intermediate: "Writing a Dockerfile, packaging applications as images, running Docker containers, and configuring GitHub Actions."
  advanced: "Running multi-container setups with Docker Compose, deploying to VPS instances (AWS EC2), configuring Nginx reverse proxy, and SSL setup."
  expert: "Setting up Kubernetes orchestration, multi-region auto-scaling, blue-green deployments, and VPC network security groups."
common_mistakes:
  - "Hardcoding passwords, API keys, or database credentials in the code instead of reading them from environment variables."
  - "Creating heavy Docker images (e.g. including compiler JDK in runtime image) instead of using multi-stage builds."
  - "Deploying applications without proper health check endpoints, preventing orchestrators from managing system restarts."
real_world_usage:
  - "Uber: Dynamically scaling thousands of Docker containers to handle peak traffic demands."
  - "GitHub: Automatically building, testing, and packaging code changes using CI/CD pipelines on pull request approvals."
  - "AWS: Hosting virtual computing EC2 clusters running containerized Java microservices."
mini_projects:
  - "Spring Boot Containerization: Write a multi-stage Dockerfile for a Spring Boot REST API, build the image, and run it locally mapping ports."
  - "GitHub Actions CI Pipeline: Create a `.github/workflows/ci.yml` pipeline that automatically builds your code and runs unit tests on every git push."
resources:
  - type: "documentation"
    title: "Docker Getting Started Guide"
    url: "https://docs.docker.com/get-started/"
  - type: "video"
    title: "Docker & CI/CD Course - Amigoscode"
    url: "https://www.youtube.com/watch?v=fqMOX6JJhGo"
---

## What is Cloud & Deployment?
Deployment is the process of making your application accessible to users by hosting it on cloud infrastructure. Modern deployment relies heavily on **Containerization** (to ensure consistency across machines) and **Automation** (to verify and build code without manual effort).

---

## 1. Containerization with Docker
Historically, developers faced the problem of "it works on my machine but not in production" due to differences in OS, database versions, and Java runtimes. Docker solves this:
- **Containers**: Isolated, lightweight execution environments sharing the host OS kernel.
- **Dockerfile**: A script containing commands to build a Docker Image.
- **Docker Image**: A read-only template containing your code, runtime, libraries, environment variables, and configuration.
- **Docker Registry**: A storage hub (like Docker Hub or AWS ECR) for sharing images.

---

## 2. CI/CD (Continuous Integration / Continuous Deployment)
CI/CD automates the transition from git code changes to running production services:
- **Continuous Integration (CI)**: Automatically builds, packages, and runs unit tests on new commits. This flags bugs before code gets merged.
- **Continuous Deployment (CD)**: Automatically deploys the tested build artifacts to staging or production servers, ensuring rapid release cycles.

---

## 3. Environment Variable Security
Never commit credentials to git. Applications should be configured to read values like database URLs, database usernames, and private API keys from the **Host Environment** at runtime (using `System.getenv()` in Java or `@Value("${DB_URL}")` in Spring Boot).
