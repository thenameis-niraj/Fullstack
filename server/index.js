const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./src/config/swagger");
const connection = require("./src/config/db.config");

const app = express();
const PORT = 3000;

(async () => {
  await connection();
})();

app.use(express.json());

// Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/user", require("./src/routes/user.route"));
app.use("/auth", require("./src/routes/auth.route"));

app.get("/", (req, res) => {
  res.send("Server is responding");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});
