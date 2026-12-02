import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);
import express from 'express';
const app = express();
import {connectDB} from './db.js';


app.use(express.json());

import {
 handleGetAll,
 handleGetOne,
 handleCreate,
 handleUpdate,
 handleDelete,
} from "./controllers/listingController.js";

app.get("/", (req, res) => {
    res.send("Welcome to ebd bn'b");
});

app.get("/api/listings", handleGetAll);
app.get("/api/listings/:id", handleGetOne);
app.post("/api/listings", handleCreate);
app.put("/api/listings/:id", handleUpdate);
app.delete("/api/listings/:id", handleDelete);

await connectDB();

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
