import db from '../models/index.js';

export const getUsers = async (req, res) => {
    try {
        const users = await db.User.findAll();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const addUser = async (req, res) => {
    try {
        const { name, email,password } = req.body;
        const user = await db.User.create({ name, email,password });
        res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
