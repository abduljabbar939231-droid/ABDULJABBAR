import React, { useMemo, useState } from 'react';
import { Search, FileText, Image as ImageIcon, Calculator, Shield, Globe, Code, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const categories = [
  { name: 'SEO Tools', icon: Globe },
  { name: 'PDF Tools', icon: FileText },
  { name: 'Image Tools', icon: ImageIcon },
  { name: 'Calculators', icon: Calculator },
  { name: 'Developer Tools', icon: Code },
  { name: 'Security Tools', icon: Shield },
  { name: 'Utilities', icon: Wrench },
];

const tools = [
  'EMI Calculator','Age Calculator','BMI Calculator','SIP Calculator','GST Calculator','Loan Calculator','Percentage Calculator','Unit Converter','Password Generator','QR Generator','Barcode Generator','Word Counter','Case Converter','Text Repeater','PNG to JPG','JPG to PNG','Image Resizer','JPG to PDF','PDF Merge','PDF Split'
];

// Curated high-tech visuals that resemble AI-generated technical art
const visuals = [
  'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2000&auto=format&fit=crop', // Abstract Tech Hero
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop', // Security/Tech
  'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop', // Engineering/Dev
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop', // Data/Charts
  'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop'  // Hardware/Circuitry
];

export default function MultiToolPlatform() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => tools.filter(t => t.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <div className='min-h-screen bg-slate-50 text-slate-900'>
      <header className='bg-white/80 backdrop-blur-md border-b sticky top-0 z-50'>
        <div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>
          <div className='text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent'>ToolHub Pro</div>
          <div className='flex gap-3'>
            <Button variant='ghost' className="rounded-full">Login</Button>
            <Button className="rounded-full bg-blue-600 hover:bg-blue-700">Sign Up</Button>
          </div>
        </div>
      </header>

      <main>
        <section className='max-w-7xl mx-auto px-6 py-16 lg:py-24'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className='text-5xl lg:text-7xl font-extrabold leading-tight tracking-tight'>
                All-in-One <br />
                <span className="text-blue-600">Professional</span> <br />
                Tool Platform
              </h1>
              <p className='mt-6 text-xl text-slate-600 max-w-lg'>
                SEO, PDF, image, calculators, developer and utility tools in one production-ready dashboard.
              </p>
              <div className='mt-10 relative group'>
                <Search className='absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors' />
                <Input 
                  value={query} 
                  onChange={(e)=>setQuery(e.target.value)} 
                  placeholder='Search 100+ tools...' 
                  className='pl-12 h-16 rounded-2xl border-2 border-slate-200 focus:border-blue-600 bg-white shadow-sm text-lg' 
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-blue-600/10 rounded-[3rem] blur-2xl" />
              <img 
                src={visuals[0]} 
                alt='Professional Tool Dashboard' 
                className='relative rounded-[2.5rem] h-[500px] w-full object-cover shadow-2xl border-4 border-white' 
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </section>

        <section className='bg-slate-100/50 py-20'>
          <div className='max-w-7xl mx-auto px-6'>
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className='text-3xl font-bold tracking-tight'>Browse Categories</h2>
                <p className="text-slate-500 mt-2">Explore our specialized tool sets</p>
              </div>
              <Button variant="link" className="text-blue-600 font-semibold">View All Tools</Button>
            </div>
            <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
              {categories.map((cat, i) => {
                const Icon = cat.icon;
                return (
                  <Card key={cat.name} className='rounded-[2rem] border-0 shadow-sm hover:shadow-md transition-shadow group overflow-hidden'>
                    <CardContent className='p-0'>
                      <div className="h-32 overflow-hidden">
                        <img 
                          src={visuals[(i + 1) % visuals.length]} 
                          className='h-full w-full object-cover group-hover:scale-105 transition-transform duration-500' 
                          alt={cat.name} 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-6">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                          <Icon className='text-blue-600 h-5 w-5' />
                        </div>
                        <div className='text-xl font-bold'>{cat.name}</div>
                        <p className="text-sm text-slate-500 mt-1">Professional tools for {cat.name.toLowerCase()}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className='max-w-7xl mx-auto px-6 py-24'>
          <h2 className='text-3xl font-bold mb-10 tracking-tight'>Featured Tools</h2>
          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-8'>
            {filtered.map((tool, i) => (
              <motion.div 
                key={tool} 
                whileHover={{ y: -8 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.1 }}
              >
                <Card className='rounded-[2rem] shadow-lg border-slate-100 overflow-hidden group h-full flex flex-col'>
                  <CardContent className='p-0 flex-grow'>
                    <div className="h-40 overflow-hidden">
                      <img 
                        src={visuals[i % visuals.length]} 
                        className='h-full w-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100' 
                        alt={tool} 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className='font-bold text-xl mb-2'>{tool}</h3>
                      <p className="text-sm text-slate-500">Industry standard {tool.toLowerCase()} for professionals.</p>
                      <Button className='w-full mt-6 rounded-[1.2rem] bg-slate-900 hover:bg-blue-600 transition-colors h-12'>Open Tool</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section className='max-w-7xl mx-auto px-6 py-12'>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: 'Users', value: '1M+' },
              { label: 'Tools', value: '100+' },
              { label: 'Uptime', value: '99.9%' },
              { label: 'Processing', value: 'Fast' }
            ].map((stat)=>(
              <Card key={stat.label} className="rounded-[2.5rem] border-2 border-slate-100 bg-white/50 backdrop-blur-sm">
                <CardContent className='p-10 text-center'>
                  <div className="text-4xl font-black text-blue-600 mb-2">{stat.value}</div>
                  <div className="text-sm font-bold uppercase tracking-widest text-slate-400">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className='max-w-3xl mx-auto px-6 py-24'>
          <h2 className='text-3xl font-bold mb-10 text-center tracking-tight'>Frequently Asked Questions</h2>
          <div className='space-y-4'>
            {[
              "How do these tools work?",
              "Are my uploads secure?",
              "Can I use all tools for free?",
              "Do you save my data?"
            ].map((q) => (
              <Card key={q} className='rounded-2xl border-slate-100 shadow-sm hover:border-blue-200 transition-colors cursor-pointer'>
                <CardContent className='p-6 flex justify-between items-center font-semibold text-slate-700'>
                  {q}
                  <Wrench size={16} className="text-slate-300" />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className='bg-slate-900 text-white pt-20 pb-10'>
        <div className='max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 border-b border-white/10 pb-12 mb-10'>
          <div className="col-span-1 md:col-span-1">
            <h3 className='font-bold text-2xl mb-4'>ToolHub Pro</h3>
            <p className="text-slate-400 leading-relaxed">
              Empowering developers and content creators with the most comprehensive technical toolbox.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-blue-400 uppercase tracking-widest text-xs">SEO Tools</h4>
            <ul className="space-y-3 text-slate-300">
              <li>Keyword Analyst</li>
              <li>Site Auditor</li>
              <li>Backlink Tracker</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-blue-400 uppercase tracking-widest text-xs">PDF Library</h4>
            <ul className="space-y-3 text-slate-300">
              <li>PDF Compressor</li>
              <li>Signature Logic</li>
              <li>OCR Text Extract</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-blue-400 uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-3 text-slate-300">
              <li>Contact Support</li>
              <li>Privacy Protocol</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} ToolHub Pro Digital Solutions. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
