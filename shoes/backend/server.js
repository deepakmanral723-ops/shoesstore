const mongoose = require("mongoose")  //connect all packages
require("dotenv").config()
const cors = require("cors")         //connect all packages
const express = require("express")  //connect all packages
const multer = require("multer")
const { v2: cloudinary } = require("cloudinary")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const path = require("path")
const fs = require("fs")

const key = process.env.JWT_SECRET
const mongoUri = process.env.MONGODB_URI
const port = process.env.PORT || 9000
const frontendDist = path.resolve(__dirname, "../frontend/dist")
const uploadDir = path.resolve(__dirname, "../frontend/public/uploads")
const cloudinaryConfig = {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
}
cloudinary.config(cloudinaryConfig)

const app = express()                      // make an app variable to connect express and cors
app.use(cors({
    origin: ["https://shoesstore-pink.vercel.app", "http://localhost:5173"],
    credentials: true
}))
app.use(express.json())                  // convert into json 

if (!key) {
    console.error("JWT_SECRET is required")
    process.exit(1)
}
if (!mongoUri) {
    console.error("MONGODB_URI is required")
    process.exit(1)
}
if (!cloudinaryConfig.cloud_name || !cloudinaryConfig.api_key || !cloudinaryConfig.api_secret) {
    console.error("CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET are required")
    process.exit(1)
}

mongoose.connect(mongoUri)
    .then(() => console.log("database connected"))      // then mean code running perfectly
    .catch((err) => {
        console.error("database connection failed", err)
        process.exit(1)
    })


const Register = mongoose.Schema(
    {
        Firstname: String,
        Lastname: String,
        Email: String,
        Password: String,
        UserType: String

    }
)
const Registermodel = mongoose.model("Registers", Register, "Registers")

app.post("/api/register", async (req, res) => {
    const { firstname, lastname, email, password } = req.body || {}

    if (![firstname, lastname, email, password].every(
        (value) => typeof value === "string" && value.trim()
    )) {
        return res.status(400).json({ statuscode: 0, msg: "all fields are required" })
    }

    const normalizedEmail = email.trim()
    const existingUser = await Registermodel.findOne({ Email: normalizedEmail })
    if (existingUser) {
        return res.status(409).json({ statuscode: 2, msg: "email already used" })
    }

    const hash = await bcrypt.hash(password, 10)
    await Registermodel.create({
        Firstname: firstname.trim(),
        Lastname: lastname.trim(),
        Email: normalizedEmail,
        Password: hash,
        UserType: "User"
    })

    return res.status(201).json({ statuscode: 1, msg: "registered" })
})
app.get("/api/alluser", async (req, res) => {
    const result = await Registermodel.find()
    if (result) {
        res.send({ statuscode: 1, msg: "all register user", data: result })
    }
    else {
        res.send({ statuscode: 0, msg: "error in all user" })
    }
})

app.post("/api/login", async (req, res) => {



    const result = await Registermodel.findOne({ Email: req.body.email })
    if (!result) {
        return res.status(401).send({ statuscode: 0, msg: "user not found" })
    }
    const cpass = bcrypt.compareSync(req.body.pass || req.body.password, result.Password)
    if (cpass == true) {
        let token = jwt.sign({
            id: result._id, email: result.Email, utype: result.UserType
        }, key, { expiresIn: "1h" })
        res.send({ statuscode: 1, msg: "successfully login", data: result, jwttoken: token })
    }
    else {
        res.status(401).send({ statuscode: 0, msg: "password error" })
    }
})



const Contact = mongoose.Schema({
    Name: String,
    Email: String,
    Phone: String,
    Subject: String,
    Message: String
})
const Contactmodel = mongoose.model("Contacts", Contact, "Contacts")
app.post("/api/contactus", async (req, res) => {
    const result = await Contactmodel({
        Name: req.body.name,
        Email: req.body.Email,
        Phone: req.body.phone,
        Subject: req.body.subject,
    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "form submitted" })
        }
        else {
            res.send({ statuscode: 0, msg: "form error" })
        }
    }

})



const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith("image/")) return cb(new Error("Only image files are allowed"))
        cb(null, true)
    }
})
const uploadImage = (file, folder) => new Promise((resolve, reject) => {
    if (!file) return reject(new Error("An image file is required"))
    const stream = cloudinary.uploader.upload_stream({ folder, resource_type: "image" }, (error, result) => {
        if (error) return reject(error)
        resolve(result.secure_url)
    })
    stream.end(file.buffer)
})

const Categorys = mongoose.Schema({

    Category: String,
    Cateimg: String

})
const Categorymodel = mongoose.model("Category", Categorys, "Category")
app.post("/api/category", upload.single("pic"), async (req, res) => {
    const imageUrl = await uploadImage(req.file, "shoesstore/categories")
    const result = await Categorymodel({
        Category: req.body.category,
        Cateimg: imageUrl

    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "upload" })
        }
        else {
            res.send({ statuscode: 0, msg: "upload error" })
        }

    }
})
app.get("/api/getcategory", async (req, res) => {

    const result = await Categorymodel.find()
    if (result) {
        res.send({ statuscode: 1, data: result, msg: "category get" })
    }
    else {
        res.send({ statuscode: 0, msg: "error" })
    }
})


const Brands = mongoose.Schema({
    Category: String,
    Brand: String,
    Brandimg: String
})
const Brandmodel = mongoose.model("Brand", Brands, "Brand")
app.post("/api/branded", upload.single("pic"), async (req, res) => {
    const imageUrl = await uploadImage(req.file, "shoesstore/brands")
    const result = await Brandmodel({
        Category: req.body.category,
        Brand: req.body.brand,
        Brandimg: imageUrl
    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "brand model update" })
        }
        else {
            res.send({ statuscode: 0, msg: "error in brand" })
        }
    }

})
app.get("/api/getbrand/:id", async (req, res) => {
    const result = await Brandmodel.find({ Category: req.params.id })

    if (result.length > 0) {
        return res.send({ statuscode: 1, data: result })
    }
    return res.send({ statuscode: 0 })
})



const Products = mongoose.Schema({
    Name: String,
    Category: String,
    Brand: String,
    Description: String,
    Productimg: String,
    Price: Number,
    Saleprice: Number
})
const Productmodel = mongoose.model("Product", Products, "Product")

app.post("/api/prices", upload.single("pic"), async (req, res) => {
    const imageUrl = await uploadImage(req.file, "shoesstore/products")
    const result = await Productmodel({
        Name: req.body.productname,
        Category: req.body.cat,
        Brand: req.body.brand,
        Description: req.body.description,
        Productimg: imageUrl,
        Price: req.body.price,
        Saleprice: req.body.saleprice,
        Quantity: req.body.qty
    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "Product saved successfully" })
        }
        else {
            res.send({ statuscode: 0, msg: "error in price " })
        }
    }
})

app.get("/api/getproduct", async (req, res) => {
    const result = await Productmodel.find()
    if (result) {
        res.send({ statuscode: 1, data: result, msg: "products get" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in get products" })
    }
})
app.get("/api/getbybrand/:id", async (req, res) => {
    const result = await Productmodel.find({ Brand: req.params.id })

    if (result) {
        return res.send({ statuscode: 1, data: result })
    }
    return res.send({ statuscode: 0 })
})
app.get("/api/buynow/:id", async (req, res) => {
    const result = await Productmodel.find({ _id: req.params.id })
    if (result) {
        res.send({ statuscode: 1, msg: "buynow success", data: result })
    }
    else {
        res.send({ statuscode: 0, msg: "buy now error" })
    }
})

app.get("/api/categoryproduct/:id", async (req, res) => {
    const result = await Productmodel.find()
    if (result) {
        res.send({ statuscode: 1, data: result, msg: "products get" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in get products" })
    }
})

const Cart = mongoose.Schema({

    Productname: String,
    Productimage: String,
    Price: String,
    quantity: String,
    Userid: String
})

const Cartmodel = mongoose.model("Carts", Cart, "Carts")
app.post("/api/cart", upload.none(), async (req, res) => {
    const result = await Cartmodel({
        Productname: req.body.proname,
        Productimage: req.body.pic,
        Price: req.body.price,
        quantity: req.body.qty,
        Userid: req.body.userid

    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "Products added" })
        }
        else {
            res.send({ statuscode: 0, msg: "error in cart " })
        }
    }
})
app.get("/api/checkout/:id", async (req, res) => {
    const result = await Cartmodel.find({ Userid: req.params.id })
    if (result) {
        res.send({ statuscode: 1, msg: "checkout complete", data: result })
    }
    else {
        res.send({ statuscode: 0, msg: "error in checkout" })
    }
})
app.put("/api/updqty/:id", async (req, res) => {
    const result = await Cartmodel.updateOne({ _id: req.params.id }, { $set: { quantity: req.body.new } })
    if (result.modifiedCount > 0) {
        res.send({ statuscode: 1, msg: "qty update" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in update qty" })
    }
})

app.delete("/api/delete/:id", async (req, res) => {
    const result = await Cartmodel.deleteOne({ _id: req.params.id })
    if (result.deletedCount > 0) {
        res.send({ statuscode: 1, msg: "item removed" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in delete" })
    }
})
app.delete("/api/clearcart/:id", async (req, res) => {
    const result = await Cartmodel.deleteMany({ Userid: req.params.id })
    if (result.deletedCount > 0) {
        res.send({ statuscode: 1, msg: "cart clear" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in clear cart" })
    }
})

const Wish = mongoose.Schema({
    Pname: String,
    Pimage: String,
    Rate: String,
    Userid: String
})
const Wishlist = mongoose.model("wishs", Wish, "Wishs")

app.post("/api/wishlist", upload.single("pic"), async (req, res) => {
    const result = await Wishlist({
        Pname: req.body.pname,
        Pimage: req.body.pic,
        Rate: req.body.rate,
        Userid: req.body.userid
    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: " add to wishlist" })
        }
        else {
            res.send({
                statuscode: 0, msg: "error in wishlist"
            })
        }
    }
})
app.get("/api/getwish/:id", async (req, res) => {
    const result = await Wishlist.find({ Userid: req.params.id })
    if (result) {
        res.send({ statuscode: 1, msg: " get wishlist", data: result })
    }
    else {
        res.send({
            statuscode: 0, msg: "error in wishlist"
        })
    }
})
app.delete("/api/removeitem/:id", async (req, res) => {
    const result = await Wishlist.deleteOne({ _id: req.params.id })
    if (result.deletedCount > 0) {
        res.send({ statuscode: 1, msg: "item remove from wishlist" })
    }
    else {
        res.send({ statuscode: 0, msg: " error in wishlist" })
    }
})

const Detail = mongoose.Schema({
    Firstname: String,
    Lastname: String,
    Email: String,
    Phone: String,
    Street: String,
    City: String,
    State: String,
    Code: String,
    Country: String,
    Userid: String,
    Payment: String,
    Date: String,
    Total: Number,
    Order: [{ Pname: String, Price: String, Pimg: String, Quantity: String }]

})
const Detailmodel = mongoose.model("Details", Detail, "Details")

app.post("/api/detail", upload.single("pic"), async (req, res) => {

    const result = await Detailmodel({

        Firstname: req.body.firstname,
        Lastname: req.body.lastname,
        Email: req.body.email,
        Phone: req.body.phone,
        Street: req.body.street,
        City: req.body.city,
        State: req.body.state,
        Code: req.body.code,
        Country: req.body.country,
        Userid: req.body.userid,
        Payment: req.body.payment,
        Date: new Date().toLocaleDateString('en-In', { day: 'numeric', month: 'long', year: 'numeric', }),
        Total: req.body.totalamount,
        Order: JSON.parse(req.body.order)

    })

    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "data store successfully" })
        }
        else {
            res.send({ statuscode: 0, msg: "error in detailmodel" })
        }
    }

})
app.get("/api/orderlist/:id", async (req, res) => {
    const result = await Detailmodel.find({ Userid: req.params.id })
    if (result) {
        res.send({ statuscode: 1, msg: "check order list", data: result })
    }
    else {
        res.send({ statuscode: 0, msg: "errror in orderlist" })
    }
})

app.get("/api/allorder", async (req, res) => {
    const result = await Detailmodel.find()
    if (result) {
        res.send({ statuscode: 1, msg: "alll order", data: result })
    }
    else {
        res.send({
            statuscode: 0, msg: "error in all order"
        })
    }
})

app.delete("/api/orderdelete/:id", async (req, res) => {
    const result = await Detailmodel.deleteOne({ _id: req.params.id })
    if (result.deletedCount > 0) {
        res.send({ statuscode: 1, msg: "delete" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in detail delete" })
    }

})

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" })
})

app.use("/uploads", (req, res, next) => {
    // Keep old database filenames working and redirect encoded Cloudinary URLs.
    let imagePath
    try { imagePath = decodeURIComponent(req.path.slice(1)) } catch { return res.sendStatus(400) }
    if (imagePath.startsWith("https://") && new URL(imagePath).hostname.endsWith(".cloudinary.com")) {
        return res.redirect(302, imagePath)
    }
    return next()
}, express.static(uploadDir))

if (fs.existsSync(frontendDist)) {
    app.use(express.static(frontendDist))
    app.use((req, res, next) => {
        if (req.method !== "GET" || req.path.startsWith("/api/") || req.path.startsWith("/uploads/")) {
            return next()
        }
        res.sendFile(path.join(frontendDist, "index.html"))
    })
}

app.listen(port, () => {
    console.log(`server is running on port ${port}`)
})

// clear cart api
//pid model to find products
