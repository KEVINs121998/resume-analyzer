import User from "../models/User.js";
import { signToken } from "../utils/token.js";

const authCookieBaseOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/",
};
const authCookieOptions = {
  ...authCookieBaseOptions,
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

function sendAuthenticatedUser(res, status, user) {
  res.cookie("token", signToken(user._id), authCookieOptions);
  return res.status(status).json({
    _id: user._id,
    name: user.name,
    email: user.email,
  });
}

// POST /api/auth/register
export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(409).json({ message: "Email already registered" });
  }
  const user = await User.create({ name, email, password });
  return sendAuthenticatedUser(res, 201, user);
}

// POST /api/auth/login
export async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  return sendAuthenticatedUser(res, 200, user);
}

// POST /api/auth/logout
export function logout(req, res) {
  res.clearCookie("token", authCookieBaseOptions);
  return res.json({ message: "Logged out" });
}

// GET /api/auth/me
export async function me(req, res) {
  return res.json(req.user);
}
