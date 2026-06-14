let { MongoClient, ObjectId } = require("mongodb");
let url = process.env.MONGO_URL;
let addBooking = (obj, res) => {
    let client = new MongoClient(url);
    client.connect()
    let db = client.db("Mern");
    let collection = db.collection("events");
    collection.insertOne(obj)
        .then((result) => res.send(result))
        .catch((error) => res.send(error))
        .finally(() => client.close())
}
let getAllBooking = (res) => {
    let client = new MongoClient(url);
    client.connect()
    let db = client.db("Mern");
    let collection = db.collection("events");
    collection.find().toArray()
        .then((result) => res.send(result))
        .catch((error) => res.send(error))
        .finally(() => client.close())
}
let updateBooking = (id, data, res) => {
    let client = new MongoClient(url);
    client.connect()
    let db = client.db("Mern");
    let collection = db.collection("events");
    collection.updateOne({ _id: new ObjectId(id) }, { $set: data })
        .then((result) => res.send(result))
        .catch((error) => res.send(error))
        .finally(() => client.close())
}
let deleteBooking = (id, res) => 
{
    let client = new MongoClient(url);
    client.connect()
    let db = client.db("Mern");
    let collection = db.collection("events");
    collection.deleteOne({ _id: new ObjectId(id) })
        .then((result) => res.send(result))
        .catch((error) => res.send(error))
        .finally(() => client.close())
}

module.exports = { addBooking, getAllBooking, updateBooking, deleteBooking };
