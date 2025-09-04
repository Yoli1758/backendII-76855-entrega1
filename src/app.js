import express from "express";

import passport from "passport";
import hbs from "express-handlebars"
import path from "path";
import { fileURLToPath } from "url";
import { connectionMongoDB } from './config/db/db.config.js'
import { config } from './config/db/config.js'

import authRouter from "./router/auth.router.js";
import userRouter from "./router/admin.router.js";
import viewRouter from "./router/views.router.js";
import profileRouter from "./router/profile.router.js";
import adminRouter from './router/admin.router.js'
import { initPassport } from "./config/auth/passport.js";
import { User } from './models/user.model.js'
import { Cart } from "./models/car.model.js";
import { hashPassword } from './utils/crypto.js'
import Handlebars from "handlebars";
import { injectUser } from "./middleware/auth.middleware.js";
import cookieParser from "cookie-parser";
import methodOverride from 'method-override'


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname + "/public"))

app.use(cookieParser())
app.use(methodOverride('_method'))
initPassport();
app.use(passport.initialize());

app.use(injectUser);


app.engine("handlebars", hbs.engine({
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials')
}));
app.set("views", path.join(__dirname, "views"))
app.set("view engine", "handlebars");

const createAdmin = async () => {
    const exitsAdmin = await User.findOne({ email: config.adminEmail })
    if (!exitsAdmin) {
        const hash = hashPassword(config.adminPass)
        const cart = await Cart.create({ products: [] });
        await User.create({
            first_name: "Admin",
            last_name: "Principal",
            email: config.adminEmail,
            password: hash,
            age: 35,
            cart: cart._id,
            role: "admin",
        });
        console.log(`👑 Admin initial created: ${config.adminEmail}`)
    }
}



const startServer = async () => {
    try {
        const connected = await connectionMongoDB();
        if (!connected) console.warn("⚠️ MongoDB not connected");


        createAdmin();

        Handlebars.registerHelper("eq", (a, b) => a === b);

        // Routes
        app.use("/api/sessions", authRouter);
        app.use("/api/users", userRouter);
        app.use("/", viewRouter);
        app.use("/", profileRouter);
        app.use("/", adminRouter);

        app.use((req, res) => {
            res.status(404).json({ error: "Page Not Found!" });
        })
        app.listen(config.port, () => console.log(`✅ Server running on  http://localhost:${config.port}`));

    } catch (error) {
        console.error("Error connecting to MongoDB", error);

    }
}

await startServer();

