# react-templateManager-utility

React + Vite application for managing templates with a dashboard grid, modal dialogs, TanStack Query, and Axios.

## Features

- Dashboard grid with columns: Id, Template Name, Created By, Created Date, Updated By, Updated Date, Action
- **View** — read-only template popup with Close button (calls `fetchOne` API)
- **Update** — editable template popup with Ok/Cancel (calls `update` API)
- **Delete** — confirmation popup with Ok/Cancel (calls `delete` API)
- **Add** — top-right button opens editable popup with Ok/Cancel (calls `add` API)
- TanStack Query for reactive data fetching with loading and error states
- Axios HTTP client for all API operations

## Template Model

```ts
interface Template {
  id: string;
  templateName: string;
  createdBy: string;
  createdDate: string;
  updatedBy: string;
  updatedDate: string;
  template: unknown;
}
```

## API Endpoints

| Method | Endpoint           | Description    |
|--------|--------------------|----------------|
| GET    | `/templates`       | Fetch all      |
| GET    | `/templates/:id`   | Fetch one      |
| POST   | `/templates`       | Add template   |
| PUT    | `/templates/:id`   | Update template|
| DELETE | `/templates/:id`   | Delete template|

Configure the base URL via `.env`:

```
VITE_API_BASE_URL=/api
```

In development, Vite proxies `/api` to `http://localhost:3000`.

## Getting Started

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Mock API (optional)

A simple mock server is included for local testing:

```bash
npm run mock-api
```

Run it alongside `npm run dev` to test the full UI without a real backend.
