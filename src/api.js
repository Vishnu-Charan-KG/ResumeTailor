const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

export async function callClaude(systemPrompt, userContent) {
  if (!API_KEY) throw new Error('VITE_ANTHROPIC_API_KEY is not set in your .env file.')

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      system: systemPrompt,
      messages: [{ role: 'user', content: userContent }],
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err?.error?.message || `API error ${response.status}`)
  }

  const data = await response.json()
  return data.content?.[0]?.text || ''
}

export async function scoreResume(resume, jd) {
  return callClaude(
    `You are a resume-job match scorer. Respond ONLY with a valid JSON object, no markdown, no backticks, no extra text. Schema: {"overall":number,"breakdown":[{"label":string,"score":number}],"matching":[string],"missing":[string],"note":string}. Overall is 0-100. Breakdown must have exactly 4 items: Skills match, Experience relevance, Education fit, Project alignment — each with a score 0-100. Matching and missing are top 6 skill/keyword strings each. Note is one honest sentence about the overall fit.`,
    `RESUME:\n${resume}\n\nJOB DESCRIPTION:\n${jd}`
  )
}

export async function tailorResume(resume, jd) {
  return callClaude(
    `You are an expert ATS resume writer. Rewrite the given resume to be fully tailored and ATS-optimized for the specific job description. Rules: Never invent experience or skills — only reframe what exists. Mirror keywords and phrases from the job description naturally throughout. Reorder bullets to lead with the most relevant experience. Rewrite the summary to speak directly to this role. Use clean plain text with section headers in ALL CAPS (SUMMARY, SKILLS, EXPERIENCE, PROJECTS, EDUCATION, CERTIFICATIONS). Quantify where the original does. Output only the resume text, no commentary, no markdown.`,
    `ORIGINAL RESUME:\n${resume}\n\nJOB DESCRIPTION:\n${jd}`
  )
}

export async function writeCoverLetter(resume, jd) {
  return callClaude(
    `You are an expert cover letter writer. Write a professional, humanized cover letter tailored to the specific job. Rules: Sound like a real person — not a template. Be direct and confident, not sycophantic. Reference the company and role specifically using details from the job description. Highlight 2-3 most relevant experiences from the resume. Be honest about skill gaps — address them confidently without over-apologizing. Short paragraphs. No bullet points. Clean non-groveling sign-off. Length: 4-5 paragraphs. Output only the cover letter text, no subject line, no commentary.`,
    `RESUME:\n${resume}\n\nJOB DESCRIPTION:\n${jd}`
  )
}
