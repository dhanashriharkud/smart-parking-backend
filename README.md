# Smart Parking Pro — Backend

Express REST API for a parking management application, backed by MongoDB and Mongoose.

## API overview
| Prefix | Purpose |
| --- | --- |
| /api/vehicles | Vehicle management |
| /api/slots | Parking slots |
| /api/bookings | Booking management |
| /api/analytics | Aggregated analytics |

## Local setup
Requires Node.js and a development MongoDB database. Configure the connection in `utils/db.js` securely before running.

```bash
npm install
npm start
```

The server listens on port 4821. Open http://localhost:4821/ to check that it responds.

## Security and deployment
The current database connection is hardcoded. Before deploying, move it to an environment variable, rotate any exposed credentials, restrict database access and review CORS and authorization. Never commit real secrets. Automated tests are not currently configured in package.json.

## Related repository
[Smart Parking Frontend](https://github.com/dhanashriharkud/smart-parking-frontend)
