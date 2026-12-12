# BulkMail

BulkMail is a full-stack bulk email application with an administrator login, spreadsheet-based recipient import, email composition, sending status feedback, and a searchable email history.

## Features

- Administrator login and protected Compose and History pages
- Import recipients from `.xlsx`, `.xls`, or `.csv` files
- Validate recipient email addresses before sending
- Send an email to each valid recipient separately
- Preview the number of valid and invalid recipients
- Clear the active message and recipient form
- View successful and failed email attempts
- Search email history by subject
- Responsive desktop and mobile layouts

## Tech Stack

### Frontend

- React 19
- Vite
- React Router
- Redux Toolkit
- Axios
- Tailwind CSS 4
- SheetJS (`xlsx`)

### Backend

- Node.js
- Express 5
- MongoDB with Mongoose
- Nodemailer
- CORS

## Project Structure

```text
newbulkmail/
├── backend/
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── Pages/
    │   ├── Store/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── ProtectedRoute.jsx
    ├── package.json
    └── vite.config.js
```

## Prerequisites

- Node.js and npm
- A MongoDB database
- A Gmail account with a Google App Password

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/preetham2720/BulkMail.git
cd BulkMail
```

### 2. Configure and start the backend

```bash
cd backend
npm install
node index.js
```

The API server runs on `http://localhost:8000`.

Before running the application, update the MongoDB connection and Gmail configuration in `backend/index.js`:

- Replace the MongoDB connection string with your own MongoDB URI.
- Add a document to the MongoDB `user` collection containing:
  - `user`: the Gmail address used to send mail
  - `pass`: the Gmail App Password

The backend stores email attempts in the MongoDB `log` collection with the subject, recipient list, body, delivery status, and date.

> Do not commit real database credentials or Gmail App Passwords. Move these values to environment variables before production use.

### 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server will provide the local application URL, usually `http://localhost:5173`.

## Demo Login

Use the following credentials to log in to the demo application:

| Field | Demo Value |
| --- | --- |
| Email | `test@gmail.com` |
| Password | `12345` |

Login is handled on the client and stores `isLoggedin` in browser `localStorage`. Replace this demo authentication with server-side authentication for production use.

## Using BulkMail

1. Open the application and log in.
2. Open the **Compose** page.
3. Enter the email subject and body.
4. Upload a spreadsheet containing recipient addresses.
5. Place email addresses in the first column of the first spreadsheet sheet.
6. Review the valid and invalid recipient counts.
7. Select **Send** when all recipients are valid.
8. Open **History** to view send attempts and search by subject.

An uploaded spreadsheet is accepted in `.xlsx`, `.xls`, or `.csv` format.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/send` | Sends an email to every recipient in the request |
| `GET` | `/get/maillist` | Returns saved email history, newest first |

Example send request:

```json
{
  "subject": "Project update",
  "recipient": ["one@example.com", "two@example.com"],
  "body": "Hello, this is an update."
}
```

## Production Notes

The current implementation is suitable for learning and local demonstration. Before deploying it, add:

- Environment-variable configuration for MongoDB and Gmail credentials
- Secure server-side authentication and authorization
- Rate limiting and request-size validation
- Recipient limits and duplicate-address handling
- Email verification and delivery-provider error handling
- HTTPS and a restricted CORS policy