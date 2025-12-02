import express from "express";
import cors from "cors";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config({ path: join(dirname(fileURLToPath(import.meta.url)), '../.env') });

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();

app.use(cors());
app.use(express.json());


const projectsPath = join(__dirname, 'projects.json');
const projects = JSON.parse(readFileSync(projectsPath, 'utf8'));

const messagesPath = join(__dirname, 'messages.json');
let messages = [];

if (existsSync(messagesPath)) {
  messages = JSON.parse(readFileSync(messagesPath, 'utf8'));
} else {
  writeFileSync(messagesPath, '[]');
}

const sanitize = (str) => str.trim().replace(/[<>]/g, '').substring(0, 1000);

app.get("/projects", (req, res) => {
  res.json(projects);
});


app.get("/weather", async (req, res) => {
  try {
    const apiKey = process.env.VITE_WEATHER_API_KEY;
    if (!apiKey) {
      return res.json({
        city: "Halifax",
        temperature: 15,
        humidity: 65,
        description: "partly cloudy",
        icon: "02d"
      });
    }
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=44.65&lon=-63.57&units=metric&appid=${apiKey}`
    );
    const data = response.data;
    res.json({
      city: data.name,
      temperature: Math.round(data.main.temp),
      humidity: data.main.humidity,
      description: data.weather[0].description,
      icon: data.weather[0].icon
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch weather' });
  }
});


app.get("/messages", (req, res) => {
  res.json(messages);
});


app.post("/messages", (req, res) => {
  const { name, email, subject, message } = req.body;
  
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields required' });
  }

  const newMessage = {
    id: Date.now(),
    name: sanitize(name),
    email: sanitize(email),
    subject: sanitize(subject),
    message: sanitize(message),
    timestamp: new Date().toISOString()
  };

  messages.push(newMessage);
  writeFileSync(messagesPath, JSON.stringify(messages, null, 2));

  res.status(201).json({ success: true });
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
