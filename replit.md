# Overview

This is a full-stack educational web application called "Hablando con Belén" designed for Spanish language practice. The application allows students to practice Spanish through both written and spoken exercises across different grammatical tenses and topics of interest. Students can write responses, record their voice, and receive automatic speech transcription. Teachers can access a protected dashboard to view all student responses.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client is built with **React 18** using **TypeScript** and **Vite** as the build tool. The architecture follows a component-based design with:

- **Routing**: Uses `wouter` for lightweight client-side routing
- **State Management**: React Query (`@tanstack/react-query`) for server state management and caching
- **UI Framework**: Custom design system built on Radix UI primitives with Tailwind CSS for styling
- **Component Library**: Shadcn/ui components providing consistent, accessible UI elements

### Key Frontend Features

- **Audio Recording**: Custom hooks for browser-based audio recording and speech recognition
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Accessibility**: Built on Radix UI primitives ensuring WCAG compliance
- **Real-time Feedback**: Immediate transcription of spoken responses

## Backend Architecture

The server uses **Express.js** with TypeScript in ESM format, following a RESTful API design:

- **Route Handlers**: Centralized in `/server/routes.ts` with proper error handling
- **Storage Layer**: Abstracted storage interface supporting both in-memory and database implementations
- **Data Validation**: Zod schemas for request/response validation
- **Development Tools**: Vite integration for hot module replacement in development

### API Design

- `POST /api/responses` - Save student exercise responses
- `GET /api/responses` - Retrieve all responses for teachers
- `DELETE /api/responses/:id` - Delete specific responses
- Similar endpoints for topic-based responses

## Data Storage Solutions

**Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema**: Defined in `/shared/schema.ts` with proper TypeScript types
- **Tables**: `users`, `responses`, `topic_responses` with appropriate relationships
- **Migrations**: Managed through Drizzle Kit with schema versioning

**Development Storage**: In-memory storage implementation for rapid prototyping and testing

### Data Models

- **Users**: Basic authentication model (currently unused)
- **Responses**: Exercise responses with student name, tense, questions, written/spoken answers
- **TopicResponses**: Topic-based practice responses with course/topic association

## Authentication and Authorization

**Teacher Access**: Simple code-based authentication (`belen741`) for teacher dashboard access
- Client-side authentication state management
- Protected routes for teacher functionality
- No persistent sessions (stateless approach)

**Student Access**: Open access with name-based identification for response tracking

## External Service Integrations

### Browser APIs

- **Web Speech API**: For automatic speech recognition and transcription
- **MediaRecorder API**: For audio recording capabilities
- **getUserMedia API**: For microphone access

### Development Services

- **Neon Database**: Serverless PostgreSQL for production data storage
- **Replit Integration**: Custom development environment integration with runtime error handling

### Build and Deployment

- **Vite**: Modern build tool with TypeScript support
- **esbuild**: Server-side bundling for production
- **PostCSS**: CSS processing with Tailwind CSS

## Design Patterns and Architectural Decisions

**Monorepo Structure**: Shared types and schemas between client and server in `/shared` directory

**Type Safety**: End-to-end TypeScript with Zod for runtime validation

**Component Composition**: Radix UI + custom styling for maximum flexibility and accessibility

**Progressive Enhancement**: Features degrade gracefully when browser APIs are unavailable

**Separation of Concerns**: Clear boundaries between UI components, business logic, and data access layers