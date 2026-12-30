# CloudWise

- `frontend/`: static web page
- `backend/`: Node.js API (version 18 or later, no packages to install)

## Run locally
1. `cd backend` then `npm start`
2. Open `frontend/index.html` in a browser.

## Deploy
1. Push this folder to a GitHub repository.
2. **Backend (for example Render):** create a Web Service from the repository. Root directory `backend`, build command `npm install`, start command `npm start`.
3. Check that `https://YOUR-BACKEND-URL/health` shows `{"status":"ok"}`.
4. Put the backend URL in `frontend/config.js`, then commit.
5. **Frontend (for example Netlify or Vercel):** deploy the `frontend` folder as a static site. No build command.
6. Optional: set `ALLOWED_ORIGIN` on the backend to your frontend URL (no slash at the end).
