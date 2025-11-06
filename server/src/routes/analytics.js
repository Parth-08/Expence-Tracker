import { Router } from "express";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../middleware/auth.js";
export const router = Router();

router.use(requireAuth);

router.get("/summary", async (req, res) => {
  const userId = req.user.userId;
  const [total, byCategory, byMonth] = await Promise.all([
    prisma.expense.aggregate({ _sum: { amount: true }, where: { userId } }),
    prisma.expense.groupBy({ by: ["category"], where: { userId }, _sum: { amount: true } }),
    prisma.$queryRaw`SELECT to_char("date", 'YYYY-MM') as month, SUM("amount") as total FROM "Expense" WHERE "userId" = ${userId} GROUP BY month ORDER BY month DESC LIMIT 12;`
  ]);

  res.json({
    total: total._sum.amount || 0,
    byCategory: byCategory.map(x => ({ category: x.category, total: Number(x._sum.amount || 0) })),
    byMonth: byMonth.map(row => ({ month: row.month, total: Number(row.total) }))
  });
});


