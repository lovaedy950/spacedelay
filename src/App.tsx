/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemsAndComparison } from './components/ProblemsAndComparison';
import { ProcessAndFeatures } from './components/ProcessAndFeatures';
import { BenefitsAndTable } from './components/BenefitsAndTable';
import { PricingAndFAQ } from './components/PricingAndFAQ';
import { CTAAndFooter } from './components/CTAAndFooter';

import { Onboarding } from './components/Onboarding';
import { Screening } from './components/Screening';
import { Dashboard } from './components/Dashboard';
import { AIAssistant } from './components/AIAssistant';
import { Tracker } from './components/Tracker';
import { ProfessionalReferrals } from './components/ProfessionalReferrals';

import { apiService, Child } from './services/api';
import { LayoutDashboard, MessageSquare, TrendingUp, ShieldAlert, ArrowLeft } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<'landing' | 'onboarding' | 'screening' | 'dashboard' | 'ai-assistant' | 'tracker' | 'referrals'>('landing');
  const [activeChild, setActiveChild] = useState<Child | null>(null);
  const [userId] = useState<string>('default_user_1'); // Seeded user in dev
  const [screeningStatus, setScreeningStatus] = useState<string>('Belum Pernah');

  // Load children profiles and check if there's an active child on mount
  useEffect(() => {
    const initApp = async () => {
      try {
        const children = await apiService.getChildren(userId);
        if (children.length > 0) {
          // Default to the first child
          setActiveChild(children[0]);
          
          // Fetch screening history to check status
          const history = await apiService.getScreeningHistory(children[0].id);
          if (history.length > 0) {
            setScreeningStatus(history[0].overallStatus);
          }
        }
      } catch (err) {
        console.error('Failed to initialize app profiles:', err);
      }
    };
    initApp();
  }, [userId]);

  // Update screening status when activeChild changes
  useEffect(() => {
    if (activeChild) {
      const loadStatus = async () => {
        try {
          const history = await apiService.getScreeningHistory(activeChild.id);
          if (history.length > 0) {
            setScreeningStatus(history[0].overallStatus);
          } else {
            setScreeningStatus('Belum Pernah');
          }
        } catch (err) {
          console.error('Failed to load screening status:', err);
        }
      };
      loadStatus();
    }
  }, [activeChild]);

  const handleStartOnboarding = () => {
    setView('onboarding');
  };

  const handleOnboardingSuccess = (child: Child) => {
    setActiveChild(child);
    setView('screening'); // Proceed to screening immediately
  };

  const handleScreeningSuccess = () => {
    setView('dashboard');
  };

  const handleChildChange = (child: Child) => {
    setActiveChild(child);
  };

  const renderActiveView = () => {
    switch (view) {
      case 'landing':
        return (
          <>
            <Hero onStartClick={handleStartOnboarding} />
            <ProblemsAndComparison />
            <ProcessAndFeatures />
            <BenefitsAndTable />
            <PricingAndFAQ />
            <CTAAndFooter />
          </>
        );
      case 'onboarding':
        return (
          <div className="py-12 px-4">
            <Onboarding
              userId={userId}
              onSuccess={handleOnboardingSuccess}
              onBack={() => setView('landing')}
            />
          </div>
        );
      case 'screening':
        return (
          <div className="py-8 px-4">
            {activeChild && (
              <Screening
                childId={activeChild.id}
                onSuccess={handleScreeningSuccess}
                onCancel={() => setView(activeChild ? 'dashboard' : 'landing')}
              />
            )}
          </div>
        );
      
      // Inside App views
      case 'dashboard':
      case 'ai-assistant':
      case 'tracker':
      case 'referrals':
        if (!activeChild) {
          setView('onboarding');
          return null;
        }

        return (
          <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
            {/* Inside App Nav Tabs */}
            <div className="flex flex-wrap items-center justify-between border-b border-outline-variant/30 pb-2">
              <div className="flex flex-wrap gap-1">
                <button
                  onClick={() => setView('dashboard')}
                  className={`flex items-center gap-2 px-5 py-3 rounded-t-2xl text-xs font-bold uppercase transition-all cursor-pointer border-b-2 ${
                    view === 'dashboard'
                      ? 'border-primary text-primary bg-teal-muted/30 font-extrabold'
                      : 'border-transparent text-outline hover:text-on-surface'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </button>
                <button
                  onClick={() => setView('ai-assistant')}
                  className={`flex items-center gap-2 px-5 py-3 rounded-t-2xl text-xs font-bold uppercase transition-all cursor-pointer border-b-2 ${
                    view === 'ai-assistant'
                      ? 'border-primary text-primary bg-teal-muted/30 font-extrabold'
                      : 'border-transparent text-outline hover:text-on-surface'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  Tanya AI
                </button>
                <button
                  onClick={() => setView('tracker')}
                  className={`flex items-center gap-2 px-5 py-3 rounded-t-2xl text-xs font-bold uppercase transition-all cursor-pointer border-b-2 ${
                    view === 'tracker'
                      ? 'border-primary text-primary bg-teal-muted/30 font-extrabold'
                      : 'border-transparent text-outline hover:text-on-surface'
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  Tracker Perkembangan
                </button>
                <button
                  onClick={() => setView('referrals')}
                  className={`flex items-center gap-2 px-5 py-3 rounded-t-2xl text-xs font-bold uppercase transition-all cursor-pointer border-b-2 ${
                    view === 'referrals'
                      ? 'border-primary text-primary bg-teal-muted/30 font-extrabold'
                      : 'border-transparent text-outline hover:text-on-surface'
                  }`}
                >
                  <ShieldAlert className="w-4 h-4" />
                  Rujukan Dokter & Terapi
                </button>
              </div>

              {/* Back to landing link */}
              <button
                onClick={() => setView('landing')}
                className="flex items-center gap-1.5 text-xs font-bold text-outline hover:text-primary transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Kembali ke Landing Page
              </button>
            </div>

            {/* View renders */}
            {view === 'dashboard' && (
              <Dashboard
                child={activeChild}
                userId={userId}
                onNavigate={(v) => setView(v)}
                onChildChange={handleChildChange}
                onAddChild={() => setView('onboarding')}
              />
            )}
            {view === 'ai-assistant' && (
              <AIAssistant
                child={activeChild}
                userId={userId}
                screeningStatus={screeningStatus}
              />
            )}
            {view === 'tracker' && (
              <Tracker child={activeChild} />
            )}
            {view === 'referrals' && (
              <ProfessionalReferrals child={activeChild} />
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-surface-warm font-body text-on-surface selection:bg-primary/20">
      <Header 
        onStartClick={handleStartOnboarding} 
        activeChild={activeChild} 
        onGoToDashboard={() => setView('dashboard')}
        currentView={view}
        onGoToLanding={() => setView('landing')}
      />
      <main>
        {renderActiveView()}
      </main>
    </div>
  );
}
