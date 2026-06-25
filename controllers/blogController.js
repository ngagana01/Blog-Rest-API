const blogs = require("../data/blogs");

// Create Blog
exports.createBlog = (req, res) => {
    const { title, content, author } = req.body;

    if (!title || !content || !author) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const blog = {
        id: Date.now().toString(),
        title,
        content,
        author
    };

    blogs.push(blog);

    res.status(201).json({
        success: true,
        blog
    });
};

// Get All Blogs
exports.getAllBlogs = (req, res) => {
    res.status(200).json({
        success: true,
        count: blogs.length,
        blogs
    });
};

// Get Single Blog
exports.getBlogById = (req, res) => {
    const blog = blogs.find(
        (b) => b.id === req.params.id
    );

    if (!blog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found"
        });
    }

    res.status(200).json({
        success: true,
        blog
    });
};

// Update Blog
exports.updateBlog = (req, res) => {
    const blog = blogs.find(
        (b) => b.id === req.params.id
    );

    if (!blog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found"
        });
    }

    blog.title = req.body.title || blog.title;
    blog.content = req.body.content || blog.content;
    blog.author = req.body.author || blog.author;

    res.status(200).json({
        success: true,
        message: "Blog updated",
        blog
    });
};

// Delete Blog
exports.deleteBlog = (req, res) => {
    const index = blogs.findIndex(
        (b) => b.id === req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Blog not found"
        });
    }

    blogs.splice(index, 1);

    res.status(200).json({
        success: true,
        message: "Blog deleted successfully"
    });
};