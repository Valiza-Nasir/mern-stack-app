import express from "express";
import mongoose from "mongoose";
import userModel from "./model/userModel.js";

const app = express();

app.set("view engine", "ejs");

app.use(express.static("public"));

app.use(express.urlencoded({ extended: true }));

await mongoose
  .connect(
    "mongodb+srv://Valiza:Valiza%40123@cluster0.zkfgxan.mongodb.net/create_user?appName=Cluster0",
  )
  .then(() => console.log("Connected!"));

app.get("/", async (req, res) => {
  const getUserData = await userModel.find();

  console.log("userData", getUserData);
  res.render("List", { data: getUserData });
});

app.get("/create", (req, res) => {
  res.render("CreateList");
});
app.post("/create", async (req, res) => {
  const { name, description } = req.body;

  const postData = await userModel.create(req.body);

  res.redirect("/");
});

app.get("/delete/:id", async (req, res) => {
  await userModel.findByIdAndDelete(req.params.id);
  res.redirect("/");
});

app.get("/update/:id", async (req, res) => {
  const findData = await userModel.findById(req.params.id);
  res.render("UpdateList", { data: findData });
});

app.post("/update/:id", async (req, res) => {
  await userModel.findByIdAndUpdate(req.params.id, { ...req.body });
  res.redirect("/");
});
app.listen(3001);
