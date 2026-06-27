"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginValidation = void 0;
const express_validator_1 = require("express-validator");
exports.loginValidation = [
    (0, express_validator_1.body)('email')
        .notEmpty()
        .isEmail(),
    (0, express_validator_1.body)('password')
        .notEmpty()
        .isLength({ min: 6 })
];
