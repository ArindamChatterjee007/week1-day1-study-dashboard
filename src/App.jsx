import React, { useState } from 'react';
import { 
  Calendar, 
  Cpu, 
  Code2, 
  CheckCircle2, 
  Lightbulb, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight,
  Database,
  Layers,
  Zap
} from 'lucide-react';

// --- Components ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden ${className}`}>
    {children}
  </div>
);

const SectionHeader = ({ icon: Icon, title, color = "text-slate-800" }) => (
  <div className="flex items-center gap-3 mb-4">
    <div className={`p-2 rounded-lg ${color} bg-opacity-10`}>
      <Icon className={`w-6 h-6 ${color}`} />
    </div>
    <h2 className="text-xl font-bold text-slate-800">{title}</h2>
  </div>
);

const CodeBlock = ({ code, language = "cpp" }) => (
  <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm overflow-x-auto my-3 text-slate-50">
    <div className="flex justify-between items-center mb-2 border-b border-slate-700 pb-2">
      <span className="text-xs text-slate-400 uppercase">{language}</span>
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
      </div>
    </div>
    <pre className="leading-relaxed">
      <code>{code}</code>
    </pre>
  </div>
);

const Collapsible = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border border-slate-200 rounded-lg mb-3">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors rounded-t-lg"
      >
        <span className="font-semibold text-slate-700">{title}</span>
        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
      </button>
      {isOpen && (
        <div className="p-4 border-t border-slate-200 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  );
};

const Tag = ({ text, color }) => (
  <span className={`px-2 py-1 rounded text-xs font-semibold ${color}`}>
    {text}
  </span>
);

// --- Diagrams ---

const ArrayMemoryDiagram = () => (
  <div className="my-6 overflow-x-auto">
    <div className="min-w-[500px] p-4 bg-slate-50 rounded-xl border border-dashed border-slate-300">
      <p className="text-xs text-slate-500 mb-2 font-mono text-center">Memory Addresses (Hex)</p>
      <div className="flex justify-center gap-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col items-center group relative">
             {/* Address Label */}
            <span className="text-[10px] font-mono text-slate-400 mb-1">0x10{i*4}</span>
            
            {/* Memory Block */}
            <div className="w-20 h-20 border-2 border-indigo-200 bg-white flex items-center justify-center relative group-hover:border-indigo-500 group-hover:shadow-md transition-all">
              <span className="font-bold text-slate-700 text-xl">{[10, 20, 30, 40, 50][i]}</span>
              <span className="absolute bottom-1 right-2 text-[10px] text-slate-300">int</span>
            </div>
            
            {/* Index Label */}
            <span className="mt-2 text-xs font-mono bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">
              arr[{i}]
            </span>

            {/* Connecting Line (except last) */}
            {i < 4 && (
              <div className="absolute top-1/2 -right-[14px] w-4 h-[2px] bg-indigo-200 z-10"></div>
            )}
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-slate-500 mt-4 italic">
        Contiguous allocation: Next address = Previous + sizeof(type)
      </p>
    </div>
  </div>
);

// --- Main App ---

export default function StudyDashboard() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-sans text-slate-600">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 font-semibold mb-1">
              <Calendar className="w-4 h-4" />
              <span>Monday, February 2, 2026</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Interview Prep: Day 1
            </h1>
            <p className="text-slate-500 mt-2">Focus: C++ Arrays & Hashing Basics</p>
          </div>
          <div className="flex gap-2">
            <div className="text-center px-4 py-2 bg-white rounded-lg shadow-sm border border-slate-200">
              <div className="text-xs text-slate-400 uppercase tracking-wider font-bold">Goal</div>
              <div className="font-bold text-green-600">3 Topics</div>
            </div>
            <div className="text-center px-4 py-2 bg-white rounded-lg shadow-sm border border-slate-200">
              <div className="text-xs text-slate-400 uppercase tracking-wider font-bold">Est. Time</div>
              <div className="font-bold text-indigo-600">90 Min</div>
            </div>
          </div>
        </header>

        {/* Topic 1: Memory Layout */}
        <section>
          <SectionHeader icon={Cpu} title="C++ Array Memory Layout" color="text-indigo-600" />
          <Card className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <h3 className="font-bold text-lg text-slate-800 mb-2">Key Concepts</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-800">Contiguous Memory:</strong> Elements are stored side-by-side. No gaps.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-800">Fixed Size:</strong> Static arrays (stack) size is known at compile time. Dynamic (`std::vector`) is on heap.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-800">Address Calculation:</strong> <code className="bg-slate-100 px-1 py-0.5 rounded text-pink-600 font-mono text-sm">Addr(i) = Base + (i * size)</code>
                    </span>
                  </li>
                </ul>
                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800 flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                  <p><strong>Why it matters?</strong> Contiguous memory means <strong>cache locality</strong>. CPU fetches a "cache line" (chunk of memory). Accessing `arr[i]` likely brings `arr[i+1]` into cache, making iteration extremely fast.</p>
                </div>
              </div>
            </div>
            
            <ArrayMemoryDiagram />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                 <span className="text-xs font-bold text-slate-400 uppercase">Stack Array</span>
                 <code className="block mt-1 text-sm font-mono text-slate-700">int arr[5];</code>
                 <p className="text-xs text-slate-500 mt-1">Fast, auto-cleaned, fixed size.</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                 <span className="text-xs font-bold text-slate-400 uppercase">Heap Array (Vector)</span>
                 <code className="block mt-1 text-sm font-mono text-slate-700">vector&lt;int&gt; v(5);</code>
                 <p className="text-xs text-slate-500 mt-1">Dynamic, resizable, slightly slower allocation.</p>
              </div>
            </div>
          </Card>
        </section>

        {/* LeetCode Section */}
        <section>
          <SectionHeader icon={Code2} title="LeetCode Practice" color="text-emerald-600" />
          
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Problem 1: Two Sum */}
            <Card className="flex flex-col h-full">
              <div className="p-5 border-b border-slate-100 bg-slate-50/50">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-slate-800">1. Two Sum</h3>
                  <Tag text="Easy" color="bg-green-100 text-green-700" />
                </div>
                <p className="text-sm text-slate-600">
                  Find two numbers in array <code>nums</code> that add up to <code>target</code>. Return their indices.
                </p>
                <div className="mt-3 p-2 bg-white border border-slate-200 rounded text-xs font-mono text-slate-600">
                  Input: nums = [2,7,11,15], target = 9<br/>
                  Output: [0,1] <span className="text-slate-400">// 2 + 7 = 9</span>
                </div>
              </div>
              
              <div className="p-5 flex-1">
                <div className="flex items-center gap-2 mb-3">
                   <Zap className="w-4 h-4 text-amber-500" />
                   <span className="font-bold text-sm text-slate-700">The "Aha!" Moment</span>
                </div>
                <p className="text-sm text-slate-600 mb-4">
                  Don't iterate twice! As you walk through the array, ask: <em>"Have I seen the number needed to complete this pair before?"</em>
                </p>
                
                <Collapsible title="Best Approach (Hash Map)">
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-400">Strategy</h4>
                      <p className="text-sm">Use a <code className="text-pink-600">unordered_map</code> to store value → index.</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-400">Formula</h4>
                      <code className="text-sm bg-slate-100 px-1 rounded">complement = target - current_num</code>
                    </div>
                    <CodeBlock code={`vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> map;
    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if (map.count(complement)) {
            return {map[complement], i};
        }
        map[nums[i]] = i;
    }
    return {};
}`} />
                    <div className="flex gap-4 mt-2 text-xs font-bold">
                       <span className="text-emerald-600">Time: O(n)</span>
                       <span className="text-amber-600">Space: O(n)</span>
                    </div>
                  </div>
                </Collapsible>
              </div>
            </Card>

            {/* Problem 2: Contains Duplicate */}
            <Card className="flex flex-col h-full">
              <div className="p-5 border-b border-slate-100 bg-slate-50/50">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-slate-800">217. Contains Duplicate</h3>
                  <Tag text="Easy" color="bg-green-100 text-green-700" />
                </div>
                <p className="text-sm text-slate-600">
                  Return <code>true</code> if any value appears at least twice in the array.
                </p>
                <div className="mt-3 p-2 bg-white border border-slate-200 rounded text-xs font-mono text-slate-600">
                  Input: nums = [1,2,3,1]<br/>
                  Output: true
                </div>
              </div>
              
              <div className="p-5 flex-1">
                 <div className="flex items-center gap-2 mb-3">
                   <Zap className="w-4 h-4 text-amber-500" />
                   <span className="font-bold text-sm text-slate-700">The "Aha!" Moment</span>
                </div>
                <p className="text-sm text-slate-600 mb-4">
                  A Set is a mathematical collection of <em>unique</em> items. If you try to put the array into a Set and the size shrinks, there were duplicates.
                </p>

                <Collapsible title="Best Approach (Hash Set)">
                   <div className="space-y-3">
                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-400">Strategy</h4>
                      <p className="text-sm">Use <code className="text-pink-600">unordered_set</code>. If <code className="text-pink-600">set.count(num)</code> is true, return true.</p>
                    </div>
                    <CodeBlock code={`bool containsDuplicate(vector<int>& nums) {
    unordered_set<int> s;
    for (int x : nums) {
        if (s.count(x)) return true;
        s.insert(x);
    }
    return false;
}`} />
                    <div className="flex gap-4 mt-2 text-xs font-bold">
                       <span className="text-emerald-600">Time: O(n)</span>
                       <span className="text-amber-600">Space: O(n)</span>
                    </div>
                    
                    <div className="pt-3 mt-3 border-t border-slate-100">
                      <h4 className="text-xs font-bold uppercase text-slate-400 mb-1">Alternative (Sorting)</h4>
                      <p className="text-xs text-slate-500">Sort O(n log n), then check neighbors `nums[i] == nums[i+1]`. Saves space O(1).</p>
                    </div>
                  </div>
                </Collapsible>
              </div>
            </Card>

          </div>
        </section>

        {/* Footer Notes */}
        <div className="mt-8 p-6 bg-slate-800 rounded-xl text-slate-300 flex flex-col md:flex-row justify-between items-center gap-4">
           <div className="text-sm">
             <span className="text-white font-bold block mb-1">Next Day's Preview</span>
             Anagrams & Vector implementation details.
           </div>
           <button className="px-6 py-2 bg-white text-slate-900 font-bold rounded-full hover:bg-indigo-50 transition-colors shadow-lg">
             Mark Day 1 Complete
           </button>
        </div>

      </div>
    </div>
  );
}
