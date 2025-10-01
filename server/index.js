import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import pkg from "pg";
import dotenv from "dotenv";

const { Pool } = pkg;
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Database configuration
const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "bonafide_system",
  password: process.env.DB_PASSWORD || "password",
  port: process.env.DB_PORT || 5432,
});

// Middleware
app.use(cors());
app.use(express.json());

// Test database connection
pool.connect((err, client, release) => {
  if (err) {
    console.error("Error connecting to database:", err);
  } else {
    console.log("Connected to PostgreSQL database");
    release();
  }
});

// Initialize default users with proper password hashing
const initializeUsers = async () => {
  try {
    const users = [
      // Students
      {
        email: "201@gmail.com",
        password: "201",
        name: "Student CSE 201",
        role: "STUDENT",
        department: "CSE",
        roll_number: "201",
        year_of_study: 3,
        phone: "9876543201",
      },
      {
        email: "202@gmail.com",
        password: "202",
        name: "Student CSE 202",
        role: "STUDENT",
        department: "CSE",
        roll_number: "202",
        year_of_study: 3,
        phone: "9876543202",
      },
      {
        email: "203@gmail.com",
        password: "203",
        name: "Student CSE 203",
        role: "STUDENT",
        department: "CSE",
        roll_number: "203",
        year_of_study: 3,
        phone: "9876543203",
      },
      {
        email: "301@gmail.com",
        password: "301",
        name: "Student CSE AI 301",
        role: "STUDENT",
        department: "CSE(AI&ML)",
        roll_number: "301",
        year_of_study: 2,
        phone: "9876543301",
      },
      {
        email: "302@gmail.com",
        password: "302",
        name: "Student CSE AI 302",
        role: "STUDENT",
        department: "CSE(AI&ML)",
        roll_number: "302",
        year_of_study: 2,
        phone: "9876543302",
      },
      {
        email: "401@gmail.com",
        password: "401",
        name: "Student ECE 401",
        role: "STUDENT",
        department: "ECE",
        roll_number: "401",
        year_of_study: 4,
        phone: "9876543401",
      },
      {
        email: "402@gmail.com",
        password: "402",
        name: "Student ECE 402",
        role: "STUDENT",
        department: "ECE",
        roll_number: "402",
        year_of_study: 4,
        phone: "9876543402",
      },

      // Tutors
      {
        email: "tutor.cse@college.edu",
        password: "tutor123",
        name: "Dr. CSE Tutor",
        role: "TUTOR",
        department: "CSE",
        phone: "9876540001",
      },
      {
        email: "tutor.cseai@college.edu",
        password: "tutor123",
        name: "Dr. CSE AI Tutor",
        role: "TUTOR",
        department: "CSE(AI&ML)",
        phone: "9876540002",
      },
      {
        email: "tutor.ece@college.edu",
        password: "tutor123",
        name: "Dr. ECE Tutor",
        role: "TUTOR",
        department: "ECE",
        phone: "9876540003",
      },

      // HODs
      {
        email: "hod.cse@college.edu",
        password: "hod123",
        name: "Prof. CSE HOD",
        role: "HOD",
        department: "CSE",
        phone: "9876550001",
      },
      {
        email: "hod.ece@college.edu",
        password: "hod123",
        name: "Prof. ECE HOD",
        role: "HOD",
        department: "ECE",
        phone: "9876550002",
      },

      // Admin
      {
        email: "admin@college.edu",
        password: "admin123",
        name: "System Administrator",
        role: "ADMIN",
        department: "ADMIN",
        phone: "9876560001",
      },
    ];

    for (const user of users) {
      const existingUser = await pool.query(
        "SELECT id FROM users WHERE email = $1",
        [user.email]
      );

      if (existingUser.rows.length === 0) {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        await pool.query(
          `INSERT INTO users (email, password_hash, name, role, department, roll_number, year_of_study, phone) 
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
          [
            user.email,
            hashedPassword,
            user.name,
            user.role,
            user.department,
            user.roll_number,
            user.year_of_study,
            user.phone,
          ]
        );
        console.log(`User ${user.email} created successfully`);
      }
    }
  } catch (error) {
    console.error("Error initializing users:", error);
  }
};

// Initialize users on server start
initializeUsers();

// Routes

// Login endpoint
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    console.log("User from DB:", result.rows);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = result.rows[0];
    console.log("Comparing passwords:", password, user.password_hash);
    const passwordMatch = await bcrypt.compare(password, user.password_hash);
    console.log("Password match result:", passwordMatch);

    if (!passwordMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Remove password hash from response
    const { password_hash, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
    console.log("Comparing passwords:", password, user.password_hash);
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get current user's profile
app.get("/api/profile/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const result = await pool.query(
      "SELECT id, email, name, role, department, roll_number, year_of_study, phone FROM users WHERE id = $1",
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Profile fetch error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Submit certificate request
app.post("/api/certificate-request", async (req, res) => {
  try {
    const { student_id, purpose, reason, semester, cgpa } = req.body;

    const result = await pool.query(
      `INSERT INTO certificate_requests (student_id, purpose, reason, semester, cgpa, status)
       VALUES ($1, $2, $3, $4, $5, 'PENDING_TUTOR')
       RETURNING *`,
      [student_id, purpose, reason, semester, cgpa]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Certificate request error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get certificate requests for student
app.get("/api/certificate-requests/student/:studentId", async (req, res) => {
  try {
    const { studentId } = req.params;
    const result = await pool.query(
      `SELECT cr.*, 
       ta.name as tutor_name, ha.name as hod_name, aa.name as admin_name
       FROM certificate_requests cr
       LEFT JOIN users ta ON cr.tutor_approved_by = ta.id
       LEFT JOIN users ha ON cr.hod_approved_by = ha.id
       LEFT JOIN users aa ON cr.admin_approved_by = aa.id
       WHERE cr.student_id = $1
       ORDER BY cr.created_at DESC`,
      [studentId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Fetch student requests error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get pending requests for tutors
app.get("/api/certificate-requests/tutor/:department", async (req, res) => {
  try {
    const { department } = req.params;
    const result = await pool.query(
      `SELECT cr.*, u.name as student_name, u.roll_number, u.email as student_email
       FROM certificate_requests cr
       JOIN users u ON cr.student_id = u.id
       WHERE u.department = $1 AND cr.status = 'PENDING_TUTOR'
       ORDER BY cr.created_at ASC`,
      [department]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Fetch tutor requests error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get pending requests for HODs
app.get("/api/certificate-requests/hod/:department", async (req, res) => {
  try {
    const { department } = req.params;

    let query;
    let params;

    if (department === "CSE") {
      // CSE HOD handles both CSE and CSE(AI&ML)
      query = `SELECT cr.*, u.name as student_name, u.roll_number, u.email as student_email, u.department as student_department
               FROM certificate_requests cr
               JOIN users u ON cr.student_id = u.id
               WHERE u.department IN ('CSE', 'CSE(AI&ML)') AND cr.status = 'PENDING_HOD'
               ORDER BY cr.created_at ASC`;
      params = [];
    } else {
      query = `SELECT cr.*, u.name as student_name, u.roll_number, u.email as student_email, u.department as student_department
               FROM certificate_requests cr
               JOIN users u ON cr.student_id = u.id
               WHERE u.department = $1 AND cr.status = 'PENDING_HOD'
               ORDER BY cr.created_at ASC`;
      params = [department];
    }

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error("Fetch HOD requests error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get pending requests for admin
app.get("/api/certificate-requests/admin", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT cr.*, u.name as student_name, u.roll_number, u.email as student_email, u.department as student_department
       FROM certificate_requests cr
       JOIN users u ON cr.student_id = u.id
       WHERE cr.status = 'PENDING_ADMIN'
       ORDER BY cr.created_at ASC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Fetch admin requests error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Approve/Reject by tutor
app.put(
  "/api/certificate-requests/:requestId/tutor-action",
  async (req, res) => {
    try {
      const { requestId } = req.params;
      const { action, comments, tutor_id } = req.body;

      let status, approval;
      if (action === "approve") {
        status = "PENDING_HOD";
        approval = true;
      } else {
        status = "REJECTED";
        approval = false;
      }

      const result = await pool.query(
        `UPDATE certificate_requests 
       SET tutor_approval = $1, tutor_approved_by = $2, tutor_approved_at = CURRENT_TIMESTAMP,
           tutor_comments = $3, status = $4, updated_at = CURRENT_TIMESTAMP
       WHERE id = $5
       RETURNING *`,
        [approval, tutor_id, comments, status, requestId]
      );

      res.json(result.rows[0]);
    } catch (error) {
      console.error("Tutor action error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
);

// Approve/Reject by HOD
app.put("/api/certificate-requests/:requestId/hod-action", async (req, res) => {
  try {
    const { requestId } = req.params;
    const { action, comments, hod_id } = req.body;

    let status, approval;
    if (action === "approve") {
      status = "PENDING_ADMIN";
      approval = true;
    } else {
      status = "REJECTED";
      approval = false;
    }

    const result = await pool.query(
      `UPDATE certificate_requests 
       SET hod_approval = $1, hod_approved_by = $2, hod_approved_at = CURRENT_TIMESTAMP,
           hod_comments = $3, status = $4, updated_at = CURRENT_TIMESTAMP
       WHERE id = $5
       RETURNING *`,
      [approval, hod_id, comments, status, requestId]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error("HOD action error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Approve/Reject by Admin
app.put(
  "/api/certificate-requests/:requestId/admin-action",
  async (req, res) => {
    try {
      const { requestId } = req.params;
      const { action, comments, admin_id } = req.body;

      let status,
        approval,
        certificate_number = null;
      if (action === "approve") {
        status = "APPROVED";
        approval = true;
        certificate_number = `CERT${Date.now()}${requestId}`;
      } else {
        status = "REJECTED";
        approval = false;
      }

      const result = await pool.query(
        `UPDATE certificate_requests 
       SET admin_approval = $1, admin_approved_by = $2, admin_approved_at = CURRENT_TIMESTAMP,
           admin_comments = $3, status = $4, certificate_number = $5, updated_at = CURRENT_TIMESTAMP
       WHERE id = $6
       RETURNING *`,
        [approval, admin_id, comments, status, certificate_number, requestId]
      );

      res.json(result.rows[0]);
    } catch (error) {
      console.error("Admin action error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
);

// Get certificate details for download
app.get("/api/certificate/:requestId", async (req, res) => {
  try {
    const { requestId } = req.params;
    const result = await pool.query(
      `SELECT cr.*, u.name as student_name, u.roll_number, u.email as student_email, 
              u.department as student_department, u.year_of_study, u.phone as student_phone
       FROM certificate_requests cr
       JOIN users u ON cr.student_id = u.id
       WHERE cr.id = $1 AND cr.status = 'APPROVED'`,
      [requestId]
    );

    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ error: "Certificate not found or not approved" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Certificate fetch error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
