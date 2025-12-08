"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRouter = void 0;
const express_1 = require("express");
const routes_1 = require("../rfp/routes");
const route_1 = require("./../vendor/route");
exports.apiRouter = (0, express_1.Router)();
exports.apiRouter.use('/rfps', routes_1.rfpRouter);
exports.apiRouter.use('/vendors', route_1.vendorRouter);
