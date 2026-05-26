import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export const generateBlogContent = async (req, res) => {
  try {
    const { title, subtitle } = req.body;

    if (!title) {
      return res.json({ success: false, message: "Title is required to generate content" });
    }

    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === "your-groq-api-key-here") {
      return res.json({ success: false, message: "Groq API key is not configured. Set GROQ_API_KEY in server/.env" });
    }

    const prompt = `Write a detailed, engaging blog post about "${title}"${subtitle ? ` with the subtitle "${subtitle}"` : ''}.

Format the content using HTML tags only (no markdown). Use <h2> for section headings, <p> for paragraphs, <ul>/<li> for lists, <strong> for bold text, and <em> for italics.

Structure it with:
- An engaging introductory paragraph
- 3-4 main sections with subheadings
- A concluding paragraph

Make it informative, professional, and suitable for a blog audience.`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: "You are a professional blog writer. Always respond with clean HTML content only, using appropriate tags like <h2>, <p>, <ul>, <li>, <strong>, <em>. Do not wrap the output in code blocks or markdown." },
        { role: "user", content: prompt }
      ],
      max_tokens: 2000,
      temperature: 0.7,
    });

    const content = completion.choices[0].message.content;

    res.json({ success: true, content });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
