const express = require("express");

const {
    createBlog,
    getAllBlogs,
    getBlogById,
    updateBlog,
    deleteBlog
} = require("../controllers/blogController");

const router = express.Router();

router.route("/")
    .post(createBlog)
    .get(getAllBlogs);

router.route("/:id")
    .get(getBlogById)
    .put(updateBlog)
    .delete(deleteBlog);

module.exports = router;