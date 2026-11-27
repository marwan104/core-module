const http = require("http");
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "users.json");

// Read users from JSON file
function readUsers(callback) {
  fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
      return callback(err);
    }

    try {
      const users = JSON.parse(data);
      callback(null, users);
    } catch (error) {
      callback(error);
    }
  });
}

// Write users to JSON file
function writeUsers(users, callback) {
  fs.writeFile(filePath, JSON.stringify(users, null, 2), callback);
}

// Send JSON response
function sendResponse(res, statusCode, message) {
  res.writeHead(statusCode);
  res.end(JSON.stringify(message));
}

const server = http.createServer((req, res) => {
  const { url, method } = req;

  res.setHeader("Content-Type", "application/json");

  // GET /
  if (url === "/" && method === "GET") {
    return sendResponse(res, 200, {
      message: "Hello world",
    });
  }

  // POST /user - Add a new user
  else if (url === "/user" && method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      let newUser;

      try {
        newUser = JSON.parse(body);
      } catch (error) {
        return sendResponse(res, 400, {
          message: "Error parsing the data",
        });
      }

      readUsers((err, users) => {
        if (err) {
          return sendResponse(res, 500, {
            message: "Error reading the file",
          });
        }

        // Check if email already exists
        const emailExists = users.some((user) => {
          return user.email === newUser.email;
        });

        if (emailExists) {
          return sendResponse(res, 409, {
            message: "Email already exists",
          });
        }

        // Generate a new ID
        const newId = Math.max(...users.map((user) => user.id || 0), 0) + 1;

        newUser.id = newId;

        // Add user to array
        users.push(newUser);

        // Save users in JSON file
        writeUsers(users, (err) => {
          if (err) {
            return sendResponse(res, 500, {
              message: "Error writing the file",
            });
          }

          return sendResponse(res, 201, {
            message: "User added successfully.",
          });
        });
      });
    });
  }

  // PATCH /user/:id - Update an existing user
  else if (url.startsWith("/user/") && method === "PATCH") {
    const userId = Number(url.split("/")[2]);

    if (!Number.isInteger(userId) || userId <= 0) {
      return sendResponse(res, 400, {
        message: "Invalid user ID",
      });
    }

    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      let updates;

      try {
        updates = JSON.parse(body);
      } catch (error) {
        return sendResponse(res, 400, {
          message: "Invalid JSON",
        });
      }

      // Only allow name, age, and email
      const allowedFields = ["name", "age", "email"];
      const updateFields = Object.keys(updates);

      if (
        updateFields.length === 0 ||
        !updateFields.every((field) => allowedFields.includes(field))
      ) {
        return sendResponse(res, 400, {
          message: "Invalid update fields",
        });
      }

      readUsers((err, users) => {
        if (err) {
          return sendResponse(res, 500, {
            message: "Error reading the file",
          });
        }

        // Find user by ID
        const user = users.find((user) => user.id === userId);

        if (!user) {
          return sendResponse(res, 404, {
            message: "User ID not found.",
          });
        }

        // Check email uniqueness if email is being updated
        if (updates.email !== undefined) {
          const emailExists = users.some((existingUser) => {
            return (
              existingUser.email === updates.email && existingUser.id !== userId
            );
          });

          if (emailExists) {
            return sendResponse(res, 409, {
              message: "Email already exists",
            });
          }
        }

        // Update only the provided properties
        if (updates.name !== undefined) {
          user.name = updates.name;
        }

        if (updates.age !== undefined) {
          user.age = updates.age;
        }

        if (updates.email !== undefined) {
          user.email = updates.email;
        }

        // Save updated users
        writeUsers(users, (err) => {
          if (err) {
            return sendResponse(res, 500, {
              message: "Error writing the file",
            });
          }

          return sendResponse(res, 200, {
            message: "User updated successfully.",
          });
        });
      });
    });
  }

  // DELETE /user/:id - Delete a user
  else if (url.startsWith("/user/") && method === "DELETE") {
    const userId = Number(url.split("/")[2]);

    if (!Number.isInteger(userId) || userId <= 0) {
      return sendResponse(res, 400, {
        message: "Invalid user ID",
      });
    }

    readUsers((err, users) => {
      if (err) {
        return sendResponse(res, 500, {
          message: "Error reading the file",
        });
      }

      // Find the user's index
      const userIndex = users.findIndex((user) => {
        return user.id === userId;
      });

      if (userIndex === -1) {
        return sendResponse(res, 404, {
          message: "User ID not found.",
        });
      }

      // Delete user from array
      users.splice(userIndex, 1);

      // Save changes
      writeUsers(users, (err) => {
        if (err) {
          return sendResponse(res, 500, {
            message: "Error writing the file",
          });
        }

        return sendResponse(res, 200, {
          message: "User deleted successfully.",
        });
      });
    });
  }

  // GET /user - Get all users
  else if (url === "/user" && method === "GET") {
    readUsers((err, users) => {
      if (err) {
        return sendResponse(res, 500, {
          message: "Error reading the file",
        });
      }

      return sendResponse(res, 200, users);
    });
  }

  // GET /user/:id - Get user by ID
  else if (url.startsWith("/user/") && method === "GET") {
    const userId = Number(url.split("/")[2]);

    if (!Number.isInteger(userId) || userId <= 0) {
      return sendResponse(res, 400, {
        message: "Invalid user ID",
      });
    }

    readUsers((err, users) => {
      if (err) {
        return sendResponse(res, 500, {
          message: "Error reading the file",
        });
      }

      const user = users.find((user) => user.id === userId);

      if (!user) {
        return sendResponse(res, 404, {
          message: "User not found.",
        });
      }

      return sendResponse(res, 200, user);
    });
  }

  // Unknown route
  else {
    return sendResponse(res, 404, {
      message: "Route not found",
    });
  }
});

server.listen(8000, () => {
  console.log("Server is running on port 8000");
});
