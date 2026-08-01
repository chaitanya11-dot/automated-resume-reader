
import React, { useState, useEffect } from 'react';
import { Sidebar, Header } from './components/ResultsDashboard';
import { Dashboard } from './components/FileUpload';
import { ResumeAnalysisResults } from './components/ScoreGauge';
import { AnalysisDetailModal } from './data/templates';
<<<<<<< HEAD
import { JobDescriptionsView } from './components/JobDescriptions';
import { SettingsView } from './components/Settings';
import { ToastProvider } from './components/Toast'; // Import the ToastProvider
import type { CandidateAnalysis, AnalysisResult, JobDescription, FileUploadStatus, RecentAnalysis } from './types';
import { analyzeResume, rewriteResume, getInputAsText } from './services/resumeService';
=======
import { Login } from './components/Login';
import { JobDescriptionsView } from './components/JobDescriptions';
import { SettingsView } from './components/Settings';
import { ToastProvider } from './components/Toast'; // Import the ToastProvider
import type { CandidateAnalysis, AnalysisResult, JobDescription, FileUploadStatus } from './types';
import { analyzeResume, rewriteResume, getInputAsText } from './services/geminiService';
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3

export interface StoredAnalysis extends CandidateAnalysis {
  resumeText: string;
}

const App: React.FC = () => {
<<<<<<< HEAD
=======
  const [isAuthenticated, setIsAuthenticated] = useState(false);
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
  const [analysisResults, setAnalysisResults] = useState<StoredAnalysis[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeView, setActiveView] = useState('Dashboard');
  const [selectedAnalysis, setSelectedAnalysis] = useState<StoredAnalysis | null>(null);
  const [jdText, setJdText] = useState<string>('');
  const [processingStatus, setProcessingStatus] = useState<{ current: number; total: number } | null>(null);
  const [resumeFileStatuses, setResumeFileStatuses] = useState<FileUploadStatus[]>([]);
<<<<<<< HEAD
  const [selectedResumeFiles, setSelectedResumeFiles] = useState<File[]>([]);
  const [recentAnalyses, setRecentAnalyses] = useState<RecentAnalysis[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Initialize job descriptions from local storage, or as an empty array if none are found.
  const defaultJobDescriptions: JobDescription[] = [
    {
      id: 'jd-1',
      title: 'Senior Frontend Developer',
      description: 'Seeking a Senior Frontend Developer with strong React, TypeScript, and performance optimization experience. Experience building accessible, responsive interfaces and integrating with REST/GraphQL APIs is required.',
    },
    {
      id: 'jd-2',
      title: 'Backend Engineer',
      description: 'Looking for a Backend Engineer experienced in Node.js, Express, and database design. Strong skills in API development, security, and scalable system architecture are essential.',
    },
    {
      id: 'jd-3',
      title: 'Data Analyst',
      description: 'Hiring a Data Analyst proficient in SQL, data visualization tools, and analytics workflows. Ideal candidates translate business requirements into actionable insights and reports.',
    },
    {
      id: 'jd-4',
      title: 'Product Manager',
      description: 'Product Manager needed to lead cross-functional teams, define roadmaps, and deliver customer-centric solutions. Experience with agile processes and stakeholder communication is a plus.',
    },
    {
      id: 'jd-5',
      title: 'DevOps Engineer',
      description: 'Seeking a DevOps Engineer with experience in CI/CD, cloud infrastructure, and container orchestration. Familiarity with monitoring, automation, and deployment pipelines is required.',
    },
  ];

  const [jobDescriptions, setJobDescriptions] = useState<JobDescription[]>(() => {
    try {
      const savedJds = window.localStorage.getItem('jobDescriptions');
      if (!savedJds) {
        return defaultJobDescriptions;
      }

      const parsed = JSON.parse(savedJds) as JobDescription[];
      const merged = [...parsed];
      for (const defaultJd of defaultJobDescriptions) {
        if (!parsed.some(jd => jd.id === defaultJd.id || jd.title === defaultJd.title)) {
          merged.push(defaultJd);
        }
      }
      return merged;
    } catch (error) {
      console.error("Failed to load job descriptions from local storage", error);
      return defaultJobDescriptions;
=======
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Initialize job descriptions from local storage, or as an empty array if none are found.
  const [jobDescriptions, setJobDescriptions] = useState<JobDescription[]>(() => {
    try {
      const savedJds = window.localStorage.getItem('jobDescriptions');
      return savedJds ? JSON.parse(savedJds) : [];
    } catch (error) {
      console.error("Failed to load job descriptions from local storage", error);
      return [];
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
    }
  });

  // State and effect for dark mode, moved to App for global scope.
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
        if (localStorage.theme === 'dark') return true;
        if (localStorage.theme === 'light') return false;
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false; // Default for non-browser environments
  });

<<<<<<< HEAD
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.language ?? 'en-US';
    }
    return 'en-US';
  });

=======
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
  useEffect(() => {
    if (isDarkMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

<<<<<<< HEAD
  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('language', language);
  }, [language]);

=======
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
  // Persist job descriptions to local storage whenever they change.
  useEffect(() => {
    try {
      window.localStorage.setItem('jobDescriptions', JSON.stringify(jobDescriptions));
<<<<<<< HEAD
=======
    // FIX: Added an opening curly brace to the catch block to fix a syntax error.
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
    } catch (error) {
      console.error("Failed to save job descriptions to local storage", error);
    }
  }, [jobDescriptions]);
  
  const handleResumeFilesChange = (files: File[]) => {
    const newFileStatuses = files.map(file => ({
      id: crypto.randomUUID(),
      file,
      status: 'pending' as const,
    }));
    setResumeFileStatuses(newFileStatuses);
<<<<<<< HEAD
    setSelectedResumeFiles(files);
=======
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
    setAnalysisResults([]); // Clear previous results when new files are selected
  };


<<<<<<< HEAD
  const handleAnalyze = async (jdInput: { file?: File; text?: string; label?: string }) => {
    const resumeFiles = selectedResumeFiles.length > 0 ? selectedResumeFiles : resumeFileStatuses.map(fs => fs.file);
    if (resumeFiles.length === 0) return;
=======
  const handleAnalyze = async (jdInput: { file?: File; text?: string }) => {
    const pendingFiles = resumeFileStatuses.filter(fs => fs.status === 'pending' || fs.status === 'error');
    if (pendingFiles.length === 0) return;
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
    
    setIsLoading(true);
    setError(null);
    setAnalysisResults([]);

    try {
        const jdContent = jdInput.text ?? await getInputAsText(jdInput.file!, 'Job Description');
        setJdText(jdContent);
        setActiveView('ResumeAnalysis');

<<<<<<< HEAD
        setResumeFileStatuses(prev => prev.map(fs => ({ ...fs, status: 'processing', error: undefined })));

=======
        setResumeFileStatuses(prev => prev.map(fs => ({ ...fs, status: 'processing' })));

        const resumeFiles = resumeFileStatuses.map(fs => fs.file);
        
        // Single, efficient API call for batch processing
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
        const batchResults = await analyzeResume(jdContent, resumeFiles);

        const newAnalysisResults: StoredAnalysis[] = [];
        let finalFileStatuses = [...resumeFileStatuses];

        // Pre-fetch all resume texts for storage to avoid multiple reads
        const resumeTextMap = new Map<string, string>();
        await Promise.all(resumeFiles.map(async file => {
            const text = await getInputAsText(file, 'Resume');
            resumeTextMap.set(file.name, text);
        }));

        batchResults.forEach(({ analysis, fileName }) => {
            const statusIndex = finalFileStatuses.findIndex(fs => fs.file.name === fileName);
            if (statusIndex !== -1) {
                const candidateName = fileName.replace(/\.[^/.]+$/, "").replace(/_/g, ' ');
                
                newAnalysisResults.push({
                    id: crypto.randomUUID(),
                    candidateName: candidateName,
                    job: { id: '1', title: 'Senior Software Engineer', department: 'Engineering' },
                    relevanceScore: analysis.relevanceScore,
                    verdict: analysis.verdict,
                    keySkillsMatch: analysis.matchingSkills.length,
                    missingSkills: analysis.missingSkills,
                    missingCertifications: analysis.missingCertifications || [],
                    missingProjects: analysis.missingProjects || [],
                    fullAnalysis: analysis,
                    resumeText: resumeTextMap.get(fileName) || '',
                });

                finalFileStatuses[statusIndex] = { ...finalFileStatuses[statusIndex], status: 'success' };
            }
        });

        setAnalysisResults(newAnalysisResults.sort((a, b) => b.relevanceScore - a.relevanceScore));
        setResumeFileStatuses(finalFileStatuses);
<<<<<<< HEAD
        setRecentAnalyses(prev => [
          {
            id: crypto.randomUUID(),
            jobTitle: jdInput.label || 'Custom JD',
            resumeCount: resumeFiles.length,
            when: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
          },
          ...prev.slice(0, 4),
        ]);
=======
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred during analysis.";
      console.error(err);
      setError(errorMessage);
      // If the batch fails, mark all processing files as errored
      setResumeFileStatuses(prev => prev.map(fs => 
        fs.status === 'processing' ? { ...fs, status: 'error', error: errorMessage } : fs
      ));
    } finally {
      setIsLoading(false);
      setProcessingStatus(null);
    }
  };


<<<<<<< HEAD
=======
  const handleLogin = () => {
    setIsAuthenticated(true);
  };
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    // Optional: Reset state on logout
    setAnalysisResults([]);
    setResumeFileStatuses([]);
    // Do not clear job descriptions on logout to persist them
    setActiveView('Dashboard');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
  return (
    <ToastProvider>
      <div className="flex h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
        <Sidebar 
          activeView={activeView} 
          setActiveView={setActiveView}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />
        <div className="flex-1 flex flex-col overflow-hidden">
<<<<<<< HEAD
          <Header onToggleSidebar={() => setIsSidebarOpen(prev => !prev)} />
=======
          <Header onLogout={handleLogout} onToggleSidebar={() => setIsSidebarOpen(prev => !prev)} />
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
          <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 md:p-8">
            {activeView === 'Dashboard' && 
              <Dashboard 
                  onAnalyze={handleAnalyze} 
                  isLoading={isLoading} 
                  jobDescriptions={jobDescriptions} 
                  processingStatus={processingStatus}
                  resumeFileStatuses={resumeFileStatuses}
<<<<<<< HEAD
                  selectedResumeFiles={selectedResumeFiles}
                  recentAnalyses={recentAnalyses}
=======
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
                  onResumeFilesChange={handleResumeFilesChange}
              />
            }
            {activeView === 'ResumeAnalysis' && (
              <ResumeAnalysisResults 
                  results={analysisResults} 
                  isLoading={isLoading} 
                  error={error}
                  onSelectResult={setSelectedAnalysis} 
                />
            )}
            {activeView === 'JobDescriptions' && <JobDescriptionsView jobDescriptions={jobDescriptions} setJobDescriptions={setJobDescriptions} />}
<<<<<<< HEAD
            {activeView === 'Settings' && <SettingsView isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} language={language} setLanguage={setLanguage} />}
=======
            {activeView === 'Settings' && <SettingsView isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />}
>>>>>>> 3ba8ff7395f6d56436e784b6810c48a1a2cd6bc3
          </main>
        </div>
        {selectedAnalysis && (
          <AnalysisDetailModal 
            analysis={selectedAnalysis}
            jobDescriptionText={jdText}
            onClose={() => setSelectedAnalysis(null)}
            rewriteResume={rewriteResume}
          />
        )}
      </div>
    </ToastProvider>
  );
};

export default App;