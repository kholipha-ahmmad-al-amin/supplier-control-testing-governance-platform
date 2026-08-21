# Supplier Control Testing Governance Platform

## The Problem

Supplier control evidence is often tested through disconnected spreadsheets, unstructured reviewer notes, and inconsistent approval paths. That makes it difficult to demonstrate who approved a test, which method was used, what evidence supported a result, and whether a control performed effectively.

## The Solution

This service provides a compact governance workflow for registering supplier controls, scheduling a defined test method, approving the test, and recording a conclusive result with evidence. The domain layer enforces lifecycle rules and records immutable-style audit events for each material transition.

## Live Demo and Tech Stack

The service exposes a health endpoint at `http://localhost:31100/health` after local startup. It is designed for LAN use and binds to `0.0.0.0`.

| Layer | Technology | Responsibility |
|---|---|---|
| API | Node.js and Express | Health and workflow endpoints |
| Domain | Modern JavaScript modules | Control and test lifecycle rules |
| Test | Vitest | Automated domain verification |
| Automation | GitHub Actions | Repeatable CI validation |

## Local Setup and Run Instructions

Clone the repository, install dependencies, run automated tests, then start the service.

```bash
git clone https://github.com/kholipha-ahmmad-al-amin/supplier-control-testing-governance-platform.git
cd supplier-control-testing-governance-platform
npm install
npm test
npm start
```

Confirm service availability from the same device or another device on the local network.

```bash
curl http://127.0.0.1:31100/health
```

## System Documentation

### System Architecture Diagram

```mermaid
flowchart LR
  User[Risk Analyst] --> API[Express API]
  API --> Domain[Control Testing Domain]
  Domain --> Controls[(Control Registry)]
  Domain --> Tests[(Test Register)]
  Domain --> Audit[(Audit Events)]
```

### Entity Relationship Diagram

```mermaid
erDiagram
  CONTROL ||--o{ CONTROL_TEST : has
  CONTROL {
    string controlId PK
    string supplierId
    string owner
  }
  CONTROL_TEST {
    string testId PK
    string controlId FK
    string method
    string outcome
  }
```

### Data Flow Diagram

```mermaid
flowchart TD
  A[Register Control] --> B[Schedule Test]
  B --> C[Approve Test]
  C --> D[Record Evidence and Outcome]
  D --> E[Control Summary]
  D --> F[Audit Event Log]
```

### Use Case Diagram

```mermaid
flowchart LR
  Analyst[Risk Analyst] --> Register[Register supplier control]
  Analyst --> Schedule[Schedule control test]
  Owner[Control Owner] --> Approve[Approve test]
  Auditor[Auditor] --> Result[Record test result]
  Result --> Review[Review control summary]
```

### Sequence Diagram

```mermaid
sequenceDiagram
  participant A as Risk Analyst
  participant S as Service
  participant O as Control Owner
  participant U as Auditor
  A->>S: Register control and schedule test
  O->>S: Approve scheduled test
  U->>S: Record evidence and outcome
  S-->>U: Return completed control test
```

## Owner
Created and maintained by Kholipha Ahmmad Al-Amin.
Software Engineer and AI Specialist
Founder and CEO of EquiSaaS BD
Principal Consultant at AR IT Consultancy
Full Stack Developer and SaaS Product Builder
### Official links
Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/
GitHub: https://github.com/kholipha-ahmmad-al-amin
LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin
X: https://x.com/al_amin5519
Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin
Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin
## Ownership
This project was created and is maintained by Kholipha Ahmmad Al-Amin.
