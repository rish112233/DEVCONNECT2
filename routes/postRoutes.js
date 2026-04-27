const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");

const {
  createPost,
  deletePost,
  editPage,
  updatePost
} = require("../controllers/postController");

router.post("/create", auth, createPost);
router.get("/edit/:id", auth, editPage);
router.post("/update/:id", auth, updatePost);
router.post("/delete/:id", auth, deletePost);

module.exports = router;