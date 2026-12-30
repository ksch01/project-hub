# ProjectHub

**A project management workspace for organizing projects, coordinating teams, and tracking work.**

ProjectHub is a project management application built around a Kanban-based workflow. Its goal is to provide a structured environment where users can manage projects, collaborate with team members, and keep track of tasks and progress.

The project is being developed with a focus on maintainable architecture, secure authentication, clear permission boundaries, and reliable deployment.

## Overview

ProjectHub is designed to bring project organization and team collaboration together in one place.

### Planned capabilities

- **Project management** – Create, organize, and manage projects.
- **Kanban boards** – Visualize workflows and track tasks across different stages.
- **Team collaboration** – Add users to projects and manage project membership.
- **Role-based permissions** – Control what members can access and modify based on their roles.
- **Authentication and sessions** – Secure user authentication with JWT-based access tokens and refresh-token sessions.
- **Multi-device support** – Manage user sessions independently across devices.

> ProjectHub is actively under development. Features are being implemented incrementally; the list above describes the project's direction, not a claim that every feature is already available.

## Tech Stack

| Technology | Purpose |
|---|---|
| Java 25 | Backend development |
| Spring Boot 4 | Application framework |
| Spring Security | Authentication and security |
| Spring Data JPA / Hibernate | Persistence and ORM |
| PostgreSQL | Relational database |
| Maven | Dependency and build management |
| Docker & Docker Compose | Containerization and local deployment |

## Architecture

The backend follows a layered architecture to separate responsibilities:

- **Controllers** – Handle HTTP requests and responses.
- **Services** – Contain application and business logic.
- **Repositories** – Handle database access through Spring Data JPA.
- **Entities** – Represent persistent domain objects.
- **DTOs** – Define the data exchanged through the API.
- **Security configuration** – Handles authentication and authorization.

The domain model includes users, projects, project memberships, and sessions. Project memberships provide the foundation for project-level roles and permissions.

## Security

Security is an important part of the application design.

The backend uses Spring Security and JWT-based authentication.

The authentication design includes:

- Short-lived JWT access tokens.
- Refresh tokens for obtaining new access tokens.
- Hashed refresh-token storage.
- Refresh-token rotation.
- Device-specific session management.
- BCrypt password hashing.

Protected API endpoints require a valid access token. Authentication endpoints are accessible without an existing access token.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Java 25](https://www.oracle.com/java/technologies/downloads/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)

### 1. Clone the repository

```bash
git clone https://github.com/ksch01/project-hub.git
cd project-hub
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
POSTGRES_PASSWORD=your_secure_database_password
```

Use a strong password. Do not commit `.env` to version control.

### 3. Generate JWT keys

The backend uses an RSA key pair for signing and validating JWTs.

Generate the private key:

```bash
openssl genpkey -algorithm RSA -out private.pem -pkeyopt rsa_keygen_bits:2048
```

Generate the public key:

```bash
openssl pkey -in private.pem -pubout -out public.pem
```

Place both files in a `secrets` directory in the project root:

```text
project-hub/
├── secrets/
│   ├── private.pem
│   └── public.pem
├── .env
├── compose.yaml
└── ...
```

The private key must remain confidential and must never be committed to the repository.

### 4. Start the application

Build and start the backend and PostgreSQL database:

```bash
docker compose up --build -d
```

The backend is exposed on port `8080`, and PostgreSQL runs in its own container.

To inspect the backend logs:

```bash
docker compose logs -f backend
```

To stop the application:

```bash
docker compose down
```

To stop the application and remove the database volume as well:

```bash
docker compose down -v
```

**Warning:** The last command permanently deletes the persisted PostgreSQL data.

## Development

The application can also be built using the Maven wrapper:

On Linux/macOS:

```bash
./mvnw clean package
```

On Windows:

```powershell
.\mvnw.cmd clean package
```

Run the automated tests:

```bash
./mvnw test
```

On Windows:

```powershell
.\mvnw.cmd test
```

## Roadmap

The following areas represent the planned development direction:

- [ ] Complete project and task management API.
- [ ] Implement Kanban board workflows.
- [ ] Introduce comprehensive project-level role-based access control.
- [ ] Add project invitations and membership management.
- [ ] Implement session management and revocation across devices.
- [ ] Expand automated unit and integration test coverage.
- [ ] Add API documentation with OpenAPI / Swagger.
- [ ] Establish a CI pipeline for automated builds and tests.
- [ ] Improve production deployment, configuration, and observability.
- [ ] Develop a frontend application.