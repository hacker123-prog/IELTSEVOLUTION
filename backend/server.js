const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const rateLimit = require('express-rate-limit');
const { Configuration, OpenAIApi } = require('openai');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Data file paths
const dataDir = path.join(__dirname, '../src/Entities');

// Helper function to read JSON data
const readData = (filename) => {
  try {
    const filePath = path.join(dataDir, filename);
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return [];
  }
};

// Helper function to write JSON data
const writeData = (filename, data) => {
  try {
    const filePath = path.join(dataDir, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error(`Error writing ${filename}:`, error);
    return false;
  }
};

// ===== COURSES API =====
app.get('/api/courses', (req, res) => {
  const courses = readData('CourseData.json');
  res.json(courses);
});

app.get('/api/courses/:id', (req, res) => {
  const courses = readData('CourseData.json');
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (course) {
    res.json(course);
  } else {
    res.status(404).json({ message: 'Course not found' });
  }
});

app.post('/api/courses', (req, res) => {
  const courses = readData('CourseData.json');
  const newCourse = {
    id: courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  courses.push(newCourse);
  writeData('CourseData.json', courses);
  res.status(201).json(newCourse);
});

app.put('/api/courses/:id', (req, res) => {
  const courses = readData('CourseData.json');
  const index = courses.findIndex(c => c.id === parseInt(req.params.id));
  if (index !== -1) {
    courses[index] = { ...courses[index], ...req.body, updatedAt: new Date().toISOString() };
    writeData('CourseData.json', courses);
    res.json(courses[index]);
  } else {
    res.status(404).json({ message: 'Course not found' });
  }
});

app.delete('/api/courses/:id', (req, res) => {
  const courses = readData('CourseData.json');
  const filtered = courses.filter(c => c.id !== parseInt(req.params.id));
  if (filtered.length < courses.length) {
    writeData('CourseData.json', filtered);
    res.json({ message: 'Course deleted successfully' });
  } else {
    res.status(404).json({ message: 'Course not found' });
  }
});

// ===== PRACTICE TESTS API =====
app.get('/api/tests', (req, res) => {
  const tests = readData('PracticeTestData.json');
  res.json(tests);
});

app.get('/api/tests/:id', (req, res) => {
  const tests = readData('PracticeTestData.json');
  const test = tests.find(t => t.id === parseInt(req.params.id));
  if (test) {
    res.json(test);
  } else {
    res.status(404).json({ message: 'Test not found' });
  }
});

app.post('/api/tests', (req, res) => {
  const tests = readData('PracticeTestData.json');
  const newTest = {
    id: tests.length > 0 ? Math.max(...tests.map(t => t.id)) + 1 : 1,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  tests.push(newTest);
  writeData('PracticeTestData.json', tests);
  res.status(201).json(newTest);
});

app.put('/api/tests/:id', (req, res) => {
  const tests = readData('PracticeTestData.json');
  const index = tests.findIndex(t => t.id === parseInt(req.params.id));
  if (index !== -1) {
    tests[index] = { ...tests[index], ...req.body, updatedAt: new Date().toISOString() };
    writeData('PracticeTestData.json', tests);
    res.json(tests[index]);
  } else {
    res.status(404).json({ message: 'Test not found' });
  }
});

app.delete('/api/tests/:id', (req, res) => {
  const tests = readData('PracticeTestData.json');
  const filtered = tests.filter(t => t.id !== parseInt(req.params.id));
  if (filtered.length < tests.length) {
    writeData('PracticeTestData.json', filtered);
    res.json({ message: 'Test deleted successfully' });
  } else {
    res.status(404).json({ message: 'Test not found' });
  }
});

// ===== TESTIMONIALS API =====
app.get('/api/testimonials', (req, res) => {
  const testimonials = readData('TestimonialData.json');
  res.json(testimonials);
});

app.post('/api/testimonials', (req, res) => {
  const testimonials = readData('TestimonialData.json');
  const newTestimonial = {
    id: testimonials.length > 0 ? Math.max(...testimonials.map(t => t.id)) + 1 : 1,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  testimonials.push(newTestimonial);
  writeData('TestimonialData.json', testimonials);
  res.status(201).json(newTestimonial);
});

app.put('/api/testimonials/:id', (req, res) => {
  const testimonials = readData('TestimonialData.json');
  const index = testimonials.findIndex(t => t.id === parseInt(req.params.id));
  if (index !== -1) {
    testimonials[index] = { ...testimonials[index], ...req.body, updatedAt: new Date().toISOString() };
    writeData('TestimonialData.json', testimonials);
    res.json(testimonials[index]);
  } else {
    res.status(404).json({ message: 'Testimonial not found' });
  }
});

app.delete('/api/testimonials/:id', (req, res) => {
  const testimonials = readData('TestimonialData.json');
  const filtered = testimonials.filter(t => t.id !== parseInt(req.params.id));
  if (filtered.length < testimonials.length) {
    writeData('TestimonialData.json', filtered);
    res.json({ message: 'Testimonial deleted successfully' });
  } else {
    res.status(404).json({ message: 'Testimonial not found' });
  }
});

// ===== ENROLLMENTS API =====
app.get('/api/enrollments', (req, res) => {
  const enrollments = readData('EnrollmentData.json');
  res.json(enrollments);
});

app.post('/api/enrollments', (req, res) => {
  const enrollments = readData('EnrollmentData.json');
  const newEnrollment = {
    id: enrollments.length > 0 ? Math.max(...enrollments.map(e => e.id)) + 1 : 1,
    ...req.body,
    enrolledAt: new Date().toISOString()
  };
  enrollments.push(newEnrollment);
  writeData('EnrollmentData.json', enrollments);
  res.status(201).json(newEnrollment);
});

// ===== CONTACT INQUIRIES API =====
app.get('/api/inquiries', (req, res) => {
  const inquiries = readData('ContactInquiryData.json');
  res.json(inquiries);
});

app.post('/api/inquiries', (req, res) => {
  const inquiries = readData('ContactInquiryData.json');
  const newInquiry = {
    id: inquiries.length > 0 ? Math.max(...inquiries.map(i => i.id)) + 1 : 1,
    ...req.body,
    submittedAt: new Date().toISOString(),
    status: 'pending'
  };
  inquiries.push(newInquiry);
  writeData('ContactInquiryData.json', inquiries);
  res.status(201).json(newInquiry);
});

app.put('/api/inquiries/:id', (req, res) => {
  const inquiries = readData('ContactInquiryData.json');
  const index = inquiries.findIndex(i => i.id === parseInt(req.params.id));
  if (index !== -1) {
    inquiries[index] = { ...inquiries[index], ...req.body };
    writeData('ContactInquiryData.json', inquiries);
    res.json(inquiries[index]);
  } else {
    res.status(404).json({ message: 'Inquiry not found' });
  }
});

app.delete('/api/inquiries/:id', (req, res) => {
  const inquiries = readData('ContactInquiryData.json');
  const filtered = inquiries.filter(i => i.id !== parseInt(req.params.id));
  if (filtered.length < inquiries.length) {
    writeData('ContactInquiryData.json', filtered);
    res.json({ message: 'Inquiry deleted successfully' });
  } else {
    res.status(404).json({ message: 'Inquiry not found' });
  }
});

// Simple AI assistant endpoint (mocked)
app.post('/api/assistant', (req, res) => {
  try {
    const question = String(req.body.question || '').trim();
    const q = question.toLowerCase();
    console.log('Assistant received:', question);

    // Very basic keyword-based answers for local testing / demo
    let answer = "I can help with course details, pricing, enrollment steps, and practice tests — please provide more details.";

    if (!q) {
      answer = "Please enter a question and I'll try to help.";
    } else if (q.includes('price') || q.includes('cost') || q.includes('fee')) {
      answer = "Our course prices start from PKR 12,000; contact us for current promotions or official pricing details.";
    } else if (q.includes('enroll') || q.includes('enrol') || q.includes('register')) {
      answer = "You can enroll from the Courses page — choose a course and click the Enroll button, or message us with your preferred course and we'll assist.";
    } else if (q.includes('test') || q.includes('practice')) {
      answer = "We offer multiple practice tests — check the Practice Tests section for full mock tests and sample questions.";
    } else if (q.includes('duration') || q.includes('length')) {
      answer = "Course durations vary; many short courses run for 4-8 weeks while full preparations may be longer. See course detail pages for specifics.";
    }

    console.log('Assistant answered:', answer);
    res.json({ answer });
  } catch (err) {
    console.error('Assistant error:', err);
    res.status(500).json({ answer: 'Sorry, something went wrong on our side.' });
  }
});

// Rate limiter for assistant endpoint
const assistantLimiter = rateLimit({
  windowMs: 30 * 1000, // 30 seconds
  max: 10, // limit each IP to 10 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});

// OpenAI client setup (if API key provided)
let openai = null;
if (process.env.OPENAI_API_KEY) {
  try {
    const configuration = new Configuration({ apiKey: process.env.OPENAI_API_KEY });
    openai = new OpenAIApi(configuration);
    console.log('✅ OpenAI client configured');
  } catch (err) {
    console.error('OpenAI client init error:', err);
  }
}

// Simple AI assistant endpoint (mocked) with optional LLM proxy
app.post('/api/assistant', assistantLimiter, async (req, res) => {
  try {
    const question = String(req.body.question || '').trim();
    const q = question.toLowerCase();
    console.log('Assistant received:', question);

    // Very basic keyword-based answers for local testing / demo
    let answer = "I can help with course details, pricing, enrollment steps, and practice tests — please provide more details.";
    let source = 'local';

    if (!q) {
      answer = "Please enter a question and I'll try to help.";
    } else if (q.includes('price') || q.includes('cost') || q.includes('fee')) {
      answer = "Our course prices start from PKR 12,000; contact us for current promotions or official pricing details.";
    } else if (q.includes('enroll') || q.includes('enrol') || q.includes('register')) {
      answer = "You can enroll from the Courses page — choose a course and click the Enroll button, or message us with your preferred course and we'll assist.";
    } else if (q.includes('test') || q.includes('practice')) {
      answer = "We offer multiple practice tests — check the Practice Tests section for full mock tests and sample questions.";
    } else if (q.includes('duration') || q.includes('length')) {
      answer = "Course durations vary; many short courses run for 4-8 weeks while full preparations may be longer. See course detail pages for specifics.";
    }

    // If OpenAI is configured, forward the question and use its response
    if (openai) {
      try {
        const model = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';
        const resp = await openai.createChatCompletion({
          model,
          messages: [
            { role: 'system', content: 'You are a concise assistant for IELTS Evolution. Be helpful and brief.' },
            { role: 'user', content: question },
          ],
          max_tokens: 400,
          temperature: 0.2,
        });
        const llmAnswer = resp?.data?.choices?.[0]?.message?.content?.trim();
        if (llmAnswer) {
          answer = llmAnswer;
          source = 'llm';
        }
      } catch (err) {
        console.error('OpenAI request error:', err?.response?.data || err.message || err);
        // keep existing answer as fallback
      }
    }

    console.log('Assistant answered:', source === 'llm' ? 'LLM response' : 'local response');
    res.json({ answer, source });
  } catch (err) {
    console.error('Assistant error:', err);
    res.status(500).json({ answer: 'Sorry, something went wrong on our side.', source: 'error' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Serve frontend build (if present) and fallback to index.html for client-side routing
const clientBuildPath = path.join(__dirname, '../build');
if (fs.existsSync(clientBuildPath)) {
  app.use(express.static(clientBuildPath));

  // All non-API routes should serve the client app's index.html
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientBuildPath, 'index.html'));
  });

  console.log('✅ Serving client from', clientBuildPath);
} else {
  console.log('ℹ️  No client build found at', clientBuildPath);
}

// Start server
app.listen(PORT, () => {
  console.log(`🚀 IELTS Evolution Backend running on http://localhost:${PORT}`);
  console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
});
