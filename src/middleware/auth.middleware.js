import passport from "passport";
import { config } from '../config/db/config.js'


export const requiereJwtCookie = passport.authenticate("jwt", { session: false });


export function onlyRole(...roles) {
    return (req, res, next) => {
        if (!req.user) return res.status(401).json({ error: "Unauthenticated" })
        if (!roles.includes(req.user.role)) return res.status(403).json({ error: "Unauthorized" })
        next();
    }
}

export function isAutenticatedJWT(req, res, next) {
    passport.authenticate("jwt", { session: false }, (err, user) => {
        if (err || !user) {
            return res.redirect("/login");
        }
        req.user = user;
        next();

    })(req,res,next);
}

export function injectUser(req,res,next){
    passport.authenticate("jwt",{session:false},(err,user)=>{
        if(user){
            res.locals.user = user;
            res.locals.isAdmin = user.role === "admin"
        }else{
            res.locals.user= null;
            res.locals.isAdmin=false;
        }
        next();
    })(req,res,next)
}
