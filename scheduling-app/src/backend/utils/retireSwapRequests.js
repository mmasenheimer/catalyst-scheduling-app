"use strict";
const Request = require("../models/Request");

/**
 * Close out anything left from the retired coworker cover/swap flow.
 *
 * Those requests had a stage where a named coworker accepted or declined before
 * the manager saw them, and the code for that stage is gone. Any still waiting
 * would sit with no buttons forever, so they're marked withdrawn. Approved,
 * denied and declined ones are left alone as a record.
 *
 * Run on every startup. Idempotent — once nothing matches it's a single cheap
 * query that changes nothing — so it's safe to leave in, and can be deleted once
 * it has run against the production database.
 */
async function retireSwapRequests() {
  try {
    const { modifiedCount } = await Request.updateMany(
      { type: { $in: ["cover", "swap"] }, status: { $in: ["pending_peer", "pending"] } },
      { status: "withdrawn" },
    );
    if (modifiedCount) {
      console.log(`[requests] withdrew ${modifiedCount} leftover cover/swap request(s)`);
    }
  } catch (err) {
    // Never worth failing startup over.
    console.error("[requests] cover/swap cleanup failed:", err.message);
  }
}

module.exports = { retireSwapRequests };
