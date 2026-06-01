'use server'

import { google } from 'googleapis';

export async function submitToGoogleSheet(formData: FormData) {
  // 1. Extract data from the form
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  try {
    // 2. Authenticate with Google
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'), // Fixes potential new-line issues
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // 3. Append data to the sheet
    // 'Sheet1!A:C' assumes your sheet is named "Sheet1" and you have columns A, B, and C.
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: 'Sheet1!A:C', 
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[name, email, message, new Date().toISOString()]], // Matches row order
      },
    });

    return { success: true, message: 'Data successfully added!' };
  } catch (error) {
    console.error('Google Sheets API Error:', error);
    return { success: false, message: 'Something went wrong.' };
  }
}