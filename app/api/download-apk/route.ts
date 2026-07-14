import { NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import { join } from 'path';

const APK_PATH = join(process.cwd(), 'public', 'nutrismart.apk');

export async function GET() {
  try {
    const file = readFileSync(APK_PATH);
    return new NextResponse(file, {
      headers: {
        'Content-Type': 'application/vnd.android.package-archive',
        'Content-Disposition': 'attachment; filename="nutrismart.apk"',
        'Content-Length': file.length.toString(),
      },
    });
  } catch {
    return NextResponse.redirect(
      'https://wa.me/51997051720?text=Quiero%20descargar%20NutriSmart',
      307
    );
  }
}
