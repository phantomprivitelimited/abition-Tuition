import React, { useState } from 'react';
import { 
  BookOpen, 
  Award, 
  Users, 
  Calendar, 
  Calculator, 
  Sparkles, 
  Phone, 
  MapPin, 
  Mail, 
  CheckCircle2, 
  Clock, 
  GraduationCap, 
  Star, 
  ArrowRight, 
  Send, 
  Menu, 
  X,
  ChevronRight,
  HelpCircle,
  Check
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCourseTab, setActiveCourseTab] = useState('all');
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoFormSubmitted, setDemoFormSubmitted] = useState(false);

  // Fee Calculator State
  const [calcGrade, setCalcGrade] = useState('9-10');
  const [calcBoard, setCalcBoard] = useState('cbse');
  const [calcSubjects, setCalcSubjects] = useState(3);
  const [calcScholarship, setCalcScholarship] = useState(85); // scholarship test %

  // AI Tutor State
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiSubject, setAiSubject] = useState('Mathematics');
  const [aiGrade, setAiGrade] = useState('Grade 10');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  // Demo Form State
  const [demoName, setDemoName] = useState('');
  const [demoParent, setDemoParent] = useState('');
  const [demoPhone, setDemoPhone] = useState('');
  const [demoGrade, setDemoGrade] = useState('Grade 10');
  const [demoSubject, setDemoSubject] = useState('Mathematics & Science');

  // Calculate fees
  const baseFeePerSubject = calcGrade === '11-12' ? 1800 : calcGrade === '9-10' ? 1500 : 1200;
  const rawMonthlyFee = baseFeePerSubject * calcSubjects;
  const scholarshipDiscount = calcScholarship >= 90 ? 0.30 : calcScholarship >= 80 ? 0.20 : calcScholarship >= 70 ? 0.10 : 0.0;
  const finalMonthlyFee = Math.round(rawMonthlyFee * (1 - scholarshipDiscount));

  const handleAiDoubtSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim()) return;

    setAiLoading(true);
    setAiAnswer(null);
    setAiError(null);

    try {
      const res = await fetch('/api/ai-doubt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: aiQuestion, subject: aiSubject, grade: aiGrade }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to get explanation');
      setAiAnswer(data.answer);
    } catch (err: any) {
      setAiError(err.message || 'Something went wrong. Please check your connection.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoFormSubmitted(true);
    setTimeout(() => {
      // reset after some time if modal stays
    }, 4000);
  };

  const courses = [
    {
      id: 'middle',
      category: 'middle',
      title: 'Middle School Foundation',
      grades: 'Grades 6, 7 & 8',
      boards: 'CBSE, ICSE & State Boards',
      subjects: 'Maths, Science, English & Social Science',
      timing: 'Batch A: 4:00 PM - 6:00 PM | Batch B: 6:30 PM - 8:30 PM',
      highlight: 'Strong conceptual clarity & fun science experiments',
      color: 'bg-amber-50 text-amber-700 border-amber-200'
    },
    {
      id: 'high',
      category: 'high',
      title: 'High School Board Mastery',
      grades: 'Grades 9 & 10',
      boards: 'CBSE & ICSE Boards',
      subjects: 'Advanced Maths, Physics, Chemistry, Biology & English',
      timing: 'Batch A: 5:00 PM - 7:30 PM | Morning Batch available',
      highlight: 'Dedicated board prep, weekly sample tests & doubt sessions',
      color: 'bg-sky-50 text-sky-700 border-sky-200'
    },
    {
      id: 'senior',
      category: 'senior',
      title: 'Senior Secondary Science',
      grades: 'Grades 11 & 12 (Science Stream)',
      boards: 'CBSE & State Boards',
      subjects: 'Physics, Chemistry, Mathematics & Biology',
      timing: 'Evening Batches: 6:00 PM - 9:00 PM',
      highlight: 'Deep theoretical derivation and rigorous numerical problem solving',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    {
      id: 'competitive',
      category: 'competitive',
      title: 'JEE / NEET Foundation',
      grades: 'Grades 9 to 12',
      boards: 'Competitive Exam Focus',
      subjects: 'Advanced Physics, Chemistry & Higher Mathematics/Biology',
      timing: 'Weekend & Extended Weekday Batches',
      highlight: 'Early competitive edge, shortcut problem techniques & ranker test series',
      color: 'bg-indigo-50 text-indigo-700 border-indigo-200'
    }
  ];

  const filteredCourses = activeCourseTab === 'all' 
    ? courses 
    : courses.filter(c => c.category === activeCourseTab);

  const faculty = [
    {
      name: 'Dr. Ramesh Kumar',
      role: 'Director & Physics Head',
      qualification: 'Ph.D. in Physics, IIT Delhi alumnus',
      experience: '16+ Years Experience',
      bio: 'Has mentored over 2,500 students to top engineering and medical colleges.',
      quote: 'Physics is not memorizing formulas; it is understanding how the universe works.'
    },
    {
      name: 'Prof. Sunita Sharma',
      role: 'Senior Mathematics Faculty',
      qualification: 'M.Sc. Mathematics (Gold Medalist), DU',
      experience: '14+ Years Experience',
      bio: 'Specializes in making calculus and algebra intuitive and scoring for board aspirants.',
      quote: 'Mathematics is the language with which God wrote the universe.'
    },
    {
      name: 'Mr. Rajesh Verma',
      role: 'Chemistry Expert',
      qualification: 'B.Tech, IIT Roorkee',
      experience: '12+ Years Experience',
      bio: 'Expert in Organic and Physical Chemistry with student success rate of 99% in board exams.',
      quote: 'Chemistry is fun when you connect reactions to everyday life.'
    },
    {
      name: 'Dr. Priya Nair',
      role: 'Biology & NEET Mentor',
      qualification: 'MBBS, AIIMS Delhi',
      experience: '10+ Years Experience',
      bio: 'Passionate medical professional guiding future doctors through NCERT mastery.',
      quote: 'Every biological process is a masterpiece of natural engineering.'
    }
  ];

  const testimonials = [
    {
      name: 'Rahul Sharma',
      achievement: '98.4% in CBSE Class 12 Boards',
      college: 'Currently at IIT Bombay (Computer Science)',
      text: 'Ambition Tuition Classes provided the exact discipline, rigorous test practice, and personalized attention I needed. The faculty never gave up on my doubts.',
      parent: 'Mr. Arvind Sharma (Parent)'
    },
    {
      name: 'Ananya Rao',
      achievement: '99.2 Percentile in NEET UG',
      college: 'Currently at AIIMS, New Delhi',
      text: 'The biology concept maps and physics numerical problem-solving sessions at Ambition were game-changers for my NEET preparation.',
      parent: 'Mrs. Geeta Rao (Parent)'
    },
    {
      name: 'Kabir Mehra',
      achievement: '96.8% in ICSE Class 10',
      college: 'Senior Secondary Science Topper',
      text: 'The small batch size ensured teachers knew my exact weak spots. The regular mock exams removed all exam fear.',
      parent: 'Mr. Vikram Mehra (Parent)'
    }
  ];

  const scheduleTable = [
    { day: 'Monday', grade: 'Grade 10 (CBSE)', subject: 'Mathematics (Trigonometry & Calculus)', time: '5:00 PM - 6:30 PM', teacher: 'Prof. Sunita Sharma' },
    { day: 'Monday', grade: 'Grade 12 (Science)', subject: 'Physics (Electromagnetism)', time: '6:45 PM - 8:45 PM', teacher: 'Dr. Ramesh Kumar' },
    { day: 'Tuesday', grade: 'Grade 9 Foundation', subject: 'Science (Atom & Molecules)', time: '4:30 PM - 6:00 PM', teacher: 'Mr. Rajesh Verma' },
    { day: 'Tuesday', grade: 'Grade 11 (Science)', subject: 'Chemistry (Organic Reaction Mechanisms)', time: '6:30 PM - 8:30 PM', teacher: 'Mr. Rajesh Verma' },
    { day: 'Wednesday', grade: 'Grade 8 Middle', subject: 'Mathematics (Algebraic Identities)', time: '4:00 PM - 5:30 PM', teacher: 'Prof. Sunita Sharma' },
    { day: 'Wednesday', grade: 'Grade 12 NEET', subject: 'Biology (Genetics & Evolution)', time: '6:00 PM - 8:00 PM', teacher: 'Dr. Priya Nair' },
    { day: 'Thursday', grade: 'Grade 10 Board Spec', subject: 'Physics (Light & Optics)', time: '5:00 PM - 6:30 PM', teacher: 'Dr. Ramesh Kumar' },
    { day: 'Friday', grade: 'All Batches', subject: 'Weekly Doubt Clearing & Revision Marathon', time: '4:00 PM - 7:00 PM', teacher: 'All Expert Faculty' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-600 selection:text-white font-sans antialiased">
      
      {/* TOP BAR CONTRACT: Zone 1 (Brand), Zone 2 (Nav Links), Zone 3 (Primary Action) */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 lg:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          
          {/* Zone 1: Brand title, one line */}
          <a href="#" className="flex items-center gap-2.5 text-slate-900 group">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-600/20 group-hover:scale-105 transition-transform">
              A
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight whitespace-nowrap shrink-0 block text-slate-900 leading-none">
                Ambition Tuition Classes
              </span>
              <span className="text-[11px] text-slate-500 font-medium tracking-wide uppercase mt-0.5 block">
                Excellence in Education
              </span>
            </div>
          </a>

          {/* Zone 2: 4-5 nav links, 1-2 word labels, single-line */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#courses" className="hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0">Courses</a>
            <a href="#calculator" className="hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0">Fee Calculator</a>
            <a href="#ai-tutor" className="hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 text-indigo-700 font-semibold">
              <Sparkles className="w-4 h-4 text-indigo-600" /> AI Tutor
            </a>
            <a href="#faculty" className="hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0">Faculty</a>
            <a href="#schedule" className="hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0">Schedule</a>
            <a href="#testimonials" className="hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0">Toppers</a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => setDemoModalOpen(true)}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Free Demo Class
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-indigo-600"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl py-4 px-6 flex flex-col gap-4 animate-in slide-in-from-top-2 duration-200">
            <a href="#courses" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-700 hover:text-indigo-600 py-1">Courses & Grades</a>
            <a href="#calculator" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-700 hover:text-indigo-600 py-1">Fee Calculator</a>
            <a href="#ai-tutor" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-indigo-700 font-semibold py-1 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" /> AI Doubt Solver
            </a>
            <a href="#faculty" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-700 hover:text-indigo-600 py-1">Expert Faculty</a>
            <a href="#schedule" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-700 hover:text-indigo-600 py-1">Class Schedule</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-700 hover:text-indigo-600 py-1">Toppers & Reviews</a>
            <button 
              onClick={() => { setMobileMenuOpen(false); setDemoModalOpen(true); }}
              className="w-full py-3 text-sm font-semibold text-white bg-indigo-600 rounded-xl text-center shadow-md mt-2"
            >
              Book Free Demo Class
            </button>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-900 text-white py-20 lg:py-28 px-6 lg:px-12">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#818cf8_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            
            {/* Unboxed clean metadata kicker */}
            <div className="inline-flex items-center gap-2 text-indigo-300 text-xs font-semibold tracking-wider uppercase bg-indigo-950/80 border border-indigo-800/60 px-3.5 py-1.5 rounded-full">
              <span>Admissions Open 2026-27</span>
              <span aria-hidden="true">·</span>
              <span>Grades 6 to 12</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight" style={{ textWrap: 'balance' }}>
              Empowering Young Minds to Achieve Academic Excellence
            </h1>

            <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
              Premier coaching and personalized tuition for CBSE, ICSE, and State Boards, alongside rigorous JEE/NEET Foundation. Learn from seasoned IIT & NIT alumni dedicated to your child's success.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button 
                onClick={() => setDemoModalOpen(true)}
                className="px-7 py-3.5 text-sm font-semibold text-indigo-950 bg-white hover:bg-slate-100 rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>Book Free Demo Class</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <a 
                href="#courses"
                className="px-7 py-3.5 text-sm font-semibold text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl transition-all"
              >
                Explore Courses
              </a>
            </div>

            {/* Quick Proof Points */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-slate-800">
              <div>
                <div className="text-2xl lg:text-3xl font-extrabold text-white tabular-nums">98%</div>
                <div className="text-xs text-slate-400 mt-0.5">Board Success Rate</div>
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-extrabold text-white tabular-nums">500+</div>
                <div className="text-xs text-slate-400 mt-0.5">Top Scorers (90%+)</div>
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-extrabold text-white tabular-nums">15+</div>
                <div className="text-xs text-slate-400 mt-0.5">Expert Faculty</div>
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-extrabold text-white tabular-nums">12 Yrs</div>
                <div className="text-xs text-slate-400 mt-0.5">Academic Excellence</div>
              </div>
            </div>

          </div>

          {/* Right Column: Feature Highlight Card */}
          <div className="lg:col-span-5">
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl relative backdrop-blur-md">
              <div className="absolute -top-3 right-6 bg-indigo-600 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Limited Seats
              </div>

              <h3 className="text-xl font-bold text-white mb-2">New Batch Enrollments</h3>
              <p className="text-sm text-slate-300 mb-6">
                Special foundation batches starting next week. Small batch sizes (max 15 students) for individual attention.
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-indigo-500/20 text-indigo-400 rounded-lg mt-0.5">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Daily Doubt Clearing</div>
                    <div className="text-xs text-slate-400">One-on-one attention after every class module</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-indigo-500/20 text-indigo-400 rounded-lg mt-0.5">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Comprehensive Study Material</div>
                    <div className="text-xs text-slate-400">NCERT mapped notes, formula booklets & PYQs</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-indigo-500/20 text-indigo-400 rounded-lg mt-0.5">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Parent Progress Updates</div>
                    <div className="text-xs text-slate-400">Weekly test score reports sent directly via WhatsApp</div>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setDemoModalOpen(true)}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl transition-all shadow-md shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Reserve Free Trial Seat</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* COURSES & GRADES SECTION */}
      <section id="courses" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-indigo-600 text-xs font-semibold tracking-wider uppercase mb-2">Our Programs</div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl" style={{ textWrap: 'balance' }}>
            Structured Tuition Programs for Every Academic Milestone
          </h2>
          <p className="text-base text-slate-600 mt-3">
            Choose your grade level and board to explore tailored curriculum designed for conceptual clarity and top-tier board scores.
          </p>

          {/* Filter Tabs (Interactive buttons) */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8 p-1.5 bg-slate-200/70 rounded-2xl max-w-2xl mx-auto">
            <button 
              onClick={() => setActiveCourseTab('all')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${activeCourseTab === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              All Programs
            </button>
            <button 
              onClick={() => setActiveCourseTab('middle')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${activeCourseTab === 'middle' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Middle School (6-8)
            </button>
            <button 
              onClick={() => setActiveCourseTab('high')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${activeCourseTab === 'high' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              High School (9-10)
            </button>
            <button 
              onClick={() => setActiveCourseTab('senior')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${activeCourseTab === 'senior' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Senior Secondary (11-12)
            </button>
            <button 
              onClick={() => setActiveCourseTab('competitive')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${activeCourseTab === 'competitive' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              JEE / NEET Foundation
            </button>
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredCourses.map((course) => (
            <div 
              key={course.id}
              className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${course.color}`}>
                    {course.grades}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {course.boards}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {course.title}
                </h3>

                <p className="text-sm font-medium text-slate-700 mb-4 pb-4 border-b border-slate-100">
                  <span className="text-slate-400 font-normal">Subjects:</span> {course.subjects}
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-2.5 text-xs text-slate-600">
                    <Clock className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{course.timing}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-600">
                    <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{course.highlight}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">Small Batches (Max 15)</span>
                <button 
                  onClick={() => setDemoModalOpen(true)}
                  className="px-4 py-2 text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Enroll Inquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE AI TUTOR SECTION */}
      <section id="ai-tutor" className="py-20 bg-indigo-950 text-white px-6 lg:px-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-indigo-300 text-xs font-semibold tracking-wider uppercase bg-indigo-900 border border-indigo-700/60 px-3.5 py-1.5 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Ambition AI Doubt Solver</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Stuck on a Doubt? Ask Ambition AI Tutor Instantly.
            </h2>
            <p className="text-sm text-slate-300 mt-3">
              Type any Math, Physics, Chemistry, or Biology question below. Get step-by-step master explanations powered by advanced AI and reviewed by our faculty.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <form onSubmit={handleAiDoubtSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Select Subject</label>
                  <select 
                    value={aiSubject} 
                    onChange={(e) => setAiSubject(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Biology">Biology</option>
                    <option value="Computer Science">Computer Science</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Student Grade Level</label>
                  <select 
                    value={aiGrade} 
                    onChange={(e) => setAiGrade(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Grade 6">Grade 6</option>
                    <option value="Grade 7">Grade 7</option>
                    <option value="Grade 8">Grade 8</option>
                    <option value="Grade 9">Grade 9</option>
                    <option value="Grade 10">Grade 10</option>
                    <option value="Grade 11">Grade 11</option>
                    <option value="Grade 12">Grade 12</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Your Question or Doubt</label>
                <textarea 
                  rows={3}
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  placeholder="e.g., Explain Newton's Third Law of Motion with everyday examples, or How do I solve quadratic equations by factoring?"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-indigo-500 placeholder-slate-500 resize-none"
                  required
                />
              </div>

              <button 
                type="submit"
                disabled={aiLoading}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 text-white font-semibold text-sm rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                {aiLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Analyzing & Solving Doubt...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Get Instant AI Explanation</span>
                  </>
                )}
              </button>
            </form>

            {aiError && (
              <div className="mt-6 p-4 bg-red-950/60 border border-red-800 rounded-xl text-red-200 text-sm">
                {aiError}
              </div>
            )}

            {aiAnswer && (
              <div className="mt-8 p-6 bg-slate-800/90 border border-slate-700 rounded-xl animate-in fade-in duration-300">
                <div className="flex items-center gap-2 text-indigo-400 font-semibold text-xs uppercase tracking-wider mb-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Ambition AI Tutor Explanation</span>
                </div>
                <div className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap font-sans">
                  {aiAnswer}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* INTERACTIVE FEE & SCHOLARSHIP CALCULATOR */}
      <section id="calculator" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-indigo-600 text-xs font-semibold tracking-wider uppercase mb-2">Transparent Pricing</div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl" style={{ textWrap: 'balance' }}>
            Fee & Scholarship Calculator
          </h2>
          <p className="text-base text-slate-600 mt-3">
            Calculate your estimated monthly tuition fee based on grade and number of subjects. Qualify for our Ambition Scholarship Test for up to 30% fee waivers!
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-10 shadow-sm max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Select Grade Level</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: '6-8', label: 'Grades 6-8' },
                  { id: '9-10', label: 'Grades 9-10' },
                  { id: '11-12', label: 'Grades 11-12' }
                ].map(g => (
                  <button
                    key={g.id}
                    onClick={() => setCalcGrade(g.id)}
                    className={`py-2.5 px-3 text-xs font-semibold rounded-xl border transition-all ${calcGrade === g.id ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Number of Subjects Enrolled ({calcSubjects})</label>
              <input 
                type="range" 
                min={1} 
                max={5} 
                step={1}
                value={calcSubjects}
                onChange={(e) => setCalcSubjects(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>1 Subject</span>
                <span>3 Subjects</span>
                <span>All 5 Subjects</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Ambition Scholarship Test Score ({calcScholarship}%)</label>
              <input 
                type="range" 
                min={50} 
                max={100} 
                step={5}
                value={calcScholarship}
                onChange={(e) => setCalcScholarship(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>50% (No waiver)</span>
                <span>80% (20% Off)</span>
                <span>95%+ (30% Off)</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-indigo-50 border border-indigo-100 rounded-2xl p-6 text-center flex flex-col justify-between h-full">
            <div>
              <div className="text-xs font-semibold text-indigo-700 uppercase tracking-wider mb-1">Estimated Tuition Investment</div>
              <div className="text-4xl font-extrabold text-indigo-950 mt-2 tabular-nums">
                ₹{finalMonthlyFee.toLocaleString('en-IN')} <span className="text-sm font-normal text-indigo-700">/ month</span>
              </div>
              {scholarshipDiscount > 0 && (
                <div className="inline-block mt-3 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                  {(scholarshipDiscount * 100)}% Scholarship Applied!
                </div>
              )}
            </div>

            <div className="space-y-3 mt-6">
              <div className="text-xs text-slate-600 text-left space-y-1">
                <div className="flex justify-between"><span>Base Rate:</span> <span>₹{baseFeePerSubject}/subject</span></div>
                <div className="flex justify-between"><span>Selected Subjects:</span> <span>{calcSubjects}</span></div>
                <div className="flex justify-between font-semibold text-indigo-900 border-t border-indigo-200 pt-1"><span>Net Monthly Fee:</span> <span>₹{finalMonthlyFee}</span></div>
              </div>

              <button 
                onClick={() => setDemoModalOpen(true)}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-md transition-all cursor-pointer"
              >
                Claim This Fee & Enroll
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* EXPERT FACULTY SECTION */}
      <section id="faculty" className="py-20 bg-slate-100 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-indigo-600 text-xs font-semibold tracking-wider uppercase mb-2">World-Class Mentorship</div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl" style={{ textWrap: 'balance' }}>
              Learn Directly From IIT & NIT Alumni and Subject Masters
            </h2>
            <p className="text-base text-slate-600 mt-3">
              Our faculty members bring decades of teaching excellence and infectious passion for learning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {faculty.map((fac, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="w-16 h-16 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xl flex items-center justify-center mb-4 mx-auto">
                    {fac.name.split(' ').pop()?.[0]}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 text-center mb-1">{fac.name}</h3>
                  <div className="text-xs font-semibold text-indigo-600 text-center mb-2">{fac.role}</div>
                  <div className="text-xs text-slate-500 text-center font-medium mb-3">{fac.qualification}</div>
                  
                  <div className="text-xs text-slate-600 text-center mb-4 bg-slate-50 py-1.5 px-3 rounded-lg border border-slate-200">
                    {fac.experience}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {fac.bio}
                  </p>
                </div>

                <blockquote className="text-[11px] italic text-slate-500 border-t border-slate-100 pt-3 text-center">
                  "{fac.quote}"
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WEEKLY CLASS SCHEDULE PREVIEW */}
      <section id="schedule" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-indigo-600 text-xs font-semibold tracking-wider uppercase mb-2">Timetable</div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl" style={{ textWrap: 'balance' }}>
            Weekly Batch Schedule
          </h2>
          <p className="text-base text-slate-600 mt-3">
            Structured evening batches designed so students can balance school hours and self-study efficiently.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  <th className="py-4 px-6">Day</th>
                  <th className="py-4 px-6">Grade / Batch</th>
                  <th className="py-4 px-6">Subject & Topic</th>
                  <th className="py-4 px-6">Timing</th>
                  <th className="py-4 px-6">Faculty Mentor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {scheduleTable.map((item, index) => (
                  <tr key={index} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6 font-semibold text-slate-900">{item.day}</td>
                    <td className="py-4 px-6 text-indigo-600 font-medium">{item.grade}</td>
                    <td className="py-4 px-6 text-slate-800">{item.subject}</td>
                    <td className="py-4 px-6 text-slate-600 tabular-nums">{item.time}</td>
                    <td className="py-4 px-6 text-slate-600">{item.teacher}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* TOPPERS & TESTIMONIALS */}
      <section id="testimonials" className="py-20 bg-slate-900 text-white px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-indigo-400 text-xs font-semibold tracking-wider uppercase mb-2">Success Stories</div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ textWrap: 'balance' }}>
              Proven Track Record of State & Board Toppers
            </h2>
            <p className="text-base text-slate-300 mt-3">
              Hear what our successful students and proud parents have to say about Ambition Tuition Classes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-slate-800 border border-slate-700 rounded-2xl p-8 flex flex-col justify-between shadow-xl">
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6 italic">
                    "{t.text}"
                  </p>
                </div>

                <div className="border-t border-slate-700 pt-4">
                  <div className="text-sm font-bold text-white">{t.name}</div>
                  <div className="text-xs text-indigo-400 font-medium">{t.achievement}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{t.college}</div>
                  <div className="text-[11px] text-slate-500 mt-1">{t.parent}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-16 px-6 lg:px-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-white">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-lg">
                A
              </div>
              <span className="text-lg font-bold tracking-tight">Ambition Tuition Classes</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Dedicated to fostering academic brilliance, conceptual mastery, and lifelong confidence in students from Grade 6 to 12.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#courses" className="hover:text-white transition-colors">Our Courses</a></li>
              <li><a href="#calculator" className="hover:text-white transition-colors">Fee Calculator</a></li>
              <li><a href="#ai-tutor" className="hover:text-white transition-colors">AI Doubt Solver</a></li>
              <li><a href="#faculty" className="hover:text-white transition-colors">Expert Faculty</a></li>
              <li><a href="#schedule" className="hover:text-white transition-colors">Class Schedule</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Programs</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#courses" className="hover:text-white transition-colors">Middle School Foundation (6-8)</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">High School Board Prep (9-10)</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">Senior Secondary Science (11-12)</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">JEE / NEET Foundation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact Us</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>Ambition Tower, Near Central Market, Academic Block, New Delhi - 110001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>+91 (011) 2345-6789 / +91 98765-43210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>admissions@ambitiontuition.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Ambition Tuition Classes. All rights reserved. Built with academic excellence.
        </div>
      </footer>

      {/* DEMO CLASS BOOKING MODAL */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => { setDemoModalOpen(false); setDemoFormSubmitted(false); }}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {demoFormSubmitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Demo Class Booked Successfully!</h3>
                <p className="text-xs text-slate-600">
                  Thank you, <span className="font-semibold text-slate-900">{demoName || 'Student'}</span>. Our academic counselor will call you shortly at <span className="font-semibold text-slate-900">{demoPhone || 'your number'}</span> with your schedule details.
                </p>
                <button 
                  onClick={() => { setDemoModalOpen(false); setDemoFormSubmitted(false); }}
                  className="mt-4 px-6 py-2.5 bg-indigo-600 text-white font-semibold text-xs rounded-xl shadow-md"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">Free Trial Session</span>
                  <h3 className="text-xl font-bold text-slate-900 mt-1">Book Your Free Demo Class</h3>
                  <p className="text-xs text-slate-500 mt-1">Experience our interactive teaching methodology firsthand.</p>
                </div>

                <form onSubmit={handleDemoSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Student Full Name</label>
                    <input 
                      type="text" 
                      value={demoName}
                      onChange={(e) => setDemoName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Parent/Guardian Name</label>
                    <input 
                      type="text" 
                      value={demoParent}
                      onChange={(e) => setDemoParent(e.target.value)}
                      placeholder="e.g. Mr. Rajesh Sharma"
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">WhatsApp / Contact Phone</label>
                    <input 
                      type="tel" 
                      value={demoPhone}
                      onChange={(e) => setDemoPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Grade Level</label>
                      <select 
                        value={demoGrade}
                        onChange={(e) => setDemoGrade(e.target.value)}
                        className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                      >
                        <option value="Grade 8">Grade 8</option>
                        <option value="Grade 9">Grade 9</option>
                        <option value="Grade 10">Grade 10</option>
                        <option value="Grade 11">Grade 11</option>
                        <option value="Grade 12">Grade 12</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Target Interest</label>
                      <select 
                        value={demoSubject}
                        onChange={(e) => setDemoSubject(e.target.value)}
                        className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                      >
                        <option value="Mathematics">Mathematics</option>
                        <option value="Science / Physics">Science / Physics</option>
                        <option value="Chemistry & Biology">Chemistry & Biology</option>
                        <option value="JEE / NEET Foundation">JEE/NEET Foundation</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-md transition-all mt-4 cursor-pointer"
                  >
                    Confirm Demo Booking
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Floating Action Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-slate-200 z-40 px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
        <a 
          href="tel:+919876543210"
          className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-xs rounded-xl flex items-center justify-center gap-2"
        >
          <Phone className="w-4 h-4 text-indigo-600" />
          <span>Call Now</span>
        </a>
        <button 
          onClick={() => setDemoModalOpen(true)}
          className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Book Demo</span>
        </button>
      </div>

    </div>
  );
}
