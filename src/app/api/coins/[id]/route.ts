import { NextRequest, NextResponse } from 'next/server';
import { fetchCoinDetails, fetchMarketChart } from '@/lib/coingecko';
import { upsertPrices } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const searchParams = request.nextUrl.searchParams;
    const days = searchParams.get('days') || '1';

    // Fetch coin details and market chart data in parallel
    const [details, chartData] = await Promise.all([
      fetchCoinDetails(id),
      fetchMarketChart(id, parseInt(days)),
    ]);

    // Store price data in database for caching
    if (chartData.prices && chartData.prices.length > 0) {
      await upsertPrices(id, chartData.prices);
    }

    return NextResponse.json({
      details,
      chartData,
    });
  } catch (error) {
    console.error('Error fetching coin details:', error);
    return NextResponse.json(
      { error: 'Failed to fetch coin details. Please try again later.' },
      { status: 500 }
    );
  }
}


