import express from 'express';
import cors from 'cors';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Load data
const projectsData = JSON.parse(
  readFileSync(join(__dirname, 'data', 'projects.json'), 'utf-8')
);
const blogData = JSON.parse(
  readFileSync(join(__dirname, 'data', 'blog.json'), 'utf-8')
);

// ─── API Routes ──────────────────────────────────────────

// GET /api/projects
app.get('/api/projects', (req, res) => {
  const { category, featured } = req.query;
  let results = [...projectsData];

  if (category && category !== 'All') {
    results = results.filter(p => p.category === category);
  }
  if (featured === 'true') {
    results = results.filter(p => p.featured);
  }

  res.json(results);
});

// GET /api/projects/:slug
app.get('/api/projects/:slug', (req, res) => {
  const project = projectsData.find(p => p.slug === req.params.slug);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json(project);
});

// GET /api/blog
app.get('/api/blog', (req, res) => {
  const { tag } = req.query;
  let results = [...blogData];

  if (tag) {
    results = results.filter(b => b.tags.includes(tag));
  }

  // Return without full content for listing
  const listing = results.map(({ content, ...rest }) => rest);
  res.json(listing);
});

// GET /api/blog/:slug
app.get('/api/blog/:slug', (req, res) => {
  const article = blogData.find(b => b.slug === req.params.slug);
  if (!article) return res.status(404).json({ error: 'Article not found' });
  res.json(article);
});

// POST /api/contact
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  // Log to console (replace with email service in production)
  console.log('\n═══════════════════════════════════════');
  console.log('📬 New Contact Form Submission');
  console.log('═══════════════════════════════════════');
  console.log(`Name:    ${name}`);
  console.log(`Email:   ${email}`);
  console.log(`Subject: ${subject || 'No subject'}`);
  console.log(`Message: ${message}`);
  console.log('═══════════════════════════════════════\n');

  res.json({ success: true, message: 'Message received! I\'ll get back to you soon.' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Portfolio API server running at http://localhost:${PORT}`);
  console.log(`   GET  /api/projects`);
  console.log(`   GET  /api/projects/:slug`);
  console.log(`   GET  /api/blog`);
  console.log(`   GET  /api/blog/:slug`);
  console.log(`   POST /api/contact\n`);
});
