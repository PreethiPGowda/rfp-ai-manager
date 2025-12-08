"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rfpRouter = void 0;
const express_1 = require("express");
const controller_1 = require("./controller");
exports.rfpRouter = (0, express_1.Router)();
exports.rfpRouter.post('/from-text', controller_1.createRfpFromText);
exports.rfpRouter.get('/', controller_1.listRfps);
exports.rfpRouter.get('/:id', controller_1.getRfpById);
