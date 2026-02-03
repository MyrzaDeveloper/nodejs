import buildServer from "./app.js";
import "dotenv/config";
const server = buildServer();
const startServer = () => {
    const PORT = process.env.PORT;
    try {
        server.listen({
            port: PORT,
            host: "0.0.0.0",
        }, () => {
            console.log(`${new Date()}`);
            console.log(`Server run in: http://localhost:${PORT}`);
        });
    }
    catch (error) {
        console.log(`server in crush: ${error}`);
        process.exit(1);
    }
};
startServer();
//# sourceMappingURL=index.js.map