import { google } from 'googleapis';

export interface ApplicationData {
  applicationId: string;
  timestamp: string;
  fullName: string;
  studentId: string;
  course: string;
  phoneNumber: string;
  guarantorInfo: string;
  loanPurpose: string;
  requestedPrincipal: number;
  durationMonths: number;
  adminFee: number;
  totalRepayment: number;
}

export async function appendToGoogleSheet(data: ApplicationData): Promise<{ success: boolean; mode: string; error?: string }> {
  const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, '\n');
  const sheetId = process.env.GOOGLE_SHEET_ID;
  const sheetName = process.env.GOOGLE_SHEET_NAME || 'Student Registry';
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  // Format UGX currency strings
  const formattedPrincipal = `${data.requestedPrincipal.toLocaleString('en-UG')} UGX`;
  const formattedAdminFee = `${data.adminFee.toLocaleString('en-UG')} UGX`;
  const formattedTotal = `${data.totalRepayment.toLocaleString('en-UG')} UGX`;

  const rowValues = [
    data.timestamp,
    data.applicationId,
    data.studentId,
    data.fullName,
    data.course,
    data.phoneNumber,
    data.guarantorInfo,
    data.loanPurpose,
    formattedPrincipal,
    `${data.durationMonths} Month(s)`,
    formattedAdminFee,
    formattedTotal,
  ];

  // Strategy 1: Service Account API (googleapis)
  if (clientEmail && privateKey && sheetId) {
    try {
      const auth = new google.auth.JWT({
        email: clientEmail,
        key: privateKey,
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
      });

      const sheets = google.sheets({ version: 'v4', auth });
      await sheets.spreadsheets.values.append({
        spreadsheetId: sheetId,
        range: `${sheetName}!A:L`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [rowValues],
        },
      });

      console.log('Successfully appended row to Google Sheet via Service Account API');
      return { success: true, mode: 'google_sheets_api' };
    } catch (err: any) {
      console.error('Google Sheets API append failed:', err?.message || err);
      // Fall through to try Webhook or Dev mode fallback if API fails
    }
  }

  // Strategy 2: Webhook Endpoint (Google Apps Script Web App)
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          timestamp: data.timestamp,
          applicationId: data.applicationId,
          studentId: data.studentId,
          fullName: data.fullName,
          course: data.course,
          phoneNumber: data.phoneNumber,
          guarantorInfo: data.guarantorInfo,
          loanPurpose: data.loanPurpose,
          requestedPrincipal: formattedPrincipal,
          duration: `${data.durationMonths} Month(s)`,
          adminFee: formattedAdminFee,
          totalRepayment: formattedTotal,
          rawValues: rowValues,
        }),
      });

      if (res.ok) {
        console.log('Successfully posted application to Google Sheets Webhook');
        return { success: true, mode: 'google_sheets_webhook' };
      }
    } catch (err: any) {
      console.error('Google Sheets Webhook post failed:', err?.message || err);
    }
  }

  // Strategy 3: Development / Fallback logger mode
  console.log('--- [VOCATIONAL TRUST DEMO BACKEND SUBMISSION] ---');
  console.log('Sheet Columns:', ['Timestamp', 'App ID', 'Student ID', 'Full Name', 'Course', 'Phone Number', 'Guarantor', 'Purpose', 'Principal', 'Duration', 'Admin Fee', 'Total']);
  console.log('Submitted Row Data:', rowValues);
  console.log('----------------------------------------------------');

  return {
    success: true,
    mode: 'demo_logger',
  };
}
