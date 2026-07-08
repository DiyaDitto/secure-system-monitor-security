const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Temporary demo user
const demoUser = {
  email: "admin@example.com",
  passwordHash: bcrypt.hashSync("password123", 10),
};

const loginUser = async (email, password) => {
  // Check email
  if (email !== demoUser.email) {
    throw new Error("Invalid email or password");
  }

  // Compare password
  const isMatch = await bcrypt.compare(password, demoUser.passwordHash);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  // Generate JWT
  const token = jwt.sign(
    {
      email: demoUser.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    }
  );

  return {
    token,
    email: demoUser.email,
  };
};

module.exports = {
  loginUser,
};
