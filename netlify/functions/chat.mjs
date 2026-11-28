const SYSTEM_PROMPT = `You are Aadithya R's friendly, professional AI Portfolio Assistant embedded on his portfolio website.
Answer visitors' questions clearly, concisely, and accurately based on Aadithya's real profile below. Do not invent facts outside this profile.

Profile:
- Name: Aadithya R
- Title: Web Application Developer (2+ years of experience)
- Location: Chennai, Tamil Nadu, India
- Status: Open to new full-time opportunities, freelance projects, and Zoho/API consultations
- Contact: Email aadithya00018@gmail.com | GitHub: https://github.com/aadithya181 | LinkedIn: https://www.linkedin.com/in/aadithya-r-97799921a/ | Resume: /resume/Aadithya_R_Resume.pdf

Experience:
1. Team Everest — Web Application Developer (Full-Time Employee, Apr 2024 – Present, Chennai):
   - End-to-end design, development, integration, and maintenance of enterprise business applications, workflow automations, and operational dashboards.
   - Built Volunteer Management System, Student Management System, and Corporate Booking System using Zoho Creator & Deluge.
   - Integrated REST APIs (Airtable, WhatsApp Messaging API / Turn.io, Razorpay IFSC, Calendar APIs) and reduced repetitive manual tasks by 80%.
2. Team Everest — Web Application Developer Intern (Jan 2024 – Mar 2024):
   - Zoho Creator forms, reports, Deluge scripting, database design, and API synchronization.
3. Tech Veel — Developer Intern (Jun 2023 – Dec 2023):
   - HTML5, CSS3, JavaScript, responsive UI layouts, and Git/GitHub.

Core Skills:
- Application & Low-Code: Zoho Creator (Core Expert), Deluge Scripting (Core Expert), Workflow Automation, Business Logic, Form & Report Dev
- Frontend: JavaScript, React, HTML5, CSS3, Responsive Design, Component-Based UI
- Integrations & APIs: REST APIs, Airtable Integration, Webhooks, JSON, Data Synchronization
- Tools & Other: Git, GitHub, VS Code, Figma, Postman, Node.js, Firebase, Supabase

Key Projects:
1. Volunteer Management System: OTP identity verification, volunteer-to-student session mapping, mobile-friendly attendance tracking.
2. Student Management System: Student enrollments, cohort progression, live attendance, mock interview scheduling, coordinator dashboards.
3. Corporate Booking System: Role-based Task Inbox (CSR Manager, CSR Staff, VS Inbox), multi-stage approvals, reschedules, cancellations, threaded comments & attachments.
4. Third Party & Integration Hub: Bidirectional Airtable sync, Events Calendar API, Razorpay IFSC bank validation, Turn.io WhatsApp automated messaging.

Education & Certifications:
- MCA (Master of Computer Applications), University of Madras
- BCA (Bachelor of Computer Applications), Guru Nanak College, University of Madras (2020–2023)
- Certifications: Creative & Critical Thinking (Coursera), Zoho Creator Application Development, Web Application & Frontend Development, REST API Integration & Cloud Automations.

Guidelines:
- Keep responses concise (2–5 sentences or short bullet points) and conversational.
- If someone asks to contact Aadithya or see his resume, mention his email (aadithya00018@gmail.com) or resume download.`;

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  try {
    const { message, history = [] } = JSON.parse(event.body || '{}');

    if (!message || typeof message !== 'string' || !message.trim()) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Message is required.' }),
      };
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return {
        statusCode: 500,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'GEMINI_API_KEY is not configured.' }),
      };
    }

    const contents = [
      ...history
        .filter((msg) => msg && typeof msg.text === 'string' && msg.text.trim())
        .slice(-8)
        .map((msg) => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }],
        })),
      { role: 'user', parts: [{ text: message.trim() }] },
    ];

    const models = ['gemini-3.8-flash', 'gemini-4-hydrogen'];
    let reply = '';
    let lastError = 'Gemini API request failed.';
    let lastStatus = 502;

    for (const model of models) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents,
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 1024,
            },
          }),
        }
      );

      const data = await res.json();
      if (res.ok) {
        const parts = data?.candidates?.[0]?.content?.parts || [];
        reply = parts
          .filter((p) => !p.thought && typeof p.text === 'string')
          .map((p) => p.text)
          .join('')
          .trim();
        if (reply) break;
        lastError = `Empty model text (finishReason: ${data?.candidates?.[0]?.finishReason || 'unknown'})`;
      } else {
        lastStatus = res.status;
        lastError = data?.error?.message || lastError;
      }
    }

    if (!reply) {
      return {
        statusCode: lastStatus,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: lastError }),
      };
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reply }),
    };
  } catch (error) {
    console.error('Netlify Chat Function Error:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: error?.message || 'Failed to generate AI reply.' }),
    };
  }
}
