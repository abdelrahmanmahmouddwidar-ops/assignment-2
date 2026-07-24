const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());

app.post("/user", (req, res) => {

  fs.readFile("users.json", "utf8", (err, data) => {

    if (err) {
      return res.status(500).json({
        message: "Error reading file."
      });
    }

    let users = [];

    if (data.trim() !== "") {
      users = JSON.parse(data);
    }

    const newUser = {
      id: users.length + 1,
      name: req.body.name,
      age: req.body.age,
      email: req.body.email
    };

    users.push(newUser);

    fs.writeFile(
      "users.json",
      JSON.stringify(users, null, 2),
      (err) => {

        if (err) {
          return res.status(500).json({
            message: "Error saving user."
          });
        }

        res.status(201).json({
          message: "User added successfully."
        });

      }
    );

  });

});

app.patch("/user/:id", (req, res) => {

  const userId = Number(req.params.id);

  fs.readFile("users.json", "utf8", (err, data) => {

    if (err) {
      return res.status(500).json({
        message: "Error reading file."
      });
    }

    let users = JSON.parse(data);

    const user = users.find(user => user.id === userId);

    if (!user) {
      return res.json({
        message: "User ID not found."
      });
    }

    let updated = "";

    if (req.body.name !== undefined) {
      user.name = req.body.name;
      updated = "name";
    }

    if (req.body.age !== undefined) {
      user.age = req.body.age;
      updated = "age";
    }

    if (req.body.email !== undefined) {
      user.email = req.body.email;
      updated = "email";
    }

    fs.writeFile(
      "users.json",
      JSON.stringify(users, null, 2),
      (err) => {

        if (err) {
          return res.status(500).json({
            message: "Error updating user."
          });
        }

        res.json({
          message: `User ${updated} updated successfully.`
        });

      }
    );

  });

});

app.delete("/user/:id", (req, res) => {

  const userId = Number(req.params.id);


  fs.readFile("users.json", "utf8", (err, data) => {

    if (err) {
      return res.status(500).json({
        message: "Error reading file."
      });
    }


    let users = JSON.parse(data);


    const index = users.findIndex(user => user.id === userId);


    if (index === -1) {
      return res.json({
        message: "User ID not found."
      });
    }


    users.splice(index, 1);


    fs.writeFile(
      "users.json",
      JSON.stringify(users, null, 2),
      (err) => {

        if (err) {
          return res.status(500).json({
            message: "Error deleting user."
          });
        }


        res.json({
          message: "User deleted successfully."
        });

      }
    );


  });

});


app.get("/user", (req, res) => {

  fs.readFile("users.json", "utf8", (err, data) => {

    if (err) {
      return res.status(500).json({
        message: "Error reading file."
      });
    }


    const users = JSON.parse(data);


    res.json(users);

  });

});


app.get("/user/:id", (req, res) => {

  const userId = Number(req.params.id);

  fs.readFile("users.json", "utf8", (err, data) => {

    if (err) {
      return res.status(500).json({
        message: "Error reading file."
      });
    }

    const users = JSON.parse(data);

    const user = users.find(user => user.id === userId);

    if (!user) {
      return res.json({
        message: "User not found."
      });
    }

    res.json(user);

  });

});

app.listen(3000, () => {
  console.log("Server Started ");
});