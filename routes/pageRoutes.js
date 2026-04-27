const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const auth = require("../middlewares/authMiddleware");

const { getDashboard } = require("../controllers/postController");

const redirectIfLoggedIn = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) return next();

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    return res.redirect("/dashboard");
  } catch (error) {
    next();
  }
};

router.get("/", (req, res) => {
  res.redirect("/login");
});

router.get("/login", redirectIfLoggedIn, (req, res) => {
  res.render("login");
});

router.get("/register", redirectIfLoggedIn, (req, res) => {
  res.render("register");
});

router.get("/dashboard", auth, getDashboard);

module.exports = router;