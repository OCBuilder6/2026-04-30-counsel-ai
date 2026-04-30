import { NextRequest, NextResponse } from 'next/server'

const mockResponses: Record<string, string> = {
  default: "Based on general legal principles, here's what you should know: This is an important area that varies by jurisdiction. I recommend reviewing your specific situation against local regulations. For contracts, ensure all key terms are clearly defined, consideration is present, and both parties have capacity to contract. Would you like me to elaborate on any specific aspect?"
}

const legalKeywords: Record<string, string> = {
  gdpr: "Under GDPR, businesses processing EU personal data must: (1) Have a lawful basis for processing, (2) Provide clear privacy notices, (3) Honor data subject rights (access, erasure, portability), (4) Report breaches within 72 hours, (5) Appoint a DPO if processing at scale. Non-compliance penalties can reach €20M or 4% of global turnover.",
  contract: "A valid contract requires: (1) Offer and acceptance, (2) Consideration (something of value exchanged), (3) Capacity (parties must be legally able to contract), (4) Legality (subject matter must be legal). Always get significant contracts in writing and have key terms defined clearly — especially payment, deliverables, and termination rights.",
  employment: "Employment law fundamentals: (1) Classify workers correctly (employee vs. contractor — misclassification carries serious penalties), (2) Provide required disclosures and agreements at hire, (3) Follow local wage and hour laws, (4) Document performance issues before termination, (5) Anti-discrimination laws apply even to small businesses. State laws often provide additional protections beyond federal minimums.",
  incorporation: "Choosing your business structure: LLC offers liability protection with pass-through taxation and flexibility — best for most small businesses. C-Corp is preferred for VC funding (allows stock options, multiple share classes). S-Corp has tax advantages for profitable businesses with active owners. Consider: your state of formation, planned funding path, and tax situation. Delaware is popular for C-Corps due to established case law.",
}

export async function POST(req: NextRequest) {
  const { question } = await req.json()
  
  if (!question) return NextResponse.json({ error: 'No question provided' }, { status: 400 })

  const q = question.toLowerCase()
  let answer = mockResponses.default

  for (const [keyword, response] of Object.entries(legalKeywords)) {
    if (q.includes(keyword)) {
      answer = response
      break
    }
  }

  // Try OpenAI if available
  const apiKey = process.env.OPENAI_API_KEY
  if (apiKey) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'You are CounselAI, an expert legal advisor for small businesses. Give clear, practical, plain-language answers. Always note when they should consult a licensed attorney for their specific situation. Keep responses concise (150-200 words).' },
            { role: 'user', content: question }
          ],
          max_tokens: 300,
          temperature: 0.3
        })
      })
      const data = await res.json()
      if (data.choices?.[0]?.message?.content) {
        answer = data.choices[0].message.content
      }
    } catch {}
  }

  return NextResponse.json({ answer })
}
