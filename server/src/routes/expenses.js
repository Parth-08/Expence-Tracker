import { Router } from "express";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../middleware/auth.js";
export const router = Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  const expenses = await prisma.expense.findMany({
    where: { userId: req.user.userId },
    orderBy: { date: "desc" }
  });
  res.json(expenses);
});

router.post("/", async (req, res) => {
  const { amount, category, note, date } = req.body;
  if (amount == null || !date) return res.status(400).json({ message: "Missing fields" });
  const created = await prisma.expense.create({
    data: { userId: req.user.userId, amount: Number(amount), category: category || "Other", note: note || "", date: new Date(date) }
  });
  res.status(201).json(created);
});

router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { amount, category, note, date } = req.body;
  try {
    const updated = await prisma.expense.update({
      where: { id_userId: { id, userId: req.user.userId } },
      data: {
        amount: amount != null ? Number(amount) : undefined,
        category: category ?? undefined,
        note: note ?? undefined,
        date: date ? new Date(date) : undefined
      }
    });
    res.json(updated);
  } catch (e) {
    res.status(404).json({ message: "Expense not found" });
  }
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    await prisma.expense.delete({ where: { id_userId: { id, userId: req.user.userId } } });
    res.status(204).end();
  } catch (e) {
    res.status(404).json({ message: "Expense not found" });
  }
});


