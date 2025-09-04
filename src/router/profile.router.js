import { Router } from "express";
import {User} from "../models/user.model.js";
import { hashPassword } from '../utils/crypto.js'
import { isAutenticatedJWT } from "../middleware/auth.middleware.js";
import { requiereJwtCookie } from "../middleware/auth.middleware.js";

const router = Router();



// Mostrar perfil
router.get("/profile", requiereJwtCookie, async (req, res) => {
  const user = await User.findById(req.user._id).lean();
  res.render("profile", { user });
});

// Actualizar perfil
router.post("/profile/update", isAutenticatedJWT, async (req, res) => {
 
  const { first_name, last_name, age,password } = req.body;


  const update = { first_name, last_name,age };

  if (password && password.trim() !== "") {
    update.password = hashPassword(password); 
  }

  const userUpdate = await User.findByIdAndUpdate(req.user._id, update,{new:true});

 
req.user = {...req.user, ...userUpdate.toObject()}
   res.redirect("/");
   

});

export default router;
