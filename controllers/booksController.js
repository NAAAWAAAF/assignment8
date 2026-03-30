const connectDB = require('../db');

exports.createBooksCollection = async (req, res) => {
    const db = await connectDB();
    await db.createCollection("books", {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["title"],
                properties: {
                    title: {
                        bsonType: "string",
                        minLength: 1
                    }
                }
            }
        }
    });
    res.json({ ok: 1 });
};

exports.createAuthorsImplicit = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("authors").insertOne(req.body);
    res.json(result);
};

exports.createLogsCapped = async (req, res) => {
    const db = await connectDB();
    await db.createCollection("logs", { capped: true, size: 1048576 });
    res.json({ ok: 1 });
};

exports.createBooksIndex = async (req, res) => {
    const db = await connectDB();
    await db.collection("books").createIndex({ title: 1 });
    res.json({ ok: 1 });
};

exports.insertOneBook = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("books").insertOne(req.body);
    res.json(result);
};

exports.insertManyBooks = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("books").insertMany(req.body);
    res.json(result);
};

exports.insertLog = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("logs").insertOne(req.body);
    res.json(result);
};

exports.updateBookFuture = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("books").updateOne(
        { title: "Future" },
        { $set: { year: 2022 } }
    );
    res.json(result);
};

exports.findBookByTitle = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("books").findOne({ title: req.query.title });
    res.json(result);
};

exports.findBooksByYearRange = async (req, res) => {
    const db = await connectDB();
    const from = parseInt(req.query.from);
    const to = parseInt(req.query.to);
    const result = await db.collection("books").find({ year: { $gte: from, $lte: to } }).toArray();
    res.json(result);
};

exports.findBooksByGenre = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("books").find({ genres: req.query.genre }).toArray();
    res.json(result);
};

exports.skipLimitSortBooks = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("books").find().sort({ year: -1 }).skip(2).limit(3).toArray();
    res.json(result);
};

exports.findYearInteger = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("books").find({ year: { $type: "int" } }).toArray();
    res.json(result);
};

exports.excludeGenres = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("books").find({ genres: { $nin: ["Horror", "Science Fiction"] } }).toArray();
    res.json(result);
};

exports.deleteBeforeYear = async (req, res) => {
    const db = await connectDB();
    const year = parseInt(req.query.year);
    const result = await db.collection("books").deleteMany({ year: { $lt: year } });
    res.json(result);
};

exports.aggregate1 = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("books").aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $sort: { year: -1 } }
    ]).toArray();
    res.json(result);
};

exports.aggregate2 = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("books").aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $project: { title: 1, author: 1, year: 1, _id: 0 } }
    ]).toArray();
    res.json(result);
};

exports.aggregate3 = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("books").aggregate([
        { $unwind: "$genres" }
    ]).toArray();
    res.json(result);
};

exports.aggregate4 = async (req, res) => {
    const db = await connectDB();
    const result = await db.collection("books").aggregate([
        {
            $lookup: {
                from: "logs",
                localField: "_id",
                foreignField: "book_id",
                as: "book_details"
            }
        }
    ]).toArray();
    res.json(result);
};