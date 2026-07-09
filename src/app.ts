import express from "express";
import cors from "cors";

import userRoutes from "./routes/user.routes.ts";
import authRoutes from "./routes/auth.routes.ts";
import logger from "./middlewares/logger.ts";
import auth from "./middlewares/auth.ts";
import notFound from "./middlewares/not-found.ts";
import errorHandler from "./middlewares/error-handler.ts";

const app = express();

// ✅ Глобальные middleware
app.use(cors()); // разрешает запросы с других доменов
app.use(express.json()); // позволяет читать JSON в req.body
app.use(logger); // логирует запросы

// ✅ Маршруты
app.use("/api/auth", authRoutes); // публичные auth-роуты
app.use("/api", auth); // защищает все API-роуты JWT-токеном (только /api/* которые ниже поэтому /api/auth не защищен, также будет доступен без токена /about или корневой /)
app.use("/api/users", userRoutes);

// ✅ Тестовые маршруты
app.get("/", (req, res) => {
  res.send("Home page <br/> server is running");
});
app.post("/", express.json(), (req, res) => {
  // в запросе может быть много функций, поэтому для примера добавляем express.json()  для обработки JSON в теле запроса
  // на самом деле она у нас выполняется глобально в app.use(express.json()); и поэтому здесь не нужна, но для примера оставим
  const title = req.body?.title;
  res.json({ title });
});

app.get("/:id", (req, res) => {
  res.send(
    `API is <b>running</b> 🚀 <br/>
     <h2>Request Headers</h2>
     <pre>${JSON.stringify(req.headers, null, 2)}</pre>
    <h2>Request body</h2>
    <pre>${JSON.stringify(req.body, null, 2)}</pre>
    <h2>Request query</h2>
    <pre>${JSON.stringify(req.query, null, 2)}</pre>
    <h2>Request params</h2>
    <pre>${JSON.stringify(req.params, null, 2)}</pre>
    </h2>Request method</h2>
    <pre>${JSON.stringify(req.method, null, 2)}</pre>
    <h2>Request originalUrl</h2>
    <pre>${JSON.stringify(req.originalUrl, null, 2)}</pre>
    <h2>Request URL</h2>
    <pre>${JSON.stringify(req.url, null, 2)}</pre>
    <h2>Request path</h2>
    <pre>${JSON.stringify(req.path, null, 2)}</pre>
    <h2>Request protocol</h2>
    <pre>${JSON.stringify(req.protocol, null, 2)}</pre>
    <h2>Request hostname</h2>
    <pre>${JSON.stringify(req.hostname, null, 2)}</pre>
    <h2>Request IP</h2>
    <pre>${JSON.stringify(req.ip, null, 2)}</pre>    
    <h2>Request secure</h2>
    <pre>${JSON.stringify(req.secure, null, 2)}</pre>
    <h2>Request xhr</h2>
    <pre>${JSON.stringify(req.xhr, null, 2)}</pre>
    `,
  );
});

// ✅ Обработчик 404 (после всех роутов)
app.use(notFound);

// ✅ Глобальный обработчик ошибок (регистрируется последним)
app.use(errorHandler);

export default app;
