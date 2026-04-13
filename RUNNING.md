# BharathMedicare - How to Run

## Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running
- MongoDB running locally on port `27017`
- The `env` file present at `BharathMedicare/backend/.env`

---

## 1. Start the Project

Open a terminal in the `BharathMedicare` folder and run:

```bash
docker compose up -d
```

This starts two containers:
- `bharath_backend` — Flask API on port `5000`
- `bharath_nginx` — Frontend served on port `80`

---

## 2. Stop the Project

```bash
docker compose down
```

---

## 3. Restart After Code Changes

For backend Python changes:
```bash
docker compose restart backend
```

For a full rebuild (e.g. after changing requirements.txt or Dockerfile):
```bash
docker compose down
docker compose up -d --build
```

---

## 4. Access the App

| URL | Description |
|-----|-------------|
| http://localhost | Main frontend |
| http://localhost/pages/login.html | Login page |
| http://localhost/pages/register.html | Register page |
| http://localhost/pages/hospital-portal.html | Hospital kiosk portal |
| http://localhost:5000 | Backend API (direct) |

---

## 5. Default Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@bharathmedicare.com | Admin@1234 |
| Patient | vishal@gmail.com | Admin@1234 |
| Doctor | Deepak@gmail.com | Admin@1234 |

---

## 6. View Logs

```bash
# All containers
docker compose logs -f

# Backend only
docker logs bharath_backend

# Nginx only
docker logs bharath_nginx
```

---

## 7. Check Running Containers

```bash
docker ps
```

---

## 8. Environment Variables

The backend reads from `backend/.env`. Key variables:

```env
MONGO_URI=mongodb://host.docker.internal:27017/bharathmedicare
JWT_SECRET_KEY=your-secret
ENCRYPTION_KEY=your-key
GEMINI_API_KEY=your-gemini-key
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
TWILIO_VERIFY_SERVICE_SID=your-verify-sid
```

> If you update `.env`, restart the backend:
> ```bash
> docker compose restart backend
> ```

---

## 9. Troubleshooting

**MongoDB connection fails**
- Make sure MongoDB is running locally on port `27017`
- The container connects via `host.docker.internal:27017`

**Port 80 already in use**
- Stop any other web server (IIS, Apache, etc.) using port 80
- Or change the nginx port in `docker-compose.yml` from `"80:80"` to e.g. `"8080:80"` and access via `http://localhost:8080`

**Gemini AI not generating medications**
- Free tier limit is 15 requests/minute — wait 60 seconds and retry
- Check your API key is valid at https://aistudio.google.com

**Container won't start**
```bash
docker compose down
docker compose up -d --build
```
