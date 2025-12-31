import { Users, ExternalLink, Github, MessageSquare, Heart, Send, ChevronDown, ChevronUp, Flame, Calendar, AlertCircle } from 'lucide-react';
import { Badge } from './Badge';
import { useState } from 'react';

interface Comment {
  id: string;
  authorName: string;
  timestamp: string;
  content: string;
  likes: number;
}

interface Project {
  id: string;
  title: string;
  teamName: string;
  members: string[];
  summary: string;
  techStack: string[];
  badges: Array<{ text: string; variant: 'winner' | 'finalist' | 'open-source' | 'in-progress' }>;
  problemStatement: string;
  links?: {
    demo?: string;
    github?: string;
  };
  likes: number;
  comments: Comment[];
}

interface UserStreak {
  currentStreak: number;
  lastPostDate: string; // Format: 'YYYY-MM-DD'
  canPostThisWeek: boolean;
  nextPostDate: string;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Smart Campus Navigation System',
    teamName: 'TechNavigators',
    members: ['Arjun Mehta', 'Kavya Iyer', 'Rohan Das', 'Sneha Gupta'],
    summary: 'An AI-powered indoor navigation system for college campus using AR and real-time pathfinding algorithms. Reduces navigation time by 40% and integrates with campus event schedules.',
    techStack: ['React Native', 'Python', 'TensorFlow', 'Firebase', 'ARCore', 'Node.js'],
    badges: [{ text: 'Hackathon Winner', variant: 'winner' }],
    problemStatement: 'New students and visitors struggle with campus navigation, especially during events and peak hours.',
    links: {
      demo: 'https://demo.smartcampus.tech',
      github: 'https://github.com/technavigators/campus-nav',
    },
    likes: 142,
    comments: [
      {
        id: 'c1',
        authorName: 'Priya Sharma',
        timestamp: '2 hours ago',
        content: 'This is brilliant! Can we integrate this with the college mobile app?',
        likes: 12,
      },
      {
        id: 'c2',
        authorName: 'Amit Kumar',
        timestamp: '1 hour ago',
        content: 'Great work team! The AR features are really impressive.',
        likes: 8,
      },
    ],
  },
  {
    id: '2',
    title: 'EcoTrack - Carbon Footprint Analyzer',
    teamName: 'GreenCoders',
    members: ['Priya Nair', 'Aditya Singh', 'Meera Krishnan'],
    summary: 'A comprehensive platform for tracking and reducing individual carbon footprints through daily activity monitoring and sustainable alternatives suggestion using machine learning.',
    techStack: ['React', 'FastAPI', 'PostgreSQL', 'Docker', 'Scikit-learn', 'AWS'],
    badges: [
      { text: 'Finalist', variant: 'finalist' },
      { text: 'Open Source', variant: 'open-source' },
    ],
    problemStatement: 'Lack of accessible tools for individuals to measure and reduce their environmental impact effectively.',
    links: {
      github: 'https://github.com/greencoders/ecotrack',
    },
    likes: 98,
    comments: [],
  },
  {
    id: '3',
    title: 'HealthChain - Blockchain Medical Records',
    teamName: 'MedTech Innovators',
    members: ['Rahul Verma', 'Ananya Patel', 'Karthik Reddy', 'Divya Sharma', 'Vikram Joshi'],
    summary: 'A decentralized healthcare platform using blockchain for secure medical record management with patient-controlled access and HIPAA compliance.',
    techStack: ['Solidity', 'Ethereum', 'React', 'IPFS', 'Web3.js', 'Express'],
    badges: [{ text: 'In Progress', variant: 'in-progress' }],
    problemStatement: 'Medical records are fragmented across providers, leading to inefficiencies and privacy concerns.',
    links: {
      demo: 'https://healthchain-demo.vercel.app',
    },
    likes: 76,
    comments: [
      {
        id: 'c3',
        authorName: 'Sneha Reddy',
        timestamp: '3 days ago',
        content: 'Privacy-first approach is really needed in healthcare. Looking forward to the final version!',
        likes: 15,
      },
    ],
  },
  {
    id: '4',
    title: 'AutoGrade - AI Assignment Evaluator',
    teamName: 'EduTech Squad',
    members: ['Sanjay Kumar', 'Ritu Malhotra', 'Harsh Agarwal'],
    summary: 'An intelligent assignment grading system using NLP and computer vision to evaluate code, essays, and diagrams with detailed feedback generation.',
    techStack: ['Python', 'OpenAI GPT-4', 'PyTorch', 'MongoDB', 'React', 'Redis'],
    badges: [{ text: 'Finalist', variant: 'finalist' }],
    problemStatement: 'Manual grading is time-consuming for educators and delays student feedback, affecting learning outcomes.',
    likes: 64,
    comments: [],
  },
];

export function ProjectsPage() {
  const [expandedComments, setExpandedComments] = useState<{ [key: string]: boolean }>({});
  const [newComment, setNewComment] = useState<{ [key: string]: string }>({});
  
  // Mock user streak data - In real app, this would come from backend
  const [userStreak] = useState<UserStreak>({
    currentStreak: 4,
    lastPostDate: '2024-12-16', // Last Monday
    canPostThisWeek: false, // Already posted this week
    nextPostDate: '2024-12-23', // Next Monday
  });

  const toggleComments = (projectId: string) => {
    setExpandedComments(prev => ({
      ...prev,
      [projectId]: !prev[projectId]
    }));
  };

  const handleCommentSubmit = (projectId: string) => {
    if (newComment[projectId]?.trim()) {
      console.log('Submitting comment:', newComment[projectId]);
      setNewComment(prev => ({ ...prev, [projectId]: '' }));
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      {/* Main Feed */}
      <div className="lg:col-span-8">
        <div className="mb-4 sm:mb-5">
          <h1 className="text-gray-900 font-semibold text-lg sm:text-xl">Technical Projects Showcase</h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">Professional portfolio and hackathon submissions from club members</p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {projects.map((project) => (
            <div key={project.id} className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.01] overflow-hidden">
              {/* Header */}
              <div className="p-3 sm:p-4 border-b border-white/50 bg-gradient-to-r from-white/30 to-transparent">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex-1 min-w-0">
                    <h2 className="text-gray-900 font-semibold text-base sm:text-lg leading-tight hover:text-blue-700 transition-colors cursor-pointer">{project.title}</h2>
                    <div className="flex items-center gap-1.5 sm:gap-2 mt-1.5 text-xs sm:text-sm text-gray-600">
                      <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                      <span className="truncate">{project.teamName}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-end">
                    {project.badges.map((badge, idx) => (
                      <Badge key={idx} text={badge.text} variant={badge.variant} />
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 text-xs text-gray-600 mt-2">
                  {project.members.map((member, idx) => (
                    <span key={idx} className="whitespace-nowrap">
                      {member}
                      {idx < project.members.length - 1 && <span className="mx-1">•</span>}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-3 sm:p-4 space-y-3 bg-white/30 backdrop-blur-md">
                <div>
                  <h4 className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">Problem Statement</h4>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{project.problemStatement}</p>
                </div>

                <div>
                  <h4 className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">Solution Overview</h4>
                  <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">{project.summary}</p>
                </div>

                <div>
                  <h4 className="text-xs text-gray-500 uppercase tracking-wide mb-2 font-semibold">Tech Stack Used</h4>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 backdrop-blur-md text-blue-700 rounded-full text-xs border border-blue-200/50 font-medium hover:scale-105 transition-transform duration-300 cursor-pointer"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.links && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        className="flex items-center gap-1.5 text-xs sm:text-sm text-blue-700 hover:text-blue-900 font-medium hover:scale-105 transition-transform duration-300"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        Live Demo
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        className="flex items-center gap-1.5 text-xs sm:text-sm text-blue-700 hover:text-blue-900 font-medium hover:scale-105 transition-transform duration-300"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Reactions Bar */}
              <div className="px-3 sm:px-4 py-2 border-t border-white/50 flex items-center justify-between text-xs sm:text-sm text-gray-600 bg-gradient-to-r from-gray-50/60 to-blue-50/60 backdrop-blur-md">
                <div className="flex items-center gap-3 sm:gap-4">
                  <button className="flex items-center gap-1 hover:text-red-600 transition-colors">
                    <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                    <span>{project.likes} Likes</span>
                  </button>
                </div>
                <button 
                  onClick={() => toggleComments(project.id)}
                  className="hover:text-blue-600 transition-colors flex items-center gap-1"
                >
                  {project.comments.length} Comments
                  {expandedComments[project.id] ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Action Buttons */}
              <div className="px-2 sm:px-4 py-2 flex items-center justify-around bg-white/40 backdrop-blur-md border-t border-white/50">
                <button className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:bg-white/60 backdrop-blur-md rounded-xl transition-all duration-300 hover:scale-105 hover:text-red-600">
                  <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="text-xs sm:text-sm hidden xs:inline">Like</span>
                </button>
                <button 
                  onClick={() => toggleComments(project.id)}
                  className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:bg-white/60 backdrop-blur-md rounded-xl transition-all duration-300 hover:scale-105 hover:text-blue-600"
                >
                  <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="text-xs sm:text-sm hidden xs:inline">Comment</span>
                </button>
              </div>

              {/* Comments Section */}
              {expandedComments[project.id] && (
                <div className="border-t border-white/50 bg-gradient-to-b from-white/40 to-white/20 backdrop-blur-xl">
                  {/* Existing Comments */}
                  <div className="p-3 sm:p-4 space-y-3 max-h-96 overflow-y-auto">
                    {project.comments.length > 0 ? (
                      project.comments.map((comment) => (
                        <div key={comment.id} className="bg-white/60 backdrop-blur-md border border-white/60 rounded-xl p-3 hover:shadow-md transition-all duration-300">
                          <div className="flex items-start gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-500 rounded-lg flex items-center justify-center flex-shrink-0">
                              <span className="text-white text-xs font-medium">{comment.authorName.substring(0, 2).toUpperCase()}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs sm:text-sm font-semibold text-gray-900">{comment.authorName}</span>
                                <span className="text-xs text-gray-500">{comment.timestamp}</span>
                              </div>
                              <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-relaxed">{comment.content}</p>
                              <button className="flex items-center gap-1 mt-2 text-xs text-gray-500 hover:text-red-600 transition-colors">
                                <Heart className="w-3 h-3" />
                                <span>{comment.likes}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500 text-center py-4">No comments yet. Be the first to comment!</p>
                    )}
                  </div>

                  {/* Add Comment */}
                  <div className="p-3 sm:p-4 border-t border-white/50 bg-white/40 backdrop-blur-md">
                    <div className="flex gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-medium">AK</span>
                      </div>
                      <div className="flex-1 flex gap-2">
                        <input
                          type="text"
                          placeholder="Write a comment..."
                          value={newComment[project.id] || ''}
                          onChange={(e) => setNewComment(prev => ({ ...prev, [project.id]: e.target.value }))}
                          onKeyPress={(e) => e.key === 'Enter' && handleCommentSubmit(project.id)}
                          className="flex-1 px-3 py-2 bg-white/60 backdrop-blur-md border border-white/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 transition-all"
                        />
                        <button 
                          onClick={() => handleCommentSubmit(project.id)}
                          className="px-3 sm:px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="lg:col-span-4 space-y-3 sm:space-y-4">
        {/* Filter Options */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-3 sm:p-4 hover:shadow-xl transition-all duration-300">
          <h3 className="text-gray-900 font-semibold mb-3 text-sm sm:text-base">Filter Projects</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs sm:text-sm text-gray-700 cursor-pointer hover:bg-white/60 backdrop-blur-md p-2 rounded-xl transition-all duration-300">
              <input type="checkbox" className="rounded w-4 h-4 cursor-pointer" defaultChecked />
              Hackathon Winners
            </label>
            <label className="flex items-center gap-2 text-xs sm:text-sm text-gray-700 cursor-pointer hover:bg-white/60 backdrop-blur-md p-2 rounded-xl transition-all duration-300">
              <input type="checkbox" className="rounded w-4 h-4 cursor-pointer" defaultChecked />
              Finalists
            </label>
            <label className="flex items-center gap-2 text-xs sm:text-sm text-gray-700 cursor-pointer hover:bg-white/60 backdrop-blur-md p-2 rounded-xl transition-all duration-300">
              <input type="checkbox" className="rounded w-4 h-4 cursor-pointer" defaultChecked />
              Open Source
            </label>
            <label className="flex items-center gap-2 text-xs sm:text-sm text-gray-700 cursor-pointer hover:bg-white/60 backdrop-blur-md p-2 rounded-xl transition-all duration-300">
              <input type="checkbox" className="rounded w-4 h-4 cursor-pointer" defaultChecked />
              In Progress
            </label>
          </div>
        </div>

        {/* Tech Stack Filter */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-3 sm:p-4 hover:shadow-xl transition-all duration-300">
          <h3 className="text-gray-900 font-semibold mb-3 text-sm sm:text-base">Popular Tech Stacks</h3>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {['React', 'Python', 'Node.js', 'AI/ML', 'Blockchain', 'Firebase', 'AWS', 'IoT'].map((tech) => (
              <button
                key={tech}
                className="px-2.5 py-1.5 bg-white/60 backdrop-blur-md text-gray-700 rounded-xl text-xs border border-white/60 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-700 hover:border-blue-200 transition-all duration-300 font-medium hover:scale-105"
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Weekly Streak Tracker */}
        <div className="bg-gradient-to-br from-orange-500/90 via-orange-600/90 to-red-600/90 backdrop-blur-xl text-white rounded-2xl shadow-xl p-4 sm:p-5 border border-white/20 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm sm:text-base">Project Streaks</h3>
            <Flame className="w-6 h-6 text-yellow-300 animate-pulse" />
          </div>
          
          <div className="flex items-center justify-center mb-4">
            <div className="text-center">
              <div className="text-5xl sm:text-6xl font-bold text-white mb-1">{userStreak.currentStreak}</div>
              <p className="text-xs sm:text-sm text-orange-100">Week Streak 🔥</p>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 mb-3 space-y-2">
            <div className="flex items-start gap-2 text-xs sm:text-sm">
              <Calendar className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-orange-100">Last Post</p>
                <p className="font-semibold">{new Date(userStreak.lastPostDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
              </div>
            </div>
            {!userStreak.canPostThisWeek && (
              <div className="flex items-start gap-2 text-xs sm:text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-orange-100">Next Post Available</p>
                  <p className="font-semibold">{new Date(userStreak.nextPostDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                </div>
              </div>
            )}
          </div>

          {userStreak.canPostThisWeek ? (
            <div className="bg-green-500/80 backdrop-blur-md rounded-xl p-2.5 text-center">
              <p className="text-xs font-semibold">✅ You can post this week!</p>
            </div>
          ) : (
            <div className="bg-white/20 backdrop-blur-md rounded-xl p-2.5 text-center">
              <p className="text-xs font-semibold">⏳ Already posted this week</p>
              <p className="text-xs text-orange-100 mt-1">One project per week to maintain streak</p>
            </div>
          )}
        </div>

        {/* Submit Project */}
        <div className="bg-gradient-to-br from-blue-600/90 via-blue-600/90 to-indigo-700/90 backdrop-blur-xl text-white rounded-2xl shadow-xl p-4 sm:p-5 border border-white/20 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
          <h3 className="font-semibold mb-2 text-sm sm:text-base">Submit Your Project</h3>
          <p className="text-xs sm:text-sm text-blue-100 mb-3">Showcase your technical work to the community</p>
          <button className="w-full bg-white/95 backdrop-blur-md text-blue-700 px-4 py-2.5 rounded-xl font-semibold hover:bg-white hover:shadow-lg transition-all duration-300 shadow-sm text-sm hover:scale-105">
            Submit Project
          </button>
        </div>
      </div>
    </div>
  );
}