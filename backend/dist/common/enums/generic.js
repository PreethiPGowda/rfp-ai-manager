"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QUERY_LIMITS = exports.Role = void 0;
var Role;
(function (Role) {
    Role["System"] = "system";
    Role["User"] = "user";
})(Role || (exports.Role = Role = {}));
var QUERY_LIMITS;
(function (QUERY_LIMITS) {
    QUERY_LIMITS[QUERY_LIMITS["MAX_LINE_ITEMS"] = 100] = "MAX_LINE_ITEMS";
    QUERY_LIMITS[QUERY_LIMITS["MAX_VENDORS"] = 50] = "MAX_VENDORS";
})(QUERY_LIMITS || (exports.QUERY_LIMITS = QUERY_LIMITS = {}));
