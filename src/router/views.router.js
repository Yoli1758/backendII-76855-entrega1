import { Router } from "express";
import passport from "passport";
const router = Router();

function tryGetUser(req, res, next) {


  passport.authenticate("jwt", { session: false }, (err, user) => {
    if (user) {
      
      res.locals.user = user;
      res.locals.isAdmin = user.role === "admin";
      res.locals.isGenericAdmin = user.first_name === "Admin"
    }
    next();
  })(req, res, next);
}

router.get("/", tryGetUser, (req, res) => {

  res.render("home", {


  });
});

router.get("/products", tryGetUser, (req, res) => {
  res.render("products");
});


router.get("/login", (req, res) => {
  res.render("login");
});

router.get("/register", (req, res) => {
  res.render("register");
});


router.get("/failregister", (req, res) => {
  res.render("failregister");
});



export default router;