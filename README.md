# WS06 React + REST API Blog Application

This repository contains my completed WS06 full stack blog application. The project uses a React frontend built with Vite and an Express/MongoDB backend API.

The original starter files contained missing backend and frontend logic. These have now been completed so that the application supports a full blog CRUD workflow: creating, reading, updating, and deleting posts.

---

## Project Overview

The purpose of this workshop was to move the frontend user interface into a React single-page application while keeping the backend API contract stable.

The backend continues to provide REST API endpoints through Express, while the frontend uses React Router to render pages and communicate with the API using `fetch()`.

The application includes:

- A landing page
- About and contact pages
- A blog listing page
- A single post detail page
- A new post form
- An edit post form
- Delete functionality
- Backend CRUD routes connected to MongoDB

---

## Technologies Used

### Backend

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- dotenv
- nodemon

### Frontend

- React
- Vite
- react-router-dom
- JavaScript
- CSS

---

## Folder Structure

```text
WS06_React/
├─ README.md
├─ requirements.md
├─ Starter/
│  ├─ backend/
│  │  ├─ .env.example
│  │  ├─ README.md
│  │  ├─ package.json
│  │  ├─ package-lock.json
│  │  ├─ server.js
│  │  ├─ models/
│  │  │  └─ Post.js
│  │  └─ routes/
│  │     ├─ pages.js
│  │     └─ posts.js
│  └─ frontend/
│     ├─ README.md
│     ├─ package.json
│     ├─ package-lock.json
│     ├─ vite.config.js
│     └─ src/
│        ├─ App.jsx
│        ├─ App.css
│        ├─ main.jsx
│        ├─ components/
│        │  ├─ Header.jsx
│        │  ├─ PostCard.jsx
│        │  └─ PostForm.jsx
│        └─ pages/
│           ├─ LandingPage.jsx
│           ├─ AboutPage.jsx
│           ├─ ContactPage.jsx
│           ├─ HomePage.jsx
│           ├─ NewPostPage.jsx
│           ├─ EditPostPage.jsx
│           ├─ PostPage.jsx
│           └─ NotFoundPage.jsx
├─ solution/
└─ tuntiharjoitukset/
```

Student work was completed inside the `Starter/` folder.

---

## Completed Backend Work

The backend work was completed in `Starter/backend`.

### Express Server

The Express server was completed in `server.js`.

Completed functionality includes:

- Loading environment variables with `dotenv`
- Creating an Express application
- Enabling JSON request body parsing with `express.json()`
- Serving static files from the `public` folder
- Mounting the page router at `/`
- Mounting the posts API router at `/api/posts`
- Adding a 404 handler for unmatched routes
- Adding a 500 error handler
- Connecting to MongoDB using Mongoose
- Starting the server after the database connection function runs

### MongoDB Connection

The `connectToDatabase()` function was completed.

It now:

- Checks whether `MONGODB_URI` exists
- Logs a warning if the environment variable is missing
- Connects to MongoDB using `mongoose.connect()`
- Uses the database name `blog`
- Logs `Connected to MongoDB` when successful
- Handles connection errors safely with a `try/catch` block

### Post Model

The `Post` model was completed in `models/Post.js`.

The schema now includes:

- `title`
  - String
  - Required
  - Trimmed
  - Minimum length of 3 characters
- `content`
  - String
  - Required
  - Trimmed
  - Minimum length of 10 characters
- `author`
  - String
  - Required
  - Trimmed
- `timestamps`
  - Enabled so each post includes `createdAt` and `updatedAt`

### Posts API Routes

The posts API was completed in `routes/posts.js`.

Implemented routes:

```text
POST    /api/posts
GET     /api/posts
GET     /api/posts/:id
PUT     /api/posts/:id
DELETE  /api/posts/:id
```

The API supports:

- Creating a new post
- Fetching all posts
- Fetching a single post by ID
- Updating an existing post
- Deleting an existing post
- ObjectId validation
- Validation error handling
- 404 responses for missing posts
- JSON responses for all API routes

---

## Completed Frontend Work

The frontend work was completed in `Starter/frontend`.

### React Router Setup

Routing was completed in `src/App.jsx`.

The application includes these routes:

```text
/                  LandingPage
/about             AboutPage
/contact           ContactPage
/blog              HomePage
/posts/new         NewPostPage
/posts/:id         PostPage
/posts/:id/edit    EditPostPage
*                  NotFoundPage
```

### Header Navigation

The header navigation was completed in `src/components/Header.jsx`.

Navigation links include:

- Home
- Blog
- New Post
- About
- Contact

### Blog Listing Page

The blog listing page was completed in `src/pages/HomePage.jsx`.

It now:

- Fetches all posts from `GET /api/posts`
- Stores posts in state
- Shows a loading message while fetching
- Shows an error message if fetching fails
- Renders posts using the `PostCard` component
- Shows a message when there are no posts

### Post Card Component

The post card component was checked and improved in `src/components/PostCard.jsx`.

It displays:

- Post author
- Post date
- Post title
- Content preview
- Link to the full post

Fallback values were added so the component does not crash if a post is missing optional display data.

### New Post Page

The new post page was completed in `src/pages/NewPostPage.jsx`.

It now:

- Reads form values from the submitted form
- Sends a `POST /api/posts` request
- Sends JSON containing `title`, `author`, and `content`
- Navigates to the new post detail page after successful creation
- Shows an error message if creation fails

### Single Post Page

The single post page was completed in `src/pages/PostPage.jsx`.

It now:

- Fetches one post using `GET /api/posts/:id`
- Uses `useParams()` to get the post ID from the URL
- Displays the post title, author, date, and content
- Includes an Edit link
- Deletes a post using `DELETE /api/posts/:id`
- Redirects back to `/blog` after successful deletion
- Shows loading and error states

### Edit Post Page

The edit post page was completed in `src/pages/EditPostPage.jsx`.

It now:

- Fetches the existing post using `GET /api/posts/:id`
- Passes the fetched post into `PostForm` as `initialData`
- Reads updated form values on submit
- Sends a `PUT /api/posts/:id` request
- Navigates back to the post detail page after saving
- Shows loading and error states

### Reusable Post Form

The reusable form was completed in `src/components/PostForm.jsx`.

It supports both creating and editing posts.

The component:

- Accepts `initialData`
- Accepts `onSubmit`
- Accepts `submitting`
- Renders fields for title, author, and content
- Pre-fills fields when editing an existing post
- Calls the provided `onSubmit` function when submitted
- Disables the submit button while saving

---

## How to Run the Project

The backend and frontend must be run in separate terminals during development.

### 1. Start the Backend

Open a terminal from the project root and run:

```bash
cd Starter/backend
npm install
npm run dev
```

The backend runs at:

```text
http://localhost:3000
```

Expected terminal output includes:

```text
Connected to MongoDB
Server is running on http://localhost:3000
```

### 2. Start the Frontend

Open a second terminal from the project root and run:

```bash
cd Starter/frontend
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

---

## Environment Variables

The backend requires a `.env` file inside `Starter/backend/`.

The `.env` file should be created from `.env.example` and should contain:

```env
MONGODB_URI=your_mongodb_connection_string_here
PORT=3000
```

The `.env` file is not included in the repository because it contains sensitive database credentials.

---

## API Endpoints

### Get All Posts

```text
GET /api/posts
```

Returns all posts from the database.

### Get One Post

```text
GET /api/posts/:id
```

Returns one post by ID.

If the ID is invalid, the API returns `400`.

If no post is found, the API returns `404`.

### Create Post

```text
POST /api/posts
```

Creates a new post.

Example JSON body:

```json
{
  "title": "My First Blog Post",
  "author": "Emmi",
  "content": "This is the content of my blog post."
}
```

### Update Post

```text
PUT /api/posts/:id
```

Updates an existing post and returns the updated post.

Validation is enabled during updates.

### Delete Post

```text
DELETE /api/posts/:id
```

Deletes a post by ID and returns a success message.

---

## Testing Completed

The application was tested manually in the browser.

Tested actions:

- Backend starts successfully
- Backend connects to MongoDB
- Frontend starts successfully with Vite
- Blog page loads posts from the API
- New posts can be created
- Created posts redirect to the post detail page
- Individual posts can be viewed
- Posts can be edited
- Updated posts save successfully
- Posts can be deleted
- Deleting a post redirects back to the blog page
- Navigation links work
- React app renders without visible page-breaking errors

---

## Git and Submission Notes

The repository should not include generated or sensitive files.

Do not commit:

```text
node_modules/
.env
dist/
```

Files that should be committed include:

- Source code files
- `package.json`
- `package-lock.json`
- `.env.example`
- `.gitignore`
- Updated README files

Before submitting, check:

```bash
git status
```

Make sure `.env`, `node_modules`, and `dist` are not staged for commit.

---

## Final Status

The mandatory WS06 backend and frontend requirements have been completed.

Completed requirements include:

- Backend server setup
- MongoDB connection
- Post model validation
- REST API CRUD routes
- React Router setup
- Header navigation
- Blog listing page
- New post form
- Single post view
- Edit post flow
- Delete post flow
- Reusable form component
- End-to-end frontend and backend connection

