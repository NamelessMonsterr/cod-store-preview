# COD store (front end), PREVIEW ONLY
Static site. No build step. Deploy the folder to Cloudflare Pages.

- `config.js`: store name, WhatsApp number, orders endpoint.
- Images: every grey shimmer box is a placeholder (`.ph`). Replace with `<img>` of the owner's own photos.
- Orders plan: today an order opens a pre-filled WhatsApp message (the alert hook) and is kept in the browser. For real storage: create a D1 database, run `schema.sql`, bind it as `DB` in Pages, set `ordersEndpoint: "/api/order"` in config.js. `functions/api/order.js` is the endpoint. Optional next step: notify the owner via WhatsApp Cloud API from that function.
- Replace the placeholder products in `app.js` (`P` array) with the real catalogue once confirmed.
