"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vendorRouter = void 0;
const express_1 = require("express");
exports.vendorRouter = (0, express_1.Router)();
exports.vendorRouter.get('/', (_req, res) => {
    res.json({ message: 'List of vendors' });
});
