import express from "express";
import cors from "cors";
import { pool } from "./db";
const PORT = process.env.PORT || 5000;
const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "*",
  })
);


app.use(express.urlencoded({ extended: true }));
//------ IGNORE ---

app.get("/users", (req, res) => {
  res.json({ message: "Server is running" });
});

app.post("/users/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await pool.query(
      "SELECT * FROM users WHERE username = $1",
      [username]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        message: "Username already exists",
      });
    }

    const result = await pool.query(
      "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *",
      [username, password]
    );

    res.status(201).json({
      message: "User created successfully",
      user: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
    message: "Server error",
  });
  }
});

app.post("/users/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE username = $1 AND password = $2",
      [username, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: "Invalid username or password",
      });
    }

    res.json({
      message: "Login successful",
      user: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
});



//------ IGNORE ---
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});