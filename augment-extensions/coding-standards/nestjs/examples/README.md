# NestJS Example Index

## Orders feature

The `orders/` directory is a static NestJS example with an HTTP controller, validated DTO, application provider, injection-token repository boundary, and an in-memory adapter for inspection. The adapter stores data in the current process and is not a production persistence solution.

- `orders/order.ts`: Feature input and response types.
- `orders/create-order.dto.ts`: Runtime request validation with `class-validator` decorators.
- `orders/orders.repository.ts`: Repository contract and runtime injection token.
- `orders/in-memory-orders.repository.ts`: Local illustrative implementation.
- `orders/orders.service.ts`: Application behavior and not-found mapping.
- `orders/orders.controller.ts`: HTTP routes and parsed route identifier.
- `orders/orders.module.ts`: Feature provider ownership.
- `app.module.ts`: Root module composition.
- `main.ts`: Application setup with an explicit validation pipe and opt-in shutdown hooks.
- `orders/orders.e2e-spec.ts`: Optional HTTP integration test with Vitest, `@nestjs/testing`, and Supertest.

The runtime example uses Nest's `@nestjs/common` and `@nestjs/core` packages plus `class-validator` and `class-transformer` for its class-based validation pipe. The e2e example also uses `@nestjs/testing`, Vitest, Supertest, and the HTTP adapter selected by the test project. These are prerequisites for this example only. Use the versions already supported by the consuming project and its normal dependency workflow.

No example contacts a remote service, creates files, starts itself when browsed, or installs dependencies.
