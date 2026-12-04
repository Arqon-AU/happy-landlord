import test from "node:test";
import assert from "node:assert/strict";
import { normalizePhone } from "../src/features/auth/phone.ts";
import { resolveEffectiveRole, getPortalView } from "../src/features/sales/view-state.ts";

test("normalizes Australian and international phone numbers", () => {
  assert.equal(normalizePhone("0412 345 678"), "+61412345678");
  assert.equal(normalizePhone("+61 (0)412 345 678"), "+61412345678");
  assert.equal(normalizePhone("+1 333 444 5555"), "+13334445555");
  assert.throws(() => normalizePhone("0412abc"));
  assert.throws(() => normalizePhone("12345"));
});

test("onboarding distinguishes request and approval states", () => {
  const common = { role: "agent", status: "approved" };
  const profile = (status) => ({ role: "sales_agent", status });
  assert.equal(getPortalView(common, profile("pending"), null), "request_access");
  assert.equal(getPortalView(common, profile("pending"), { status: "pending" }), "awaiting_approval");
  assert.equal(getPortalView(common, profile("approved"), { status: "approved" }), "sales_agent");
  assert.equal(getPortalView(common, profile("rejected"), { status: "rejected" }), "rejected");
  assert.equal(getPortalView(common, profile("inactive"), { status: "approved" }), "inactive");
  assert.equal(getPortalView(common, profile("pending"), { status: "rejected" }), "unavailable");
  assert.equal(getPortalView({ role: "admin", status: "approved" }, null, null), "admin");
  assert.equal(getPortalView({ role: "admin", status: "inactive" }, profile("approved"), null), "admin_restricted");
});

test("Sales and rental approval remain independent", () => {
  assert.equal(resolveEffectiveRole({ role: "agent", status: "approved" }, null), null);
  assert.equal(resolveEffectiveRole({ role: "agent", status: "pending" }, { role: "sales_agent", status: "approved" }), "sales_agent");
  assert.equal(resolveEffectiveRole({ role: "agent", status: "approved" }, { role: "sales_agent", status: "pending" }), null);
  assert.equal(resolveEffectiveRole({ role: "admin", status: "approved" }, null), "admin");
  assert.equal(resolveEffectiveRole({ role: "admin", status: "inactive" }, { role: "sales_agent", status: "approved" }), null);
});
