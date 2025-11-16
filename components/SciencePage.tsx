import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface SciencePageProps {
  onBack: () => void;
}

const SciencePage: React.FC<SciencePageProps> = ({ onBack }) => {
  return (
    <div className="p-6 max-w-2xl mx-auto bg-gray-50 rounded-xl shadow-md text-left fade-in">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-6 font-semibold">
        <ArrowLeft size={20} />
        Back to Home
      </button>
      <h2 className="text-3xl font-bold text-slate-800 mb-4">Why Go/No-Go Works: The Science of Self-Control</h2>
      
      <div className="space-y-6 text-slate-700">
        <section>
          <h3 className="text-xl font-semibold mb-2 text-slate-800">Training Your Brain's 'Brakes'</h3>
          <p>
            The Go/No-Go test is a classic tool in cognitive neuroscience used to measure and train <strong className="text-slate-900">response inhibition</strong>. This is your brain's ability to stop a prepotent, or automatic, response. Think of it as strengthening the mental brakes you use to override an impulse.
          </p>
          <p className="mt-2">
            This function is primarily managed by the <strong className="text-slate-900">prefrontal cortex</strong>, the part of your brain responsible for executive functions like decision-making, planning, and self-control.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-semibold mb-2 text-slate-800">How Does It Help with Social Media?</h3>
          <p>
            Compulsively checking social media is an automated habit. Your brain sees a notification (or even just thinks about the app) and triggers an impulse to open it. By repeatedly practicing this test, you are doing two things:
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li><strong className="text-slate-900">Go Signals (Green Circle):</strong> These build a habit of controlled, intentional action.</li>
            <li><strong className="text-slate-900">No-Go Signals (App Icons):</strong> These train your prefrontal cortex to actively suppress the urge to react to the very symbols that cause distraction.</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-semibold mb-2 text-slate-800">Benefits of Regular Practice</h3>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Reduced Impulsivity:</strong> Better control over urges, from checking your phone to making impulse purchases.</li>
            <li><strong>Improved Focus:</strong> A stronger ability to ignore distractions and stay on task.</li>
            <li><strong>Strengthened Discipline:</strong> Enhanced self-control can translate to other areas of life, like diet and exercise.</li>
            <li><strong>Dopamine Regulation:</strong> Helps break the cycle of seeking constant, low-effort dopamine hits from social media, allowing you to find more satisfaction in long-term goals.</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-semibold mb-2 text-slate-800">Further Reading</h3>
          <p>Learn more from these articles:</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li><a href="https://www.psychologytoday.com/us/basics/impulse-control" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">Psychology Today: Impulse Control</a></li>
            <li><a href="https://jamesclear.com/dopamine-detox" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">James Clear: Dopamine Detox</a></li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default SciencePage;