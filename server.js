const express = require("express");
const multer = require("multer");
const Tesseract = require("tesseract.js");

const app = express();
const PORT = 3000;


app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// ===== SIMPLE USER STORAGE =====
let users = [];

// ===== REGISTER =====
app.post("/register", (req, res) => {
    const { username, password } = req.body;

    users.push({ username, password });

    res.send(`
        <h2>Registration Successful ✅</h2>
        <a href="login.html">Go to Login</a>
    `);
});

// ===== LOGIN =====
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        res.send(`
            <h2>Login Successful ✅</h2>
            <a href="upload.html">Go to Upload</a>
        `);
    } else {
        res.send(`
            <h2>Invalid Login ❌</h2>
            <a href="login.html">Try Again</a>
        `);
    }
});

// ===== FILE UPLOAD SETUP =====
const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

// ===== OCR FUNCTION =====
async function processOCR(filePath) {
    const result = await Tesseract.recognize(filePath, "eng");
    return result.data.text;
}

// ===== EXTRACT NAME =====
function extractName(text) {
    const lines = text.split("\n");
    return lines.find(line => line.match(/[A-Z]{3,}/)) || "Not Found";
}

// ===== EXTRACT DOB =====
function extractDOB(text) {
    const match = text.match(/\d{2}\/\d{2}\/\d{4}/);
    return match ? match[0] : "Not Found";
}

// ===== UPLOAD + OCR + MISMATCH =====
app.post("/upload", upload.fields([
    { name: "aadhaar" },
    { name: "pan" },
    { name: "passport" }
]), async (req, res) => {

    try {
        const aadhaarPath = req.files.aadhaar[0].path;
        const panPath = req.files.pan[0].path;
        const passportPath = req.files.passport[0].path;

        // OCR
        const aadhaarText = await processOCR(aadhaarPath);
        const panText = await processOCR(panPath);
        const passportText = await processOCR(passportPath);

        
        const aadhaarName = extractName(aadhaarText);
        const panName = extractName(panText);
        const passportName = extractName(passportText);

        const aadhaarDOB = extractDOB(aadhaarText);
        const panDOB = extractDOB(panText);
        const passportDOB = extractDOB(passportText);

        let mismatches = [];

        if (!(aadhaarName === panName && panName === passportName)) {
            mismatches.push("Name mismatch");
        }    

        if (!(aadhaarDOB === panDOB && panDOB === passportDOB)) {
            mismatches.push("DOB mismatch");
        }

        
        if (mismatches.length === 0) {
            res.send(`
                <h2>Verified Successfully ✅</h2>
                <p>Name: ${aadhaarName}</p>
                <p>DOB: ${aadhaarDOB}</p>
            `);
        } else {
            res.send(`
                <h2>Verification Failed ❌</h2>
                <p>${mismatches.join("<br>")}</p>
            `);
        }

    } catch (err) {
        console.error(err);
        res.send("Error processing documents");
    }
});


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});