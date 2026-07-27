  const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.method === "POST" && req.url === "/user") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            const userData = JSON.parse(body);

            fs.readFile("users.json", "utf8", (err, data) => {

                if (err) {
                    res.writeHead(500);
                    return res.end(JSON.stringify({
                        message: "Error reading file."
                    }));
                }

                let users = [];

                if (data.trim() !== "") {
                    users = JSON.parse(data);
                }

                const newUser = {
                    id: users.length + 1,
                    name: userData.name,
                    age: userData.age,
                    email: userData.email
                };

                users.push(newUser);

                fs.writeFile(
                    "users.json",
                    JSON.stringify(users, null, 2),
                    (err) => {

                        if (err) {
                            res.writeHead(500);
                            return res.end(JSON.stringify({
                                message: "Error saving user."
                            }));
                        }

                        res.writeHead(201);
                        res.end(JSON.stringify({
                            message: "User added successfully."
                        }));

                    }
                );

            });

        });

    }

    else if (req.method === "GET" && req.url === "/user") {

        fs.readFile("users.json", "utf8", (err, data) => {

            if (err) {
                res.writeHead(500);
                return res.end(JSON.stringify({
                    message: "Error reading file."
                }));
            }

            res.end(data);

        });

    }

    else if (req.method === "GET" && req.url.startsWith("/user/")) {

        const id = Number(req.url.split("/")[2]);

        fs.readFile("users.json", "utf8", (err, data) => {

            if (err) {
                res.writeHead(500);
                return res.end(JSON.stringify({
                    message: "Error reading file."
                }));
            }

            const users = JSON.parse(data);

            const user = users.find(item => item.id === id);

            if (!user) {
                return res.end(JSON.stringify({
                    message: "User not found."
                }));
            }

            res.end(JSON.stringify(user));

        });

    }
        else if (req.method === "PATCH" && req.url.startsWith("/user/")) {

        const id = Number(req.url.split("/")[2]);
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            const newData = JSON.parse(body);

            fs.readFile("users.json", "utf8", (err, data) => {

                if (err) {
                    res.writeHead(500);
                    return res.end(JSON.stringify({
                        message: "Error reading file."
                    }));
                }

                let users = JSON.parse(data);

                const user = users.find(item => item.id === id);

                if (!user) {
                    return res.end(JSON.stringify({
                        message: "User ID not found."
                    }));
                }

                let updated = "";

                if (newData.name !== undefined) {
                    user.name = newData.name;
                    updated = "name";
                }

                if (newData.age !== undefined) {
                    user.age = newData.age;
                    updated = "age";
                }

                if (newData.email !== undefined) {
                    user.email = newData.email;
                    updated = "email";
                }

                fs.writeFile(
                    "users.json",
                    JSON.stringify(users, null, 2),
                    err => {

                        if (err) {
                            res.writeHead(500);
                            return res.end(JSON.stringify({
                                message: "Error updating user."
                            }));
                        }

                        res.end(JSON.stringify({
                            message: `User ${updated} updated successfully.`
                        }));

                    }
                );

            });

        });

    }

    else if (req.method === "DELETE" && req.url.startsWith("/user/")) {

        const id = Number(req.url.split("/")[2]);

        fs.readFile("users.json", "utf8", (err, data) => {

            if (err) {
                res.writeHead(500);
                return res.end(JSON.stringify({
                    message: "Error reading file."
                }));
            }

            let users = JSON.parse(data);

            const index = users.findIndex(item => item.id === id);

            if (index === -1) {
                return res.end(JSON.stringify({
                    message: "User ID not found."
                }));
            }

            users.splice(index, 1);

            fs.writeFile(
                "users.json",
                JSON.stringify(users, null, 2),
                err => {

                    if (err) {
                        res.writeHead(500);
                        return res.end(JSON.stringify({
                            message: "Error deleting user."
                        }));
                    }

                    res.end(JSON.stringify({
                        message: "User deleted successfully."
                    }));

                }
            );

        });

    }

    else {
        res.writeHead(404);

        res.end(JSON.stringify({
            message: "Route not found."
        }));
    }

});

server.listen(3000, () => {
    console.log("Server Started");
});
