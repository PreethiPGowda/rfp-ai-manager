"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const env_1 = require("./common/config/env");
const app = (0, app_1.createApp)();
const { port } = env_1.config;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
