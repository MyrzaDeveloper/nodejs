import express from "express";
import globalRoutes from "./routes/index.js";
const buildServer = () => {
    const server = express();
    server.use(express.json());
    server.get("/", (req, res) => {
        res.status(200).json({
            message: "express",
        });
    });
    server.use("/api/v1", globalRoutes);
    return server;
};
export default buildServer;
//# sourceMappingURL=app.js.map