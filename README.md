# NutriPlan India — GUI-Based MongoDB CRUD Project

A daily nutrition-plan generator with a full CRUD-enabled backend.

- **Frontend (GUI):** HTML, CSS, JavaScript — served in the browser at `http://localhost:4000`
- **Backend / Database:** Node.js + Express + MongoDB (via Mongoose)

## CRUD Operations

| Operation | How it's done in the app | API Route |
|---|---|---|
| **Create** | Generate a plan, click "💾 Save this plan" | `POST /api/plans` |
| **Read** | "Saved plans" section loads automatically on page load | `GET /api/plans` |
| **Update** | Click "Edit note" on any saved plan card and enter new text | `PUT /api/plans/:id` |
| **Delete** | Click "Delete" on any saved plan card | `DELETE /api/plans/:id` |

## How to Run

1. Make sure MongoDB is running (as a Windows service, or `mongod` manually).
2. Install dependencies:
   ```
   npm install
   ```
3. Start the server:
   ```
   npm start
   ```
4. Open **http://localhost:4000** in your browser.
5. To inspect the database directly, open **MongoDB Compass** and connect to:
   ```
   mongodb://127.0.0.1:27017
   ```
   then browse the `nutriplan` database → `plans` collection.

## Project Structure

```
nutriplan-backend/
  db.js          # MongoDB connection
  server.js      # Express server + CRUD API routes
  package.json
  index.html     # GUI
  style.css
  app.js         # GUI logic + calls to the CRUD API
```
