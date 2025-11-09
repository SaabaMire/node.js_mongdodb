const { MongoClient } = require("mongodb");
const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function run() {
  try {
    //mongodb connecting
    await client.connect();
    console.log("Connected to MongoDB");
    const db = client.db("university");
    const students = db.collection("students");

// insert one
    const result = await students.insertOne({
      name: "Farhia",
      age: 20,
      department: "Computer application",
      year: 3
    });
    console.log("Inserted one student data", result.insertedId);


    // InsertMany 
const insertMany = await students.insertMany([
  { name: "Maryama", age: 22, department: "CS", year: 3 },
  { name: "Mohamed", age: 26, department: "newtworking", year: 4 },
  { name: "Ahmed", age: 24, department: "CS", year: 2 },
  { name: "Najma", age: 25, department: "accounting", year: 2},
  { name: "Riham", age: 24, department: "nursing", year: 2 }
]);
console.log("Inserted Many studens data:", insertMany.insertedCount);


// Findall
const all_Students = await students.find().toArray();
console.log("All Students:", all_Students);
;
//  name and deparment use projection
const projection = await students
  .find({}, { projection: { name: 1, department: 1, _id: 0 } })
  .toArray();
console.log("Names + Departments:", projection);

// Update One
const update_one = await students.updateOne(
  { name: "Ahmed" },
  { $set: { name: "Suleyman" } }
);
console.log("Updated One:", update_one.modifiedCount);

const updateOne = await students.updateOne(
  { department: "nursing" },
  { $set: { department: "public admistration" } }
);
console.log("Updated One:", updateOne.modifiedCount);


// Update Many
const update_many = await students.updateMany(
  { year: 2 },
  { $set: { year:3 } }
);
console.log("Updated Many:", update_many.modifiedCount);


// Delete Many with condition
const delete_many = await students.deleteMany({ department: "CS", });
console.log("Deleted Many:", delete_many.deletedCount);

  } catch (err) {
    console.error("Error:", err);
  } finally {
    await client.close();
    console.log("Connection closed");
  }
}
run();