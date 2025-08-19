interface Props {
  onRestart: () => void;
}

export default function InterviewCompletion({ onRestart }: Props) {
  // Mock data - in a real app, this would come from AI analysis
  const mockResults = {
    overallScore: 81,
    categories: [
      { name: "Communication", score: 85, feedback: "Clear and articulate responses" },
      { name: "Technical Knowledge", score: 78, feedback: "Good understanding, could use more examples" },
      { name: "Problem Solving", score: 82, feedback: "Structured approach to challenges" },
      { name: "Cultural Fit", score: 79, feedback: "Shows enthusiasm and alignment" }
    ],
    strengths: [
      "Clear communication style",
      "Strong problem-solving approach",
      "Good use of specific examples",
      "Professional demeanor"
    ],
    improvements: [
      "Provide more detailed technical examples",
      "Practice concise answers for behavioral questions",
      "Demonstrate more leadership experience",
      "Ask more thoughtful questions about the role"
    ]
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🎉</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Interview Complete!</h2>
          <p className="text-gray-600">Here's your AI-generated performance analysis</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-xl">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#4338ca] mb-2">{mockResults.overallScore}%</div>
              <div className="text-gray-600 font-medium">Overall Score</div>
              <div className="mt-4">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-[#4338ca] to-[#9333ea] h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${mockResults.overallScore}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 mb-3">Category Breakdown</h3>
            {mockResults.categories.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">{category.name}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-[#4338ca] h-2 rounded-full"
                      style={{ width: `${category.score}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-600 w-8">{category.score}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-green-50 p-6 rounded-xl">
            <h3 className="font-semibold text-green-800 mb-4 flex items-center gap-2">
              <span>✅</span> Strengths
            </h3>
            <ul className="space-y-2">
              {mockResults.strengths.map((strength, index) => (
                <li key={index} className="text-sm text-green-700 flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  {strength}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-orange-50 p-6 rounded-xl">
            <h3 className="font-semibold text-orange-800 mb-4 flex items-center gap-2">
              <span>🎯</span> Areas for Improvement
            </h3>
            <ul className="space-y-2">
              {mockResults.improvements.map((improvement, index) => (
                <li key={index} className="text-sm text-orange-700 flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  {improvement}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={onRestart} 
            className="px-8 py-3 bg-gradient-to-r from-[#4338ca] to-[#9333ea] text-white rounded-xl font-medium hover:shadow-lg transition-all"
          >
            🔄 Practice Again
          </button>
          <button className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all">
            📄 Download Report
          </button>
          <button className="px-8 py-3 border-2 border-[#4338ca] text-[#4338ca] rounded-xl font-medium hover:bg-purple-50 transition-all">
            📧 Share Results
          </button>
        </div>
      </div>
    </div>
  );
}