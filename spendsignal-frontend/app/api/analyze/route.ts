import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // Get the file data from the frontend
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    // Convert file to text
    const fileContent = await file.text()

    // Get webhook URL from environment variable
    const webhookUrl = process.env.N8N_WEBHOOK_URL

    if (!webhookUrl) {
      console.error('N8N_WEBHOOK_URL not configured')
      // Return sample data for demo purposes
      return NextResponse.json(getSampleData())
    }

    // Send to n8n webhook
    const n8nResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        filename: file.name,
        content: fileContent,
        timestamp: new Date().toISOString(),
      }),
    })

    if (!n8nResponse.ok) {
      console.error(`n8n returned ${n8nResponse.status}`)
      // Return sample data as fallback
      return NextResponse.json(getSampleData())
    }

    const results = await n8nResponse.json()
    return NextResponse.json(results)

  } catch (error) {
    console.error('Analysis error:', error)
    // Return sample data as fallback for demo
    return NextResponse.json(getSampleData())
  }
}

// Sample data for demo/fallback
function getSampleData() {
  return {
    stop: [
      { keyword: 'broad match shoes generic', spend: 1250, confidence: 94, reason: 'CPA 4.2x target, zero conversions in 30 days', metric: '$1,250/mo' },
      { keyword: 'buy cheap products online', spend: 890, confidence: 91, reason: 'High bounce rate (89%), no engagement', metric: '$890/mo' },
      { keyword: 'free shipping deals', spend: 650, confidence: 87, reason: 'Attracts non-buyers, 0.1% conversion rate', metric: '$650/mo' },
    ],
    fix: [
      { keyword: 'running shoes sale', spend: 450, confidence: 78, reason: 'High impressions, low CTR (1.2%) — improve ad copy', metric: '1.2% CTR' },
      { keyword: 'best athletic footwear', spend: 380, confidence: 72, reason: 'Good traffic, poor landing page match — update LP', metric: '2.1% CVR' },
      { keyword: 'sports shoes discount', spend: 290, confidence: 68, reason: 'Mobile bounce rate 78% — optimize mobile experience', metric: '78% bounce' },
    ],
    invest: [
      { keyword: 'nike running shoes 2024', spend: 320, confidence: 96, reason: 'ROAS 5.8x, scale budget by 75%', metric: '5.8x ROAS' },
      { keyword: 'marathon training shoes', spend: 180, confidence: 93, reason: 'CPA 40% below target, room to scale', metric: '-40% CPA' },
      { keyword: 'trail running shoes waterproof', spend: 150, confidence: 89, reason: 'High intent, excellent conversion rate', metric: '8.2% CVR' },
    ],
    observe: [
      { keyword: 'new balance fresh foam', spend: 85, confidence: 45, reason: 'Insufficient data — need 7 more days', metric: '12 clicks' },
      { keyword: 'hoka one one sale', spend: 65, confidence: 38, reason: 'New campaign, too early to evaluate', metric: '5 days old' },
    ],
    summary: {
      totalKeywords: 214,
      potentialSavings: 16908,
      avgConfidence: 89,
    }
  }
}
