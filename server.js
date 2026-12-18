//1. initialise the express
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors")
const app = express();
const PORT = 5001;

//2. all our app is going to use json
app.use(express.json());
//3.connection establishment
mongoose.connect("mongodb+srv://vshalini700223_db_user:TVo5YhS4rTyB3RxG@cluster0.boki835.mongodb.net/women-support-portal")
.then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch(err => console.log(err));
// Enable cors at the server side. 
const corsOption = {
    origin: ['http://localhost:3000'],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
}
app.use(cors(corsOption));
// 4. Create Admin Schema

const adminSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: {
        type: String,
        default: "Admin"
    }
});

const Admin = mongoose.model("Admin", adminSchema, "admin");
// 5. Create Resource Schema

const resourceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
        minlength: 20
    },
    contactNumber: {
        type: String
    },
    websiteLink: {
        type: String
    },
    dateAdded: {
        type: Date,
        default: Date.now
    }
});

const Resource = mongoose.model("Resource", resourceSchema, "resources");
// 10. Health Check
app.get("/", (req, res) => {
    res.send("Women support portal runs successfully.");
});
// 16. Admin Login
app.post("/admin/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({ email: email.trim() });
         console.log("Entered email:", email);
        console.log("Admin found:", admin);
        if (!admin) {
            return res.status(404).json({ error: "Admin not found" });
        }

        if (admin.password !== password) {
            return res.status(401).json({ error: "Invalid password" });
        }

        res.json({
            message: "Admin login successful",
            admin: admin
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 11. Add Resource
// Fetch All Resources with Search and Category Filter
app.get("/resources", async (req, res) => {
    try {
        const { search, category } = req.query;

        let filter = {};

        if (search) {
            filter.title = { $regex: search, $options: "i" };
        }

        if (category) {
            filter.category = category;
        }

        const output = await Resource.find(filter);

        res.send(output);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 12. Fetch All Resources
app.get("/resources", async (req, res) => {
    try {
        const output = await Resource.find();
        res.send(output);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 13. Fetch Resource by ID
app.get("/resources/:id", async (req, res) => {
    try {
        const idd = req.params.id;

        const resource = await Resource.findById(idd);

        if (!resource) {
            return res.status(404).json({ error: "Resource not found" });
        }

        res.send(resource);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 14. Delete Resource
app.delete("/resources/:id", async (req, res) => {
    try {
        const idd = req.params.id;

        const result = await Resource.findByIdAndDelete(idd);

        if (!result) {
            return res.status(404).json({ error: "Resource not found" });
        }

        res.json({ message: "Resource deleted successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
//update resourse
// 15. Update Resource
app.put("/resources/:id", async (req, res) => {
    try {
        const idd = req.params.id;

        const result = await Resource.findByIdAndUpdate(
            idd,
            req.body,
            { new: true, runValidators: true }
        );

        if (!result) {
            return res.status(404).json({ error: "Resource not found" });
        }

        res.json({
            message: "Resource updated successfully",
            resource: result
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Get Resources by Category
app.get("/resources/category/:category", async (req, res) => {
    try {
        const category = req.params.category;

        const output = await Resource.find({
            category: category
        });

        if (output.length === 0) {
            return res.status(404).json({
                message: "No resources found in this category"
            });
        }

        res.json(output);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 9. Get Total Resource Count
app.get("/resources/count", async (req, res) => {
    try {
        const count = await Resource.countDocuments();

        res.status(200).json({
            totalResources: count
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
