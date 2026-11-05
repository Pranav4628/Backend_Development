const express = require("express")
const userRoute = express.Router();
const {getAllUsers, getUser, updateUser, createUser, deleteUser} = require("../controllers/userController");

userRoute.get("/", getAllUsers);
userRoute.get("/:id", getUser);
userRoute.put("/update/:id", updateUser);
userRoute.post("/create/:id", createUser);
userRoute.delete("/delete/:id", deleteUser);

module.exports = userRoute;