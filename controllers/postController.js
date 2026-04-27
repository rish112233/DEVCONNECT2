const Post = require("../models/Post");

exports.createPost = async (req, res) => {
  try {
    const { title, content } = req.body;

    await Post.create({
      title,
      content,
      author: req.user.id
    });

    res.redirect("/dashboard");
  } catch (error) {
    res.send(error.message);
  }
};

exports.getDashboard = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "name")
      .sort({ createdAt: -1 });

    res.render("dashboard", {
      posts,
      userId: req.user.id
    });
  } catch (error) {
    res.send(error.message);
  }
};

exports.editPage = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (post.author.toString() !== req.user.id) {
      return res.redirect("/dashboard");
    }

    res.render("editPost", { post });
  } catch (error) {
    res.send(error.message);
  }
};

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (post.author.toString() !== req.user.id) {
      return res.redirect("/dashboard");
    }

    await Post.findByIdAndUpdate(req.params.id, {
      title: req.body.title,
      content: req.body.content
    });

    res.redirect("/dashboard");
  } catch (error) {
    res.send(error.message);
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (post.author.toString() !== req.user.id) {
      return res.redirect("/dashboard");
    }

    await Post.findByIdAndDelete(req.params.id);

    res.redirect("/dashboard");
  } catch (error) {
    res.send(error.message);
  }
};