let defaultDb = [];
try {
  defaultDb = require("../data.json");
} catch (e) {
  defaultDb = [];
}

function normalizeText(str) {
  return String(str || "")
    .trim()
    .toLowerCase()
    .replace(/_{2,}/g, "___")
    .replace(/\s+/g, " ");
}

function tokenSimilarity(a, b) {
  const setA = new Set(normalizeText(a).split(/[^a-z0-9\u00C0-\u1EF9]+/).filter(Boolean));
  const setB = new Set(normalizeText(b).split(/[^a-z0-9\u00C0-\u1EF9]+/).filter(Boolean));
  if (setA.size === 0 || setB.size === 0) return 0;
  let hit = 0;
  for (const w of setA) if (setB.has(w)) hit++;
  return hit / (setA.size + setB.size - hit);
}

function matchStringScore(queryStr, dbStr) {
  const q = normalizeText(queryStr);
  const d = normalizeText(dbStr);
  if (!q || !d) return 0;
  if (q === d) return 100;

  const dParts = d.split("|").map(p => p.trim()).filter(Boolean);
  const qParts = q.split("|").map(p => p.trim()).filter(Boolean);
  for (const qp of qParts) {
    if (dParts.includes(qp) && qp.length > 3) return 90;
  }

  if (d.includes(q) || q.includes(d)) {
    const ratio = Math.min(q.length, d.length) / Math.max(q.length, d.length);
    if (ratio > 0.45) return Math.round(70 + ratio * 20);
  }
  return Math.round(tokenSimilarity(q, d) * 80);
}

function findBestAnswer(question, db) {
  const letters = ["A", "B", "C", "D"];
  let best = { letter: "?", score: 0 };

  for (const entry of db) {
    const stemAsDetail = matchStringScore(question.stem, entry.detail);
    const stemAsTerm = matchStringScore(question.stem, entry.term);

    question.options.forEach((opt, idx) => {
      if (stemAsDetail >= 55) {
        const optAsTerm = matchStringScore(opt, entry.term);
        if (optAsTerm >= 55) {
          const total = (stemAsDetail + optAsTerm) / 2;
          if (total > best.score) best = { letter: letters[idx], score: total };
        }
      }
      if (stemAsTerm >= 55) {
        const optAsDetail = matchStringScore(opt, entry.detail);
        if (optAsDetail >= 55) {
          const total = (stemAsTerm + optAsDetail) / 2;
          if (total > best.score) best = { letter: letters[idx], score: total };
        }
      }
    });
  }
  return best.letter;
}

module.exports = async (req, res) => {
  // Cho phép gọi API từ mọi domain / script bên ngoài (CORS)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Chỉ hỗ trợ phương thức POST" });
  }

  try {
    let body = req.body;
    if (typeof body === "string") {
      body = JSON.parse(body);
    }

    // Hỗ trợ gửi thẳng mảng câu hỏi [...] HOẶC object { "quiz": [...], "db": [...] }
    const quiz = Array.isArray(body) ? body : body?.quiz;
    const db = Array.isArray(body?.db) && body.db.length > 0 ? body.db : defaultDb;

    if (!Array.isArray(quiz) || quiz.length === 0) {
      return res.status(400).json({
        error: "Dữ liệu đầu vào phải là mảng câu hỏi [{ stem, options: [A,B,C,D] }]"
      });
    }

    if (!Array.isArray(db) || db.length === 0) {
      return res.status(400).json({
        error: "Kho dữ liệu (data.json hoặc trường db) đang trống"
      });
    }

    for (let i = 0; i < quiz.length; i++) {
      const q = quiz[i];
      if (!q || !q.stem || !Array.isArray(q.options) || q.options.length !== 4) {
        return res.status(400).json({
          error: `Câu số ${i + 1} sai cấu trúc: cần có 'stem' và đúng 4 'options'`
        });
      }
    }

    const answers = quiz.map(q => findBestAnswer(q, db));
    return res.status(200).json(answers);
  } catch (err) {
    return res.status(400).json({ error: "JSON không hợp lệ: " + err.message });
  }
};
