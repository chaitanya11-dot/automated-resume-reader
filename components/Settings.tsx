import React, { useState } from 'react';

// --- Reusable Helper Components ---

interface SettingsCardProps {
    title: string;
    children: React.ReactNode;
}

const SettingsCard: React.FC<SettingsCardProps> = ({ title, children }) => (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
        </div>
        <div className="p-6 space-y-6">
            {children}
        </div>
    </div>
);

interface FormRowProps {
    label: string;
    htmlFor?: string;
    children: React.ReactNode;
}

const FormRow: React.FC<FormRowProps> = ({ label, htmlFor, children }) => (
    <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
        <label htmlFor={htmlFor} className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
        <div className="md:col-span-2">
            {children}
        </div>
    </div>
);

interface ToggleSwitchProps {
    id: string;
    label: string;
    description: string;
    enabled: boolean;
    onChange: (enabled: boolean) => void;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ id, label, description, enabled, onChange }) => {
    return (
        <label htmlFor={id} className="flex justify-between items-center w-full cursor-pointer">
            <div>
                <p className="font-medium text-slate-800 dark:text-slate-100">{label}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
            </div>
            <div className="relative inline-flex h-6 w-11 items-center">
                <input
                    id={id}
                    type="checkbox"
                    checked={enabled}
                    onChange={e => onChange(e.target.checked)}
                    className="sr-only"
                />
                <span className={`${enabled ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-600'} absolute inset-0 rounded-full transition-colors duration-200`} />
                <span className={`${enabled ? 'translate-x-5' : 'translate-x-0'} absolute left-0 inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200`} />
            </div>
        </label>
    );
};

const ChevronDownIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);


// --- Main Settings View Component ---
interface SettingsViewProps {
    isDarkMode: boolean;
    setIsDarkMode: (isDark: boolean) => void;
    language: string;
    setLanguage: (language: string) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ isDarkMode, setIsDarkMode, language, setLanguage }) => {
    const formInputClasses = "block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md text-sm shadow-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-800";

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Application Settings</h2>

            <SettingsCard title="Appearance & Language">
                <FormRow label="Interface Theme">
                    <ToggleSwitch 
                        id="dark-mode-toggle"
                        label="Dark Mode" 
                        description="Switch between light and dark themes."
                        enabled={isDarkMode}
                        onChange={setIsDarkMode}
                    />
                </FormRow>
                <FormRow label="Language" htmlFor="language-select">
                    <div className="relative">
                        <select id="language-select" value={language} onChange={e => setLanguage(e.target.value)} className={`${formInputClasses} appearance-none`}>
                            <option value="en-US">English (United States)</option>
                            <option value="es-ES">Español (España)</option>
                            <option value="fr-FR">Français (France)</option>
                            <option value="de-DE">Deutsch (Deutschland)</option>
                        </select>
                        <ChevronDownIcon />
                    </div>
                </FormRow>
            </SettingsCard>
        </div>
    );
};
