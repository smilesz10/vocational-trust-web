import { NextRequest, NextResponse } from 'next/server';
import { appendToGoogleSheet, ApplicationData } from '@/lib/googleSheets';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      fullName,
      studentId,
      course,
      phoneNumber,
      guarantorName,
      guarantorPhone,
      loanPurpose,
      principalAmount,
      durationMonths,
    } = body;

    // 1. Validation check
    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      return NextResponse.json({ error: 'Full Name is required' }, { status: 400 });
    }
    if (!studentId || typeof studentId !== 'string' || !studentId.trim()) {
      return NextResponse.json({ error: 'Student Registration Number is required' }, { status: 400 });
    }
    if (!course || typeof course !== 'string' || !course.trim()) {
      return NextResponse.json({ error: 'Course / Department is required' }, { status: 400 });
    }
    if (!phoneNumber || typeof phoneNumber !== 'string' || !phoneNumber.trim()) {
      return NextResponse.json({ error: 'Mobile Money Phone Number is required' }, { status: 400 });
    }
    if (!guarantorName || !guarantorPhone) {
      return NextResponse.json({ error: 'Guarantor Name and Phone Number are required' }, { status: 400 });
    }
    if (!loanPurpose || typeof loanPurpose !== 'string') {
      return NextResponse.json({ error: 'Loan Purpose selection is required' }, { status: 400 });
    }

    const principal = Number(principalAmount);
    if (isNaN(principal) || principal < 5000 || principal > 1000000) {
      return NextResponse.json(
        { error: 'Loan amount must be between 5,000 UGX and 1,000,000 UGX' },
        { status: 400 }
      );
    }

    const duration = Number(durationMonths || body.durationWeeks || body.duration);
    if (isNaN(duration) || duration < 1 || duration > 52) {
      return NextResponse.json({ error: 'Duration must be between 1 and 52 weeks' }, { status: 400 });
    }

    // 2. Calculations: 10% interest accumulated weekly
    const totalInterest = Math.round(principal * 0.10 * duration);
    const totalRepayment = principal + totalInterest;

    // 3. Generate unique application ID
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const applicationId = `VT-${new Date().getFullYear()}-${randomSuffix}`;
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);

    const appData: ApplicationData = {
      applicationId,
      timestamp,
      fullName: fullName.trim(),
      studentId: studentId.trim().toUpperCase(),
      course: course.trim(),
      phoneNumber: phoneNumber.trim(),
      guarantorInfo: `${guarantorName.trim()} (${guarantorPhone.trim()})`,
      loanPurpose: loanPurpose.trim(),
      requestedPrincipal: principal,
      durationMonths: duration,
      adminFee: totalInterest,
      totalRepayment,
    };

    // 4. Send to Google Sheets backend
    const result = await appendToGoogleSheet(appData);

    return NextResponse.json(
      {
        success: true,
        message: 'Loan application submitted successfully!',
        data: {
          applicationId,
          timestamp,
          fullName: appData.fullName,
          studentId: appData.studentId,
          requestedPrincipal: principal,
          durationMonths: duration,
          adminFee: totalInterest,
          totalRepayment,
          backendMode: result.mode,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('API /api/apply Error:', error);
    return NextResponse.json(
      { error: 'An error occurred while processing your application. Please try again.' },
      { status: 500 }
    );
  }
}
