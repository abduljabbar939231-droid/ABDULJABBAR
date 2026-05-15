import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Activity, ShieldAlert, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const DiagnosticSolver: React.FC = () => {
  const [problem, setProblem] = useState('');
  const [context, setContext] = useState('');
  const [loading, setLoading] = useState(false);
  const [solution, setSolution] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSolve = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!problem.trim()) return;

    setLoading(true);
    setError(null);
    setSolution(null);

    try {
      const response = await fetch('/api/diagnostics/solve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problem, context }),
      });

      if (!response.ok) {
        throw new Error('Failed to access structural diagnostic nodes.');
      }

      const data = await response.json();
      setSolution(data.solution);
    } catch (err: any) {
      setError(err.message || 'A logic failure occurred in the diagnostic relay.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Structural Diagnostics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 text-gradient">
            Master Diagnostic Solver
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Input your technical, mechanical, or digital bottleneck to receive a high-fidelity resolution protocol.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 mb-8"
        >
          <form onSubmit={handleSolve} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Problem Description
              </label>
              <textarea
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="e.g. My home Wi-Fi signal drops every time the microwave is running..."
                className="w-full h-32 bg-secondary/50 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Context (Optional)
              </label>
              <input
                type="text"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="e.g. 2-story home, using specialized industrial equipment"
                className="w-full bg-secondary/50 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !problem.trim()}
              className="premium-btn w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Analyzing Logic Nodes...</span>
                </>
              ) : (
                <>
                  <Activity className="w-5 h-5" />
                  <span>Execute Diagnostic Sequence</span>
                </>
              )}
            </button>
          </form>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center space-x-3 mb-8"
          >
            <ShieldAlert className="w-5 h-5" />
            <span>{error}</span>
          </motion.div>
        )}

        {solution && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center space-x-2 text-white font-semibold">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Generated Protocol</span>
              </div>
              <span className="text-xs font-mono text-gray-500">REF: SOLVE-AI-99</span>
            </div>
            <div className="markdown-body prose prose-invert max-w-none">
              <ReactMarkdown>{solution}</ReactMarkdown>
            </div>
            <div className="pt-6 border-t border-white/10">
              <p className="text-sm text-gray-500 italic">
                Note: Diagnostic protocols are generated by SolveDial AI. Always exercise standard safety protocols during implementation.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
