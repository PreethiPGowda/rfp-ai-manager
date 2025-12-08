"use strict";
// src/rfp/service.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.rfpService = void 0;
const crypto_1 = require("crypto");
const pool_1 = require("../common/db/pool");
const ai_service_1 = require("./ai.service");
const constants_1 = require("../common/utils/constants");
const rfp_1 = require("../common/enums/rfp");
const rfp_2 = require("../common/utils/queries/rfp");
const user_1 = require("../common/utils/queries/user");
exports.rfpService = {
    createFromText: async (input) => {
        const client = await pool_1.pool.connect();
        try {
            await client.query('BEGIN');
            const userResult = await client.query(user_1.SELECT_USER_BY_ID, [input.createdById]);
            if (userResult.rowCount === 0) {
                await client.query(user_1.INSERT_USER, [
                    input.createdById,
                    constants_1.DemoUserEmail,
                    constants_1.DemoUserName,
                ]);
            }
            const parsed = await ai_service_1.aiRfpService.parse(input.description, input.title);
            const rfpId = (0, crypto_1.randomUUID)();
            let deliveryBy = null;
            if (parsed.deliveryDays !== undefined) {
                deliveryBy = new Date(Date.now() + parsed.deliveryDays * constants_1.MsPerDay);
            }
            await client.query(rfp_2.INSERT_RFP, [
                rfpId,
                parsed.title || input.title,
                input.description,
                parsed.budget ?? null,
                parsed.currency ?? null,
                deliveryBy,
                parsed.paymentTerms ?? null,
                parsed.warrantyTerms ?? null,
                rfp_1.RfpStatus.DRAFT,
                input.createdById,
            ]);
            for (const li of parsed.lineItems) {
                const lineId = (0, crypto_1.randomUUID)();
                await client.query(rfp_2.INSERT_RFP_LINE_ITEM, [
                    lineId,
                    rfpId,
                    li.description,
                    li.quantity,
                    li.unit ?? null,
                    li.requiredSpecs ? JSON.stringify(li.requiredSpecs) : null,
                ]);
            }
            await client.query('COMMIT');
            const rfpResult = await client.query(rfp_2.SELECT_RFP_BY_ID, [rfpId]);
            const lineItemsResult = await client.query(rfp_2.SELECT_RFP_LINE_ITEMS_BY_RFP_ID, [rfpId]);
            const rfp = rfpResult.rows[0];
            rfp.lineItems = lineItemsResult.rows;
            return rfp;
        }
        catch (err) {
            await client.query('ROLLBACK');
            throw err;
        }
        finally {
            client.release();
        }
    },
    listRfps: async () => {
        const result = await pool_1.pool.query(rfp_2.SELECT_RFPS_LIST);
        return result.rows;
    },
    getRfpById: async (id) => {
        const rfpResult = await pool_1.pool.query(rfp_2.SELECT_RFP_BY_ID, [id]);
        if (rfpResult.rowCount === 0) {
            return null;
        }
        const lineItemsResult = await pool_1.pool.query(rfp_2.SELECT_RFP_LINE_ITEMS_BY_RFP_ID, [id]);
        const rfp = rfpResult.rows[0];
        rfp.lineItems = lineItemsResult.rows;
        return rfp;
    },
};
