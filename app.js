const express = require("express");

const app = express();

app.use(express.json());

const blogRoutes = require("./routes/blogRoutes");

app.use("/api/blogs", blogRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});