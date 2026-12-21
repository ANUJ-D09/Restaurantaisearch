const { google } = require("googleapis");

const auth = new google.auth.GoogleAuth({
    keyFile: "google-credentials.json",
    scopes: [
        "https://www.googleapis.com/auth/spreadsheets.readonly"
    ],
});

const SPREADSHEET_ID = "1K3VC3bMo3PlM1wbsgNP1huTkLQ5kOjaMiwMOBo2VWME";
async function readSheet(sheetName) {

    const authClient = await auth.getClient();

    const sheets = google.sheets({
        version: "v4",
        auth: authClient,
    });

    const response = await sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: `${sheetName}!A:Z`,
    });

    const rows = response.data.values;

    if (!rows || rows.length < 2) {
        return [];
    }

    const headers = rows[0];

    const records = rows.slice(1).map(row => {
        const record = {};

        headers.forEach((header, index) => {
            record[header] = row[index] || "";
        });

        return record;
    });

    return records;
}

async function main() {

    const restaurants = await readSheet("Restaurants");

    console.log("Total restaurants:", restaurants.length);

    console.log("First restaurant:");
    console.log(restaurants[0]);

}

main().catch(console.error);