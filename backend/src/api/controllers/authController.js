const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config(); // Load environment variables from .env file

// Placeholder user data - replace with actual database interaction
const users = [
  {
    id: 1,
    username: 'admin',
    password: '$2a$10$C.Q/H6L0R1P2O3N4M5K8J9I1H2G3F4E5D6C7B8A9Z1Y2X3W4V5U6T7S8', // Hashed 'password123'
    role: 'admin',
  },
];

const login = async (req, res) => {
  const { username, password } = req.body;

  // Basic validation
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  // Find user (placeholder)
  const user = users.find(u => u.username === username);

    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Password comparison
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Generate JWT
  const token = jwt.sign(
    { user: { id: user.id, username: user.username, role: user.role } }, // Payload structured to match authMiddleware req.user
    process.env.JWT_SECRET,
    { expiresIn: '1h' } // Token expires in 1 hour
  );

  res.status(200).json({ message: 'Login successful', token, user: { id: user.id, username: user.username, role: user.role } });
};

const logout = (req, res) => {
  // For JWTs, logout is primarily handled client-side by removing the token.
  // On the server, we might blacklist tokens or simply send a success message.
  res.status(200).json({ message: 'Logout successful' });
};

module.exports = {
  login,
  logout,
};