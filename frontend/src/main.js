import {appState} from "./state/app.state.js";

appState.page = document.body.dataset.page;

if (appState.page === "admin") {
  await import("./pages/admin/admin.page.js");
} else if (appState.page === "customer") {
  await import("./pages/customer/customer.page.js");
} else {
  throw new Error(`Unknown frontend page: ${appState.page || "(missing data-page)"}`);
}
