import { Router } from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
import { config } from '../config/db/config.js'


const router = Router();

// Registro
router.post(
    "/register",
    passport.authenticate("register", { failureRedirect: "/failregister", session: false }), (req, res) => {
        res.redirect("/login?success=1");
    });


router.post("/login", (req, res, next) => {


    passport.authenticate("login", { session: false }, (err, user, info) => {

        if (err) return next(err);

        if (!user) return res.redirect("/login?error=1");

        req.login(user, { session: false }, (err2) => {
            if (err2) return next(err2);

            const payload = {
                sub: String(user._id),
                first_name: user.first_name,
                email: user.email,
                role: user.role
            };
            const token = jwt.sign(payload, config.jwt.secret, { expiresIn: config.jwt.expires });

            res.cookie("access_token", token, { httpOnly: true, secure: false, sameSite: "strict" });
            res.redirect("/");
        });
    })(req, res, next)

});

router.get("/current", passport.authenticate("current", { session: false }), (req, res) => {
    res.json({ user: req.user });
});
// Logout
router.get("/logout", (req, res) => {

    res.clearCookie("access_token");
    return res.redirect("/");

});

export default router;