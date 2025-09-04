import { Router } from "express";
import { User } from "../models/user.model.js"
import { Cart } from "../models/car.model.js";
import mongoose from "mongoose";
import { requiereJwtCookie, onlyRole } from "../middleware/auth.middleware.js";


const router = Router();


router.get("/admin", requiereJwtCookie, onlyRole("admin"), async (req, res) => {
  try {


    const users = await User.find().lean();
    res.render("admin", {
      users,
      user: req.user
    })
  } catch (err) {
    res.status(500).json({ errr: "Error loading User" })
  }
})

//Eliminar usuario solo admin

router.delete("/admin/users/:id/delete", requiereJwtCookie, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid ID" })
    }

    const user = await User.findById(req.params.id);
    console.log(user.cart)
    if (user.cart) {
      await Cart.findByIdAndDelete(user.cart);
    }
    await User.findByIdAndDelete(req.params.id);
    res.redirect("/admin")
  } catch (err) {
    res.status(500).json({ error: "Error delete user" })
  }
})

router.post("/admin/users/:id/update", requiereJwtCookie, async (req, res) => {
  try {
    const { first_name, last_name, role } = req.body;

    await User.findByIdAndUpdate(req.params.id, {
      first_name,
      last_name,
      role
    });

    res.redirect("/admin");
  } catch (err) {
    res.status(500).json({ error: "Error updating user" });
  }
});

export default router;