import type { AnalysisResult } from '../types';
import * as pdfjs from 'pdfjs-dist';

// Text extraction stays entirely client-side via pdf.js — this never
// requires an API key and never leaves the browser until analysis time.
const pdfjsVersion = '4.4.168';
pdfjs.GlobalWorkerOptions.workerSrc = `https://esm.sh/pdfjs-dist@${pdfjsVersion}/build/pdf.worker.js`;

// The backend runs locally and needs no API key. In dev, Vite proxies
// /api to http://localhost:5000 (see vite.config.ts). In production,
// set VITE_API_BASE_URL to wherever the backend is deployed, or serve
// both from the same origin and leave this as '/api'.
const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || '/api';

export const getInputAsText = async (input: string | File, label: string): Promise<string> => {
  if (typeof input === 'string') {
    return input;
  }

  if (input.type === 'application/pdf') {
    try {
      const arrayBuffer = await input.arrayBuffer();
      const loadingTask = pdfjs.getDocument(arrayBuffer);
      const pdf = await loadingTask.promise;

      let fullText = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item) => (item as any).str).join(' ');
        fullText += pageText + '\n';
      }
      return fullText;
    } catch (error) {
      console.error(`Failed to parse PDF file '${input.name}':`, error);
      throw new Error(`Failed to read content from PDF '${input.name}'. The file might be corrupted.`);
    }
  }

  if (input.type === 'text/plain') {
    return input.text();
  }

  throw new Error(`Unsupported file type for ${label} ('${input.name}'). Please upload a PDF or TXT file.`);
};

interface BatchAnalysisResult {
  analysis: AnalysisResult;
  fileName: string;
}

async function parseErrorResponse(response: Response): Promise<string> {
  try {
    const data = await response.json();
    return data?.error || `Request failed with status ${response.status}.`;
  } catch {
    return `Request failed with status ${response.status}.`;
  }
}

export const analyzeResume = async (
  jobDescription: string | File,
  resumes: File[]
): Promise<BatchAnalysisResult[]> => {
  const jdText = await getInputAsText(jobDescription, 'Job Description');

  const resumeData = await Promise.all(
    resumes.map(async (file) => ({
      fileName: file.name,
      text: await getInputAsText(file, 'Resume'),
    }))
  );

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobDescription: jdText, resumes: resumeData }),
    });
  } catch (err) {
    throw new Error(
      'Could not reach the analysis backend. Make sure it is running (cd backend && npm start).'
    );
  }

  if (!response.ok) {
    throw new Error(await parseErrorResponse(response));
  }

  const results = (await response.json()) as BatchAnalysisResult[];
  return results;
};

export const rewriteResume = async (
  resumeText: string,
  jobDescriptionText: string
): Promise<string> => {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/rewrite`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeText, jobDescriptionText }),
    });
  } catch (err) {
    throw new Error(
      'Could not reach the rewrite backend. Make sure it is running (cd backend && npm start).'
    );
  }

  if (!response.ok) {
    throw new Error(await parseErrorResponse(response));
  }

  const data = await response.json();
  return data.rewrittenText as string;
};
