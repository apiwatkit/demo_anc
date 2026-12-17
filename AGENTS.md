# AGENTS.md

# ANC Insurtech - AI Development Guidelines

## 1. Project Overview

ANC Insurtech is an insurance purchasing platform.

The system allows customers to:

- Browse available insurance plans.
- Filter insurance plans by category, insurer and coverage.
- View insurance plan details.
- Select multiple insurance plans.
- Add multiple plans to a shopping cart.
- Manage insured persons for each insurance plan.
- Enter buyer and insured person information.
- Specify beneficiaries.
- Create insurance orders.
- View order confirmation and summary.

The system also provides an Admin interface
for managing and reviewing customer orders.

## 2. Technology Stack

### Backend

- Node.js
- NestJS
- TypeScript
- MikroORM
- Relational Database

### Frontend

- React
- TypeScript
- React Router
- Tailwind CSS
- Lucide React

Note:
Verify actual package versions and database engine
from package.json and configuration files.
Do not assume versions.

## 3. Main Business Modules

### Insurance Management

- Insurer
- Insurance Category
- Insurance Plan
- Coverage
- Plan Coverage

### Order Management

- Order
- Order Item
- Buyer
- Insured Person
- Beneficiary

### Frontend Modules

- Plan Selection
- Shopping Cart
- Checkout
- Order Summary
- Admin Order List

## 4. Business Flow

Customer Journey:

1. Customer opens Plan Selection.
2. Customer filters insurance plans.
3. Customer selects insurance plans.
4. Customer adds plans to cart.
5. Customer reviews selected plans.
6. Customer proceeds to Checkout.
7. Customer enters buyer information.
8. Customer enters insured person information.
9. Customer specifies beneficiaries.
10. Customer submits the order.
11. Backend validates the request.
12. Backend calculates order information.
13. Backend creates the order and related records.
14. Frontend displays Order Summary.

Admin Journey:

1. Admin opens Order List.
2. Admin retrieves customer orders.
3. Admin reviews order information.

## 5. Development Rules

### General

- Use TypeScript.
- Follow the existing project architecture.
- Reuse existing components and services.
- Avoid unnecessary dependencies.
- Do not rewrite working modules without a clear reason.
- Do not introduce breaking changes without explaining them.

### Backend

- Follow NestJS module architecture.
- Keep business logic inside Services.
- Use DTOs for request validation.
- Use MikroORM Entity relationships.
- Use EntityManager for database operations.
- Use transactions for operations that create
  multiple related records.
- Avoid duplicating business logic.
- Never expose sensitive personal information unnecessarily.

### Frontend

- Use React functional components.
- Use TypeScript interfaces/types.
- Keep API calls inside service modules.
- Separate reusable UI components.
- Follow the existing routing structure.
- Reuse shared Header and Footer.
- Follow the existing design system.
- Handle loading, error and empty states.

## 6. Important Business Rules

- A customer can select multiple insurance plans.
- Each insurance plan can have multiple insured persons.
- Each order can contain multiple order items.
- Each insured person belongs to an order item.
- Beneficiaries must be associated with the
  appropriate insured person.
- Coverage information must reference the
  Coverage master data.
- Insurance company information must reference
  the Insurer master data.

Important:
Before changing business rules, inspect the existing
Entities, DTOs, Services and Seeders.

Do not invent new business rules.

## 7. Database Rules

- Use existing Entity definitions as the source of truth.
- Do not create duplicate master data.
- Maintain foreign key relationships.
- Check cascade behavior before modifying relationships.
- Update Seeders when adding new master data.
- Keep Seeder dependencies in the correct order.

## 8. API Rules

- Follow existing REST API conventions.
- Use DTO validation.
- Maintain consistent response structures.
- Do not change existing API contracts without
  checking frontend dependencies.
- Update API_DOCUMENTATION.md when APIs change.

## 9. Before Modifying Code

AI must:

1. Inspect relevant files.
2. Understand existing implementation.
3. Identify dependencies and affected modules.
4. Explain the proposed changes.
5. Implement the smallest reasonable change.
6. Check TypeScript errors.
7. Run relevant tests.
8. Report modified files and test results.

## 10. Important Restrictions

- Never remove existing functionality without approval.
- Never change database schema without considering
  existing data.
- Never hardcode production credentials.
- Never commit .env files or secrets.
- Never fabricate API responses.
- Never assume a feature is incomplete without
  inspecting the actual implementation.

## 11. Documentation Maintenance

When changing the system:

- Update README.md if installation or execution changes.

## 12. AI Response Format

For implementation tasks, report:

1. What was changed.
2. Files modified.
3. Important implementation details.
4. API or database impact.
5. Testing performed.
6. Remaining issues or limitations.
