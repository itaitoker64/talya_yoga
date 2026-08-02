/**
 * Native build configuration.
 *
 * On the web the page and /api/signup share an origin, so a relative POST works.
 * In the Android app the origin is https://localhost, which has no /api route.
 *
 * The form already falls back to WhatsApp when the endpoint fails, so bookings
 * never break either way — but with this set they go straight into the Google
 * Sheet as they do on the web.
 *
 *   window.TY_API_BASE = "https://your-deployment.vercel.app";
 */
window.TY_API_BASE = "";
