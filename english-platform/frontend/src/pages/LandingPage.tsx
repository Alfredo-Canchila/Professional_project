import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Star, Award, CheckCircle2, ChevronRight, UserCircle, Check, Briefcase, Mic2, MessageSquare, FileText, Users, TrendingUp } from 'lucide-react';
import { TranslatableText } from '../components/ui/TranslatableText';
import api from '../utils/api';

const LandingPage = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const testimonials = [
    { name: "Avril Lucia", textEn: "Brainny English changed the way I learn. The classes are dynamic and highly effective.", textEs: "Brainny English cambió mi forma de aprender. Las clases son dinámicas y muy efectivas." },
    { name: "Libia Andrea", textEn: "Excellent methodology. The teacher has incredible patience and adapts classes to my level.", textEs: "Excelente metodología. El profesor tiene una paciencia increíble y adapta las clases a mi nivel." },
    { name: "Diela Guzmán", textEn: "Learning English was never this easy. 100% recommended for those seeking quality.", textEs: "Aprender inglés nunca fue tan fácil. Recomendado 100% para quienes buscan calidad." },
    { name: "Armando Canchila", textEn: "The interactive tools and the teacher's experience make every lesson worth it.", textEs: "Las herramientas interactivas y la experiencia del docente hacen que cada lección valga la pena." },
    { name: "Abraham Y Aharom", textEn: "We love learning together here. The A1 and A2 content is super clear and fun.", textEs: "Nos encanta aprender juntos aquí. Los contenidos de A1 y A2 son súper claros y divertidos." }
  ];

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary-100 selection:text-primary-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-background/80 backdrop-blur-md z-50 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3">
              <div className="soft-ui-box p-3 h-12 w-12 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary-600" />
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary">
                Brainny English
              </span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#features" className="text-gray-600 hover:text-primary-600 font-medium transition-colors hidden md:block">
                <TranslatableText en="Methodology" es="Metodología" />
              </a>
              <a href="#teacher" className="text-gray-600 hover:text-primary-600 font-medium transition-colors hidden md:block">
                <TranslatableText en="Our Teacher" es="Nuestro Docente" />
              </a>
              <a href="#testimonials" className="text-gray-600 hover:text-primary-600 font-medium transition-colors hidden md:block">
                <TranslatableText en="Testimonials" es="Testimonios" />
              </a>
              <a href="#professional" className="text-gray-600 hover:text-primary-600 font-medium transition-colors hidden md:block">
                <TranslatableText en="Professional English" es="Inglés Profesional" />
              </a>
              <a href="#contact" className="text-gray-600 hover:text-primary-600 font-medium transition-colors hidden md:block">
                <TranslatableText en="Contact" es="Contacto" />
              </a>
              <Link
                to="/login"
                className="soft-ui-box px-6 py-2.5 font-bold text-primary-600 hover:text-primary-500 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <TranslatableText en="Login" es="Inicia Sesión" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary-400 opacity-20 blur-[100px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white shadow-soft-ui-sm text-primary-700 font-medium text-sm mb-8">
            <Star className="h-4 w-4 fill-current text-yellow-500" />
            <TranslatableText 
              en="The best platform to master English" 
              es="La mejor plataforma para dominar el inglés" 
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-foreground tracking-tight leading-tight mb-8">
            <TranslatableText 
              en="Master real English" 
              es="Domina el inglés real" 
              underline={false}
            /> <br />
            <TranslatableText 
              en="easy and connected with you" 
              es="fácil y conectado contigo" 
              textClassName="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary"
              underline={false}
            />
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
            <TranslatableText 
              en="Premium educational platform for A1 and A2 levels. Learn at your own pace with an expert teacher, interactive modules, and real-time tracking." 
              es="Plataforma educativa premium para niveles A1 y A2. Aprende a tu ritmo con un docente experto, módulos interactivos y seguimiento en tiempo real." 
            />
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/register"
              className="px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 rounded-full shadow-lg shadow-primary-500/30 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              <TranslatableText en="Start your journey" es="Comienza tu aprendizaje" underline={false} /> 
              <ChevronRight className="h-5 w-5" />
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 text-lg font-bold rounded-full text-gray-700 bg-white border-2 border-gray-200 hover:border-primary-300 hover:bg-gray-50 flex items-center justify-center transition-all shadow-sm hover:shadow"
            >
              <TranslatableText en="I already have an account" es="Ya tengo una cuenta" underline={false} />
            </Link>
          </div>
        </div>
      </div>

      {/* Levels and Features */}
      <div id="features" className="py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">
              <TranslatableText en="Specialized in building your solid foundation" es="Especializados en construir tus bases sólidas" />
            </h2>
            <p className="mt-4 text-lg text-gray-600 font-medium">
              <TranslatableText en="Our core levels designed for you to speak from day one." es="Nuestros niveles principales diseñados para que hables desde el primer día." />
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            <div className="soft-ui-box bg-background p-10 border border-transparent hover:border-primary-200 group transition-all">
              <div className="w-16 h-16 bg-white shadow-soft-ui-sm rounded-2xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform">
                <span className="text-3xl font-extrabold text-blue-500">A1</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                <TranslatableText en="Beginner Level" es="Nivel Principiante" />
              </h3>
              <p className="text-gray-600 mb-6 min-h-[80px]">
                <TranslatableText 
                  en="Learn to communicate in everyday situations, introduce yourself, and understand frequent expressions for daily use." 
                  es="Aprende a comunicarte en situaciones cotidianas, preséntate a ti mismo y entiende expresiones frecuentes de uso diario." 
                />
              </p>
              <ul className="space-y-4">
                {[
                  {en: 'Base vocabulary', es: 'Vocabulario base'}, 
                  {en: 'Grammar structures', es: 'Estructuras gramaticales'}, 
                  {en: 'Basic listening comprehension', es: 'Comprensión oral básica'}
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                    <div className="soft-ui-box bg-white p-1 rounded-full"><CheckCircle2 className="h-5 w-5 text-primary-500" /></div> 
                    <TranslatableText en={item.en} es={item.es} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="soft-ui-box bg-background p-10 border border-transparent hover:border-primary-200 group transition-all">
              <div className="w-16 h-16 bg-white shadow-soft-ui-sm rounded-2xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform">
                <span className="text-3xl font-extrabold text-primary-600">A2</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                <TranslatableText en="Elementary Level" es="Nivel Básico" />
              </h3>
              <p className="text-gray-600 mb-6 min-h-[80px]">
                <TranslatableText 
                  en="Develop skills to describe your environment, share past experiences, and maintain direct conversations." 
                  es="Desarrolla habilidades para describir tu entorno, contar experiencias del pasado y mantener conversaciones directas." 
                />
              </p>
              <ul className="space-y-4">
                {[
                  {en: 'Complex verb tenses', es: 'Tiempos verbales complejos'}, 
                  {en: 'Interactive readings', es: 'Lecturas interactivas'}, 
                  {en: 'Fluency in routines', es: 'Fluidez en rutinas'}
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                    <div className="soft-ui-box bg-white p-1 rounded-full"><CheckCircle2 className="h-5 w-5 text-primary-500" /></div> 
                    <TranslatableText en={item.en} es={item.es} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ===== PROFESSIONAL ENGLISH SECTION ===== */}
      <div id="professional" className="py-28 relative overflow-hidden">
        {/* Dark premium background */}
        <div className="absolute inset-0 bg-[#0d1117]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(99,102,241,0.18),transparent_60%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(16,185,129,0.12),transparent_60%)] pointer-events-none" />
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Badge */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-sm">
              <Briefcase className="h-4 w-4 text-indigo-400" />
              <span className="text-indigo-300 font-bold text-sm tracking-widest uppercase">
                <TranslatableText en="New · Premium Sessions" es="Nuevo · Sesiones Premium" />
              </span>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              <span className="text-white">Professional </span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">
                English
              </span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
              <TranslatableText
                en="Elevate your career with targeted sessions designed to master professional communication in English."
                es="Eleva tu carrera con sesiones diseñadas para dominar la comunicación profesional en inglés."
              />
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              {
                icon: <MessageSquare className="w-6 h-6" />,
                color: 'from-indigo-500 to-indigo-600',
                glow: 'shadow-indigo-500/20',
                titleEn: 'Job Interview Simulation',
                titleEs: 'Simulación de Entrevistas',
                descEn: 'Practice real interview scenarios with expert feedback. Ace your next English-language job interview with confidence.',
                descEs: 'Practica escenarios de entrevistas reales con retroalimentación experta. Supera tu próxima entrevista con confianza.',
                tagsEn: ['Q&A practice', 'Body language', 'Vocabulary'],
                tagsEs: ['Práctica de preguntas', 'Lenguaje corporal', 'Vocabulario'],
              },
              {
                icon: <Mic2 className="w-6 h-6" />,
                color: 'from-purple-500 to-purple-600',
                glow: 'shadow-purple-500/20',
                titleEn: 'Speech & Presentation',
                titleEs: 'Discursos y Presentaciones',
                descEn: 'Simulate public speaking in English. Master tone, pacing, and executive presence for high-impact presentations.',
                descEs: 'Simula oratoria en inglés. Domina el tono, el ritmo y la presencia ejecutiva para presentaciones de alto impacto.',
                tagsEn: ['Public speaking', 'Pitch deck', 'Persuasion'],
                tagsEs: ['Oratoria pública', 'Pitch deck', 'Persuasión'],
              },
              {
                icon: <TrendingUp className="w-6 h-6" />,
                color: 'from-emerald-500 to-emerald-600',
                glow: 'shadow-emerald-500/20',
                titleEn: 'Pronunciation Clinic',
                titleEs: 'Clínica de Pronunciación',
                descEn: 'Targeted drills to eliminate accent barriers. Speak clearly and be understood in any professional setting worldwide.',
                descEs: 'Ejercicios para eliminar barreras de acento. Habla con claridad y sé comprendido en cualquier entorno profesional.',
                tagsEn: ['IPA training', 'Intonation', 'Clarity'],
                tagsEs: ['Entrenamiento IPA', 'Entonación', 'Claridad'],
              },
              {
                icon: <FileText className="w-6 h-6" />,
                color: 'from-amber-500 to-orange-500',
                glow: 'shadow-amber-500/20',
                titleEn: 'Business Writing',
                titleEs: 'Escritura Corporativa',
                descEn: 'Craft compelling emails, reports, and proposals. Learn the structure and tone that decision-makers respond to.',
                descEs: 'Redacta correos, informes y propuestas convincentes. Aprende la estructura y el tono que responden los tomadores de decisiones.',
                tagsEn: ['Email etiquette', 'Reports', 'Proposals'],
                tagsEs: ['Etiqueta de email', 'Informes', 'Propuestas'],
              },
              {
                icon: <Users className="w-6 h-6" />,
                color: 'from-rose-500 to-pink-500',
                glow: 'shadow-rose-500/20',
                titleEn: 'Meetings & Negotiation',
                titleEs: 'Reuniones y Negociación',
                descEn: 'Role-play boardroom negotiations, virtual meetings, and cross-cultural business interactions in real time.',
                descEs: 'Simula negociaciones, reuniones virtuales e interacciones empresariales multiculturales en tiempo real.',
                tagsEn: ['Role-play', 'Diplomacy', 'Leadership'],
                tagsEs: ['Role-play', 'Diplomacia', 'Liderazgo'],
              },
              {
                icon: <Star className="w-6 h-6" />,
                color: 'from-sky-500 to-cyan-500',
                glow: 'shadow-sky-500/20',
                titleEn: 'Vocabulary & Networking',
                titleEs: 'Vocabulario y Networking',
                descEn: 'Master industry-specific vocabulary and small-talk techniques to build powerful professional connections.',
                descEs: 'Domina el vocabulario de tu industria y las técnicas de conversación para construir conexiones profesionales poderosas.',
                tagsEn: ['Industry terms', 'Small talk', 'Conferences'],
                tagsEs: ['Términos de industria', 'Conversación', 'Conferencias'],
              },
            ].map((card, i) => (
              <div
                key={i}
                className={`group relative rounded-2xl border border-white/[0.06] bg-white/[0.04] backdrop-blur-sm p-7 hover:bg-white/[0.08] hover:border-white/[0.12] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${card.glow}`}
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {card.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-3">
                  <TranslatableText en={card.titleEn} es={card.titleEs} />
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  <TranslatableText en={card.descEn} es={card.descEs} />
                </p>
                <div className="flex flex-wrap gap-2">
                  {card.tagsEn.map((tag, j) => (
                    <span key={j} className="px-3 py-1 rounded-full text-xs font-bold bg-white/[0.06] text-gray-400 border border-white/[0.08]">
                      <TranslatableText en={tag} es={card.tagsEs[j]} />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {[
              { value: '1:1', labelEn: 'Private sessions', labelEs: 'Sesiones privadas' },
              { value: '100%', labelEn: 'Online & live', labelEs: 'Online y en vivo' },
              { value: 'A2+', labelEn: 'Level required', labelEs: 'Nivel requerido' },
              { value: '60min', labelEn: 'Per session', labelEs: 'Por sesión' },
            ].map((s, i) => (
              <div key={i} className="text-center p-6 rounded-2xl border border-white/[0.06] bg-white/[0.03]">
                <p className="text-3xl font-black text-white mb-1">{s.value}</p>
                <p className="text-gray-500 text-sm font-medium">
                  <TranslatableText en={s.labelEn} es={s.labelEs} />
                </p>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-emerald-600 opacity-90" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent_70%)]" />
            <div className="relative z-10 px-10 py-14 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="text-white text-3xl font-extrabold mb-3">
                  <TranslatableText en="Ready to speak like a professional?" es="¿Listo para hablar como un profesional?" />
                </h3>
                <p className="text-white/70 font-medium max-w-xl">
                  <TranslatableText
                    en="Join our Professional English program and open doors to global opportunities. Book your first session today."
                    es="Únete a nuestro programa de Inglés Profesional y abre puertas a oportunidades globales. Reserva tu primera sesión hoy."
                  />
                </p>
                <ul className="mt-5 space-y-2">
                  {[
                    { en: 'Expert teacher with corporate experience', es: 'Docente experto con experiencia corporativa' },
                    { en: 'Personalized session plan', es: 'Plan de sesiones personalizado' },
                    { en: 'Immediate, actionable feedback', es: 'Retroalimentación inmediata y aplicable' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/90 font-medium text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-300 flex-shrink-0" />
                      <TranslatableText en={item.en} es={item.es} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-shrink-0">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 px-8 py-5 bg-white text-indigo-700 font-black text-lg rounded-2xl hover:bg-gray-50 transition-all shadow-2xl hover:-translate-y-1 hover:scale-105 active:scale-95"
                >
                  <TranslatableText en="Book a Session" es="Reservar Sesión" />
                  <ChevronRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ===== END PROFESSIONAL ENGLISH ===== */}

      {/* Teacher Profile */}
      <div id="teacher" className="py-24 bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="soft-ui-box p-12 bg-white/40 lg:flex items-center justify-between gap-16 border border-white">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
              <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white shadow-sm text-secondary-foreground font-bold text-sm mb-6">
                <Award className="h-5 w-5 text-secondary" />
                <TranslatableText en="Guaranteed Experience" es="Experiencia Garantizada" />
              </div>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
                <TranslatableText en="Learn with a true expert" es="Aprende con un verdadero experto" />
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed font-medium">
                <TranslatableText 
                  en={<>Your education is backed by a <strong>highly qualified teacher with over 10 years of experience</strong> teaching English. The Brainny English methodology is not generic; it's based on years of pedagogical refinement to ensure real results in A1 and A2 levels.</>} 
                  es={<>Tu educación está respaldada por un <strong>docente altamente calificado con más de 10 años de experiencia</strong> enseñando inglés. La metodología de Brainny English no es genérica; está basada en años de perfeccionamiento pedagógico para asegurar resultados reales en los niveles A1 y A2.</>} 
                />
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="soft-ui-box bg-background p-6 rounded-[2rem] text-center border-2 border-white">
                  <h4 className="text-4xl font-black text-primary-600 mb-1">+10</h4>
                  <p className="text-gray-600 font-bold text-sm">
                    <TranslatableText en="Years of experience" es="Años de experiencia" />
                  </p>
                </div>
                <div className="soft-ui-box bg-background p-6 rounded-[2rem] text-center border-2 border-white">
                  <h4 className="text-4xl font-black text-secondary mb-1">100%</h4>
                  <p className="text-gray-600 font-bold text-sm">
                    <TranslatableText en="Accompaniment" es="Acompañamiento" />
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative lg:pl-10">
               <div className="aspect-[4/3] soft-ui-box bg-background flex items-center justify-center overflow-hidden border-4 border-white relative z-10 w-full max-w-md mx-auto">
                  <div className="text-center p-8 bg-gradient-to-tr from-white to-background w-full h-full flex flex-col justify-center items-center">
                    <div className="w-40 h-40 rounded-full soft-ui-box bg-white flex items-center justify-center mb-6">
                      <UserCircle className="h-24 w-24 text-primary-300" />
                    </div>
                    <p className="text-gray-900 font-extrabold text-2xl">Alfredo Canchila</p>
                    <p className="text-primary-600 font-bold mt-1">A1 & A2 Specialist</p>
                  </div>
               </div>
               
               {/* Decorative elements */}
               <div className="absolute -bottom-6 left-0 lg:left-6 bg-white p-5 rounded-2xl shadow-soft-ui-sm flex items-center gap-4 z-20">
                 <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                   <Star className="h-6 w-6 text-secondary fill-current" />
                 </div>
                 <div>
                   <p className="font-extrabold text-gray-900">Top Rated</p>
                   <p className="text-sm font-medium text-gray-500">
                     <TranslatableText en="Academic excellence" es="Excelencia académica" />
                   </p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div id="testimonials" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <TranslatableText en="What our students say" es="Lo que dicen nuestros estudiantes" />
            </h2>
            <p className="text-gray-500 font-medium text-lg">
              <TranslatableText en="Real success stories from the Brainny English community" es="Casos de éxito reales de la comunidad Brainny English" />
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="soft-ui-box bg-background p-8 border-2 border-white hover:-translate-y-1 transition-transform">
                <div className="flex gap-1 mb-6">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-gray-700 font-medium mb-8 text-lg leading-relaxed h-[120px]">
                  "<TranslatableText en={testimonial.textEn} es={testimonial.textEs} />"
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 soft-ui-box bg-primary-100 flex items-center justify-center text-primary-600 font-black text-xl border-2 border-white">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm font-bold text-gray-500">
                      <TranslatableText en="Brainny Student" es="Estudiante Brainny" />
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form Section */}
      <div id="contact" className="py-24 bg-primary-50 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="soft-ui-box bg-white p-10 md:p-12 border border-white">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
                <TranslatableText en="Have questions? Let's talk!" es="¿Tienes preguntas? ¡Hablemos!" />
              </h2>
              <p className="text-gray-500 font-medium">
                <TranslatableText 
                  en="Write to us for inquiries, quotes, or to request a free trial class." 
                  es="Escríbenos para consultas, cotizaciones o solicitar una clase de prueba gratuita." 
                />
              </p>
            </div>
            
            {formStatus === 'success' ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-green-800 mb-2">
                  <TranslatableText en="Message Sent Successfully!" es="¡Mensaje enviado con éxito!" />
                </h3>
                <p className="text-green-600 font-medium">
                  <TranslatableText 
                    en="We will get back to you as soon as possible. Thank you for your interest." 
                    es="Nos pondremos en contacto contigo lo más pronto posible. Gracias por tu interés." 
                  />
                </p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="mt-6 px-6 py-2 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors"
                >
                  <TranslatableText en="Send another message" es="Enviar otro mensaje" />
                </button>
              </div>
            ) : (
              <form className="space-y-6 animate-in fade-in duration-500" onSubmit={async (e) => { 
                e.preventDefault(); 
                setFormStatus('submitting');
                try {
                  await api.post('/users/contact/', formData);
                  setFormStatus('success');
                  setFormData({ name: '', email: '', phone: '', message: '' });
                } catch (err) {
                  console.error(err);
                  alert('Error al enviar el mensaje. Por favor intente de nuevo.');
                  setFormStatus('idle');
                }
              }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      <TranslatableText en="Full Name" es="Nombre Completo" />
                    </label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-primary-300 rounded-xl outline-none transition-colors font-medium text-gray-700 focus:bg-white" 
                      placeholder="Ej. Juan Pérez" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      <TranslatableText en="Email Address" es="Correo Electrónico" />
                    </label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-primary-300 rounded-xl outline-none transition-colors font-medium text-gray-700 focus:bg-white" 
                      placeholder="juan@ejemplo.com" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    <TranslatableText en="Phone Number (Optional)" es="Teléfono (Opcional)" />
                  </label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-primary-300 rounded-xl outline-none transition-colors font-medium text-gray-700 focus:bg-white" 
                    placeholder="+57 300 000 0000" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    <TranslatableText en="Message / Request" es="Mensaje / Consulta" />
                  </label>
                  <textarea 
                    rows={4} 
                    className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-primary-300 rounded-xl outline-none transition-colors font-medium text-gray-700 resize-none focus:bg-white" 
                    placeholder="Me gustaría saber más sobre..." 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full py-4 bg-primary-600 text-white font-bold rounded-xl shadow-md hover:bg-primary-500 hover:shadow-lg transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {formStatus === 'submitting' ? (
                    <TranslatableText en="Sending..." es="Enviando..." />
                  ) : (
                    <TranslatableText en="Send Message" es="Enviar Mensaje" />
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer / CTA */}
      <div className="bg-background py-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="soft-ui-box bg-white p-12 text-center border-4 border-background">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
              <TranslatableText en="Ready to transform your English?" es="¿Listo para transformar tu inglés?" />
            </h2>
            <p className="text-xl text-gray-600 font-medium mb-10 max-w-2xl mx-auto">
              <TranslatableText 
                en="Join Brainny English today and start building the future you desire." 
                es="Únete a Brainny English hoy mismo y empieza a construir el futuro que deseas." 
              />
            </p>
            <div className="flex justify-center gap-4">
              <Link
                to="/register"
                className="px-10 py-5 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-black text-lg rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
              >
                <TranslatableText en="Create Free Account" es="Crear Cuenta Gratis" underline={false} />
                <ChevronRight className="w-6 h-6" />
              </Link>
            </div>
            <div className="mt-16 pt-8 border-t border-gray-100">
              <p className="text-sm text-gray-400 font-bold tracking-wide">
                © {new Date().getFullYear()} Brainny English Platform. <TranslatableText en="All rights reserved." es="Todos los derechos reservados." />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
