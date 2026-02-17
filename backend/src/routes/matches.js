import { Router } from "express";

export const matchrouter = Router();

matchrouter.get("/", (req, res) => {
    res.status(200).json({ message: "Match List" });
});