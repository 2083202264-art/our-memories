const express = require("express");
const multer  = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// 照片存储设置
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

// 上传接口
app.post("/upload", upload.single("photo"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "没收到图片" });
  res.json({ url: "/uploads/" + req.file.filename });
});

// 删除接口
app.delete("/delete-photo", (req, res) => {
  const filename = req.query.filename; // 例如 "123456789-987654321.jpg"
  if (!filename) return res.status(400).json({ error: "缺少文件名" });

  const filePath = path.join(__dirname, "uploads", filename);
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error("删除失败：", err);
      return res.status(500).json({ error: "文件删除失败" });
    }
    res.json({ success: true });
  });
});

app.listen(PORT, () => {
  console.log(`后厨启动，访问 http://localhost:${PORT}`);
});