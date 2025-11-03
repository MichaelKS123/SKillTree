import React, { useState, useEffect } from 'react';
import { Search, Code, Database, Palette, Brain, Globe, Award, Calendar, ExternalLink, ChevronRight, ChevronDown } from 'lucide-react';

// Sample data structure - replace with your actual data
const skillTreeData = {
  name: "Michael Semera",
  title: "Full Stack Developer & Data Analyst",
  totalProjects: 15,
  yearsExperience: 3,
  branches: [
    {
      id: 'frontend',
      name: 'Frontend Development',
      icon: '🎨',
      color: '#3B82F6',
      level: 85,
      projects: 5,
      skills: [
        {
          name: 'React.js',
          level: 90,
          yearsExp: 2.5,
          projects: [
            {
              name: 'SkillTree Portfolio',
              description: 'Interactive portfolio visualization using React',
              tech: ['React', 'Tailwind', 'D3.js'],
              date: '2024',
              link: '#'
            },
            {
              name: 'E-commerce Dashboard',
              description: 'Admin dashboard with real-time analytics',
              tech: ['React', 'Redux', 'Chart.js'],
              date: '2023',
              link: '#'
            }
          ]
        },
        {
          name: 'JavaScript/TypeScript',
          level: 88,
          yearsExp: 3,
          projects: []
        },
        {
          name: 'HTML/CSS',
          level: 92,
          yearsExp: 3,
          projects: []
        },
        {
          name: 'Tailwind CSS',
          level: 85,
          yearsExp: 1.5,
          projects: []
        }
      ]
    },
    {
      id: 'backend',
      name: 'Backend Development',
      icon: '⚙️',
      color: '#10B981',
      level: 80,
      projects: 4,
      skills: [
        {
          name: 'Python',
          level: 92,
          yearsExp: 3,
          projects: [
            {
              name: 'CareerScope',
              description: 'Gender gap analysis in education & employment',
              tech: ['Python', 'Pandas', 'Plotly'],
              date: '2024',
              link: '#'
            },
            {
              name: 'WorkWave',
              description: 'Job market analytics with NLP',
              tech: ['Python', 'NLTK', 'BeautifulSoup'],
              date: '2024',
              link: '#'
            },
            {
              name: 'GhostEmbed',
              description: 'Steganography tool for secure messaging',
              tech: ['Python', 'PIL', 'NumPy'],
              date: '2024',
              link: '#'
            }
          ]
        },
        {
          name: 'C++',
          level: 85,
          yearsExp: 2,
          projects: [
            {
              name: 'FanBlitz',
              description: 'Sports performance analysis platform',
              tech: ['C++17', 'STL', 'Statistics'],
              date: '2024',
              link: '#'
            },
            {
              name: 'SecureDrop',
              description: 'Secure file transfer protocol with TLS',
              tech: ['C++', 'OpenSSL', 'Sockets'],
              date: '2024',
              link: '#'
            }
          ]
        },
        {
          name: 'Node.js',
          level: 78,
          yearsExp: 1.5,
          projects: []
        }
      ]
    },
    {
      id: 'data',
      name: 'Data Science & Analytics',
      icon: '📊',
      color: '#8B5CF6',
      level: 88,
      projects: 6,
      skills: [
        {
          name: 'Data Analysis',
          level: 90,
          yearsExp: 2.5,
          projects: [
            {
              name: 'Pulse & Pitch',
              description: 'Social media sentiment analysis platform',
              tech: ['Python', 'NLP', 'Machine Learning'],
              date: '2024',
              link: '#'
            }
          ]
        },
        {
          name: 'Machine Learning',
          level: 82,
          yearsExp: 2,
          projects: []
        },
        {
          name: 'SQL',
          level: 88,
          yearsExp: 3,
          projects: []
        },
        {
          name: 'Pandas/NumPy',
          level: 92,
          yearsExp: 2.5,
          projects: []
        },
        {
          name: 'Data Visualization',
          level: 85,
          yearsExp: 2,
          projects: []
        }
      ]
    },
    {
      id: 'security',
      name: 'Security & Cryptography',
      icon: '🔐',
      color: '#EF4444',
      level: 75,
      projects: 2,
      skills: [
        {
          name: 'Cryptography',
          level: 80,
          yearsExp: 1.5,
          projects: []
        },
        {
          name: 'Network Security',
          level: 72,
          yearsExp: 1,
          projects: []
        },
        {
          name: 'Steganography',
          level: 85,
          yearsExp: 1,
          projects: []
        }
      ]
    }
  ]
};

const SkillTree = () => {
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedBranches, setExpandedBranches] = useState({});

  const toggleBranch = (branchId) => {
    setExpandedBranches(prev => ({
      ...prev,
      [branchId]: !prev[branchId]
    }));
    setSelectedBranch(branchId);
    setSelectedSkill(null);
  };

  const handleSkillClick = (branch, skill) => {
    setSelectedBranch(branch.id);
    setSelectedSkill(skill);
  };

  // Filter branches based on search
  const filteredBranches = skillTreeData.branches.filter(branch =>
    branch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    branch.skills.some(skill => 
      skill.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            SkillTree
          </h1>
          <p className="text-xl text-gray-300">{skillTreeData.name}</p>
          <p className="text-gray-400">{skillTreeData.title}</p>
        </div>

        {/* Stats Bar */}
        <div className="flex justify-center gap-6 mb-6 flex-wrap">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/20">
            <div className="text-2xl font-bold text-blue-400">{skillTreeData.totalProjects}</div>
            <div className="text-sm text-gray-300">Projects</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/20">
            <div className="text-2xl font-bold text-green-400">{skillTreeData.branches.length}</div>
            <div className="text-sm text-gray-300">Domains</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/20">
            <div className="text-2xl font-bold text-purple-400">{skillTreeData.yearsExperience}</div>
            <div className="text-sm text-gray-300">Years Experience</div>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search skills, projects, or domains..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:border-blue-400 transition-colors"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6">
        {/* Left Panel - Tree Structure */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span>🌳</span> Skill Domains
          </h2>
          
          {filteredBranches.map((branch) => (
            <div key={branch.id} className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg overflow-hidden hover:border-white/40 transition-all">
              {/* Branch Header */}
              <button
                onClick={() => toggleBranch(branch.id)}
                className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                style={{ borderLeft: `4px solid ${branch.color}` }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{branch.icon}</span>
                  <div className="text-left">
                    <div className="font-semibold">{branch.name}</div>
                    <div className="text-sm text-gray-400">
                      {branch.skills.length} skills • {branch.projects} projects
                    </div>
                  </div>
                </div>
                {expandedBranches[branch.id] ? (
                  <ChevronDown size={20} className="text-gray-400" />
                ) : (
                  <ChevronRight size={20} className="text-gray-400" />
                )}
              </button>

              {/* Branch Progress */}
              <div className="px-4 pb-3">
                <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                  <span>Overall Proficiency</span>
                  <span>{branch.level}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${branch.level}%`,
                      backgroundColor: branch.color
                    }}
                  />
                </div>
              </div>

              {/* Expanded Skills */}
              {expandedBranches[branch.id] && (
                <div className="border-t border-white/10 p-4 space-y-2">
                  {branch.skills.map((skill, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSkillClick(branch, skill)}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        selectedSkill?.name === skill.name
                          ? 'bg-white/20 border border-white/30'
                          : 'bg-white/5 hover:bg-white/10 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-xs bg-white/20 px-2 py-1 rounded">
                          {skill.yearsExp}y
                        </span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${skill.level}%`,
                            backgroundColor: branch.color
                          }}
                        />
                      </div>
                      {skill.projects.length > 0 && (
                        <div className="text-xs text-gray-400 mt-2">
                          {skill.projects.length} project{skill.projects.length > 1 ? 's' : ''}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Panel - Details */}
        <div className="lg:col-span-2">
          {selectedSkill && selectedSkill.projects.length > 0 ? (
            <div>
              <div className="mb-6">
                <h2 className="text-3xl font-bold mb-2">{selectedSkill.name}</h2>
                <div className="flex gap-4 text-sm text-gray-400">
                  <span>Level {selectedSkill.level}%</span>
                  <span>•</span>
                  <span>{selectedSkill.yearsExp} years experience</span>
                  <span>•</span>
                  <span>{selectedSkill.projects.length} projects</span>
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold mb-4">Featured Projects</h3>
                {selectedSkill.projects.map((project, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg p-6 hover:border-white/40 hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-xl font-semibold mb-1">{project.name}</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <Calendar size={14} />
                          <span>{project.date}</span>
                        </div>
                      </div>
                      <a
                        href={project.link}
                        className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                    
                    <p className="text-gray-300 mb-4">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : selectedBranch ? (
            <div>
              <div className="text-center py-20">
                <div className="text-6xl mb-4">
                  {skillTreeData.branches.find(b => b.id === selectedBranch)?.icon}
                </div>
                <h2 className="text-2xl font-bold mb-2">
                  {skillTreeData.branches.find(b => b.id === selectedBranch)?.name}
                </h2>
                <p className="text-gray-400 mb-6">
                  Select a skill to view projects and details
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🌳</div>
                <h2 className="text-2xl font-bold mb-2">Welcome to SkillTree</h2>
                <p className="text-gray-400 max-w-md mx-auto">
                  Explore my professional journey by selecting a domain from the tree. 
                  Each branch represents a different area of expertise with associated projects and skills.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto mt-12 text-center text-gray-400 text-sm">
        <p>Built with React & Tailwind CSS • Michael Semera © 2024</p>
      </div>
    </div>
  );
};

export default SkillTree;