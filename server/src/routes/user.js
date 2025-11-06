import { Router } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../middleware/auth.js";
export const router = Router();

router.use(requireAuth);

router.get("/me", async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.userId }, select: { id: true, name: true, email: true, createdAt: true } });
  res.json(user);
});

router.put("/me", async (req, res) => {
  const { name, email, password } = req.body;
  const data = {};
  if (name) data.name = name;
  if (email) data.email = email;
  if (password) data.passwordHash = await bcrypt.hash(password, 10);
  try {
    const updated = await prisma.user.update({ where: { id: req.user.userId }, data, select: { id: true, name: true, email: true } });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ message: "Update failed" });
  }
});


