import React, { useState } from 'react';
import { Menu, X, BookOpen, Languages, CheckCircle, Scroll, ArrowRight, ChevronDown } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [translatorText, setTranslatorText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('sanskrit');
  const [ambiguityText, setAmbiguityText] = useState('');
  const [shabdRoopInput, setShabdRoopInput] = useState('');

  const shabdRoopExamples = [
    { word: 'राम', type: 'अकारान्त पुल्लिंग', forms: ['रामः', 'रामौ', 'रामाः', 'रामम्', 'रामौ', 'रामान्'] },
    { word: 'लता', type: 'आकारान्त स्त्रीलिंग', forms: ['लता', 'लते', 'लताः', 'लताम्', 'लते', 'लताः'] },
    { word: 'फल', type: 'अकारान्त नपुंसकलिंग', forms: ['फलम्', 'फले', 'फलानि', 'फलम्', 'फले', 'फलानि'] }
  ];

  const grammarTopics = [
    { title: 'संधि (Sandhi)', description: 'Rules of letter combinations', icon: '॥' },
    { title: 'समास (Samas)', description: 'Compound word formation', icon: 'ॐ' },
    { title: 'कारक (Karak)', description: 'Case relationships', icon: '༄' },
    { title: 'वचन (Vachan)', description: 'Number (singular, dual, plural)', icon: '࿗' },
    { title: 'काल (Kaal)', description: 'Tenses and time', icon: '॰' },
    { title: 'धातु (Dhatu)', description: 'Verb roots and conjugation', icon: '༺' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-600 to-red-600 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <span className="text-3xl text-yellow-400 mr-3">ॐ</span>
              <h1 className="text-2xl font-bold text-white">संस्कृतम् (Sanskritam)</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              <button onClick={() => scrollToSection('translator')} className="text-white hover:text-yellow-300 transition-colors">
                अनुवादक
              </button>
              <button onClick={() => scrollToSection('ambiguity')} className="text-white hover:text-yellow-300 transition-colors">
                अस्पष्टता
              </button>
              <button onClick={() => scrollToSection('grammar')} className="text-white hover:text-yellow-300 transition-colors">
                व्याकरण
              </button>
              <button onClick={() => scrollToSection('shabdroop')} className="text-white hover:text-yellow-300 transition-colors">
                शब्द रूप
              </button>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-orange-700 border-t border-orange-500">
            <nav className="px-4 py-2 space-y-2">
              <button onClick={() => scrollToSection('translator')} className="block w-full text-left px-3 py-2 text-white hover:bg-orange-600 rounded">
                अनुवादक (Translator)
              </button>
              <button onClick={() => scrollToSection('ambiguity')} className="block w-full text-left px-3 py-2 text-white hover:bg-orange-600 rounded">
                अस्पष्टता (Ambiguity)
              </button>
              <button onClick={() => scrollToSection('grammar')} className="block w-full text-left px-3 py-2 text-white hover:bg-orange-600 rounded">
                व्याकरण (Grammar)
              </button>
              <button onClick={() => scrollToSection('shabdroop')} className="block w-full text-left px-3 py-2 text-white hover:bg-orange-600 rounded">
                शब्द रूप (Shabd Roop)
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            स्वागतम् - Welcome to Sanskrit Learning
          </h2>
          <p className="text-xl mb-8">Your complete platform for Sanskrit translation, grammar, and learning</p>
          <div className="flex justify-center">
            <ChevronDown className="animate-bounce" size={32} />
          </div>
        </div>
      </section>

      {/* Main Content - All Sections */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* Translator Section */}
        <section id="translator" className="bg-white rounded-lg shadow-xl p-6 md:p-8 border-t-4 border-orange-500">
          <div className="flex items-center mb-6">
            <Languages className="text-orange-600 mr-3" size={32} />
            <h2 className="text-3xl font-bold text-gray-800">अनुवादक - Translator</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Source Text (English)
              </label>
              <textarea
                value={translatorText}
                onChange={(e) => setTranslatorText(e.target.value)}
                className="w-full h-40 p-4 border-2 border-orange-200 rounded-lg focus:border-orange-400 focus:outline-none resize-none"
                placeholder="Enter text to translate..."
              />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Target Language
                </label>
                <select 
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="px-3 py-1 border-2 border-orange-200 rounded focus:border-orange-400 focus:outline-none"
                >
                  <option value="sanskrit">संस्कृत (Sanskrit)</option>
                  <option value="hindi">हिन्दी (Hindi)</option>
                  <option value="tamil">தமிழ் (Tamil)</option>
                  <option value="telugu">తెలుగు (Telugu)</option>
                </select>
              </div>
              <div className="w-full h-40 p-4 border-2 border-orange-200 rounded-lg bg-orange-50">
                <p className="text-gray-600 italic">Translation will appear here...</p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center mt-6">
            <button className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg">
              Translate <ArrowRight className="inline ml-2" size={20} />
            </button>
          </div>
        </section>

        {/* Ambiguity Check Section */}
        <section id="ambiguity" className="bg-white rounded-lg shadow-xl p-6 md:p-8 border-t-4 border-green-500">
          <div className="flex items-center mb-6">
            <CheckCircle className="text-green-600 mr-3" size={32} />
            <h2 className="text-3xl font-bold text-gray-800">अस्पष्टता परीक्षक - Ambiguity Checker</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Enter text to check for ambiguities
              </label>
              <textarea
                value={ambiguityText}
                onChange={(e) => setAmbiguityText(e.target.value)}
                className="w-full h-32 p-4 border-2 border-green-200 rounded-lg focus:border-green-400 focus:outline-none resize-none"
                placeholder="Enter Sanskrit or English text..."
              />
              <button className="mt-4 px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold rounded-lg hover:from-green-600 hover:to-teal-600 transition-all transform hover:scale-105 shadow-lg">
                Check Ambiguity
              </button>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Analysis Results</h3>
              <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded h-32">
                <div className="space-y-2">
                  <p className="text-gray-600">✓ No ambiguities detected</p>
                  <p className="text-gray-600">✓ Text structure is clear</p>
                  <p className="text-gray-600">✓ Grammar appears consistent</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Tip:</strong> This tool checks for syntactic and semantic ambiguities in Sanskrit text, including sandhi-related ambiguities and multiple possible word splits.
            </p>
          </div>
        </section>

        {/* Grammar Section */}
        <section id="grammar" className="bg-white rounded-lg shadow-xl p-6 md:p-8 border-t-4 border-purple-500">
          <div className="flex items-center mb-6">
            <BookOpen className="text-purple-600 mr-3" size={32} />
            <h2 className="text-3xl font-bold text-gray-800">संस्कृत व्याकरण - Sanskrit Grammar</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grammarTopics.map((topic, index) => (
              <div key={index} className="border-2 border-purple-200 rounded-lg p-5 hover:border-purple-400 transition-all cursor-pointer hover:shadow-lg transform hover:-translate-y-1">
                <div className="flex items-center mb-3">
                  <span className="text-3xl text-purple-600 mr-3">{topic.icon}</span>
                  <h3 className="text-xl font-semibold text-gray-800">{topic.title}</h3>
                </div>
                <p className="text-gray-600 mb-3">{topic.description}</p>
                <button className="text-purple-600 hover:text-purple-800 font-semibold flex items-center">
                  Learn More <ArrowRight size={16} className="ml-1" />
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-8 p-6 bg-purple-50 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Grammar Reference</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-purple-700 mb-2">विभक्ति (Cases)</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>प्रथमा - Nominative</li>
                  <li>द्वितीया - Accusative</li>
                  <li>तृतीया - Instrumental</li>
                  <li>चतुर्थी - Dative</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-purple-700 mb-2">लकार (Tenses)</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>लट् - Present Tense</li>
                  <li>लङ् - Past Tense</li>
                  <li>लृट् - Future Tense</li>
                  <li>लोट् - Imperative Mood</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Shabd Roop Section */}
        <section id="shabdroop" className="bg-white rounded-lg shadow-xl p-6 md:p-8 border-t-4 border-blue-500">
          <div className="flex items-center mb-6">
            <Scroll className="text-blue-600 mr-3" size={32} />
            <h2 className="text-3xl font-bold text-gray-800">शब्द रूप - Shabd Roop (Word Forms)</h2>
          </div>
          
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Enter a word to see its forms
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={shabdRoopInput}
                onChange={(e) => setShabdRoopInput(e.target.value)}
                className="flex-1 px-4 py-2 border-2 border-blue-200 rounded-lg focus:border-blue-400 focus:outline-none"
                placeholder="e.g., राम, लता, फल, गुरु, नदी"
              />
              <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all shadow-lg">
                Show Forms
              </button>
            </div>
          </div>
          
          <div className="space-y-6">
            {shabdRoopExamples.map((example, index) => (
              <div key={index} className="border-2 border-blue-200 rounded-lg p-5 hover:border-blue-400 transition-colors">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-bold text-gray-800">{example.word}</h3>
                  <span className="text-sm text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                    {example.type}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">एकवचन</p>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded">
                      <span className="text-lg">{example.forms[0]}</span>
                    </div>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded mt-2">
                      <span className="text-lg">{example.forms[3]}</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">द्विवचन</p>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded">
                      <span className="text-lg">{example.forms[1]}</span>
                    </div>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded mt-2">
                      <span className="text-lg">{example.forms[4]}</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">बहुवचन</p>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded">
                      <span className="text-lg">{example.forms[2]}</span>
                    </div>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded mt-2">
                      <span className="text-lg">{example.forms[5]}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Common Word Types</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• अकारान्त पुल्लिंग (a-ending masculine)</li>
                <li>• आकारान्त स्त्रीलिंग (ā-ending feminine)</li>
                <li>• इकारान्त (i-ending)</li>
                <li>• उकारान्त (u-ending)</li>
              </ul>
            </div>
            <div className="p-4 bg-indigo-50 rounded-lg">
              <h4 className="font-semibold text-indigo-800 mb-2">Vibhakti Reference</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• प्रथमा - Subject case</li>
                <li>• द्वितीया - Object case</li>
                <li>• तृतीया - Instrumental case</li>
                <li>• चतुर्थी - Dative case</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-orange-600 to-red-600 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">About Sanskrit</h3>
              <p className="text-sm text-orange-100">
                Sanskrit is one of the oldest languages in the world and the liturgical language of Hinduism, Buddhism, and Jainism.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-orange-100">
                <li><button onClick={() => scrollToSection('translator')} className="hover:text-white">Translator</button></li>
                <li><button onClick={() => scrollToSection('ambiguity')} className="hover:text-white">Ambiguity Check</button></li>
                <li><button onClick={() => scrollToSection('grammar')} className="hover:text-white">Grammar</button></li>
                <li><button onClick={() => scrollToSection('shabdroop')} className="hover:text-white">Shabd Roop</button></li>
              </ul>
            </div>
            <div className="text-center md:text-right">
              <p className="text-2xl mb-2">॥ वसुधैव कुटुम्बकम् ॥</p>
              <p className="text-sm text-orange-100">Vasudhaiva Kutumbakam</p>
              <p className="text-xs mt-1">The World is One Family</p>
            </div>
          </div>
          <div className="border-t border-orange-500 mt-8 pt-8 text-center">
            <p className="text-sm text-orange-200">© 2025 Sanskritam - Preserving the Language of the Gods</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;