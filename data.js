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
        range: `'${sheetName}'!A:Z`,
    });

    const rows = response.data.values;

    if (!rows || rows.length < 2) {
        return [];
    }

    const headers = rows[0];

    return rows.slice(1).map(row => {
        const record = {};

        headers.forEach((header, index) => {
            record[header] = (row[index] === undefined || row[index] === null) ?
                "" :
                row[index];
        });

        return record;
    });
}

async function loadAllData() {
    const data = {};

    const sheetNames = [
        "Restaurants",
        "Menu_Items",
        "Customer_Reviews",
        "Reservations",
        "Sales_Revenue",
        "Customers",
        "Hygiene_Inspections",
        "Promotions"
    ];

    for (const sheetName of sheetNames) {
        data[sheetName] = await readSheet(sheetName);

        console.log(`${sheetName}: ${data[sheetName].length} records loaded`);
    }

    return data;
}

module.exports = { loadAllData };