import { NextResponse } from 'next/server';
import { getSearchItems } from '@/lib/content';

export async function GET() {
  const items = getSearchItems();
  return NextResponse.json(items);
}
