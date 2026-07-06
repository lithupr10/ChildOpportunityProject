import React, { useState } from 'react';
import { User, Mail, Lock, Plus, X, ArrowLeft, ArrowRight, Sparkles, Smile, ShieldCheck } from 'lucide-react';
import { ViewState, Child } from '../types';
import { AVAILABLE_INTERESTS } from '../data';

interface RegisterProps {
  onRegisterSuccess: (
    parentEmail: string,
    initialChildren: Omit<Child, 'id' | 'avatarColor'>[]
  ) => void;
  onNavigate: (view: ViewState) => void;
}

export default function Register({ onRegisterSuccess, onNavigate }: RegisterProps) {
  const [step, setStep] = useState<1 | 2>(1);
  
  // Step 1: Parent Info
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Step 2: Children Info
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState<number>(6);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [childrenList, setChildrenList] = useState<Omit<Child, 'id' | 'avatarColor'>[]>([]);
  
  // Local validation status
  const [error, setError] = useState('');

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName || !parentEmail || !password) {
      setError('Please fill in all parent account details to proceed.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleAddChild = () => {
    if (!childName) {
      setError('Please provide a name for your child.');
      return;
    }
    if (childAge < 0 || childAge > 12) {
      setError('This app tracks opportunities strictly for children up to 12 years old.');
      return;
    }
    
    setChildrenList([
      ...childrenList,
      {
        name: childName,
        age: childAge,
        interests: [...selectedInterests],
      }
    ]);
    
    // Reset child inputs for next child additions
    setChildName('');
    setChildAge(6);
    setSelectedInterests([]);
    setError('');
  };

  const handleRemoveAddedChild = (index: number) => {
    setChildrenList(childrenList.filter((_, idx) => idx !== index));
  };

  const handleFinishRegister = () => {
    let finalChildren = [...childrenList];
    if (childName) {
      if (childAge >= 0 && childAge <= 12) {
        finalChildren.push({
          name: childName,
          age: childAge,
          interests: [...selectedInterests],
        });
      }
    }

    if (finalChildren.length === 0) {
      setError('Please add at least one child profile to help us tailor local activities.');
      return;
    }

    onRegisterSuccess(parentEmail || 'newparent@example.com', finalChildren);
  };

  return (
    <div className="min-h-screen bg-slate-100/40 flex items-center justify-center p-4 sm:p-6 md:p-12" id="register-container">
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 max-w-4xl w-full overflow-hidden" id="register-card">
        
        {/* Step Indicator Header */}
        <div className="bg-slate-50 p-6 border-b border-slate-100" id="register-progress-bar">
          <div className="flex justify-between items-center max-w-md mx-auto" id="progress-wrapper">
            <div className="flex items-center gap-2" id="step-1-indicator">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                step === 1 ? 'bg-blue-600 text-white shadow-md' : 'bg-emerald-150 text-emerald-800 bg-emerald-50'
              }`}>
                {step === 1 ? '1' : '✓'}
              </div>
              <span className={`text-xs font-bold ${step === 1 ? 'text-slate-800' : 'text-slate-500'}`}>Parent Account</span>
            </div>
            
            <div className="h-px bg-slate-200 flex-1 mx-4"></div>
            
            <div className="flex items-center gap-2" id="step-2-indicator">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                step === 2 ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-100 text-slate-400'
              }`}>
                2
              </div>
              <span className={`text-xs font-bold ${step === 2 ? 'text-slate-800' : 'text-slate-400'}`}>Child Profiles</span>
            </div>
          </div>
        </div>

        {/* Errors view */}
        {error && (
          <div className="mx-6 sm:mx-10 mt-6 bg-rose-50 border border-rose-100 text-rose-700 text-sm p-4 rounded-xl flex items-start gap-2 animate-fade-in" id="register-error">
            <Smile className="w-5 h-5 shrink-0 rotate-180 text-rose-500" />
            <span>{error}</span>
          </div>
        )}

        {/* CONTENT BLOCK */}
        <div className="p-6 sm:p-10" id="register-content">
          
          {step === 1 ? (
            /* STEP 1: PARENT DETAILS */
            <form onSubmit={handleNextStep} className="space-y-6 max-w-lg mx-auto" id="parent-step-form">
              <div className="text-center mb-8" id="step-1-title">
                {/* Brand representation */}
                <div className="flex items-center justify-center gap-1.5 mb-2">
                  <span className="w-2 h-4 bg-blue-500 rounded-full"></span>
                  <span className="w-2 h-5 bg-rose-500 rounded-full"></span>
                  <span className="w-2 h-4 bg-yellow-400 rounded-full"></span>
                  <span className="text-xs font-extrabold text-slate-500 tracking-wider uppercase ml-1">Children Opportunity Project</span>
                </div>
                <h2 className="text-2xl font-black text-slate-800">Create Parent Account</h2>
                <p className="text-slate-500 text-xs mt-1">Set up your parenting profile to coordinate kid opportunities and reminders.</p>
              </div>

              <div id="parent-name-container">
                <label className="block text-xs font-bold text-slate-500 mb-1.5 ml-0.5">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input 
                    id="parent-name-input"
                    type="text" 
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Enter your full name" 
                    className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 focus:border-blue-600 rounded-xl text-slate-800 text-sm placeholder:text-slate-400 outline-none transition-all"
                  />
                </div>
              </div>

              <div id="parent-email-container">
                <label className="block text-xs font-bold text-slate-500 mb-1.5 ml-0.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input 
                    id="parent-email-input"
                    type="email" 
                    required
                    value={parentEmail}
                    onChange={(e) => setParentEmail(e.target.value)}
                    placeholder="Enter your email" 
                    className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 focus:border-blue-600 rounded-xl text-slate-800 text-sm placeholder:text-slate-400 outline-none transition-all"
                  />
                </div>
              </div>

              <div id="parent-password-container">
                <label className="block text-xs font-bold text-slate-500 mb-1.5 ml-0.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input 
                    id="parent-password-input"
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password" 
                    className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 focus:border-blue-600 rounded-xl text-slate-800 text-sm placeholder:text-slate-400 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between" id="step1-buttons">
                <button
                  id="cancel-register-button"
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="text-xs font-bold text-slate-500 hover:text-slate-700 underline cursor-pointer"
                >
                  Already have an account? Sign In
                </button>
                <button
                  id="step1-next-button"
                  type="submit"
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold rounded-xl flex items-center gap-2 cursor-pointer transition"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          ) : (
            /* STEP 2: KIDS PROFILE BUILDER */
            <div className="max-w-2xl mx-auto" id="children-step-form">
              <div className="text-center mb-8" id="step-2-title">
                <h2 className="text-2xl font-black text-slate-800">Tell Us About Your Children</h2>
                <p className="text-slate-500 text-xs mt-1">This application tracks library lessons, play sessions, and STEM events for ages up to 12.</p>
              </div>

              {/* Show already added children in small tags */}
              {childrenList.length > 0 && (
                <div className="mb-6 p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl" id="added-children-cards">
                  <h3 className="text-xs font-bold text-emerald-800 tracking-wider mb-2.5 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" /> Added Children ({childrenList.length})
                  </h3>
                  <div className="flex flex-wrap gap-2" id="children-tags-row">
                    {childrenList.map((ch, idx) => (
                      <div key={idx} className="bg-white border border-emerald-200 text-emerald-900 pl-3 pr-2 py-1.5 rounded-xl flex items-center gap-2 text-xs shadow-sm" id={`added-child-${idx}`}>
                        <span className="font-bold">{ch.name}</span>
                        <span className="bg-emerald-100 px-2 py-0.5 rounded-lg text-[10px] text-emerald-800 font-extrabold">{ch.age} yrs</span>
                        <button 
                          id={`remove-child-${idx}`}
                          type="button" 
                          onClick={() => handleRemoveAddedChild(idx)}
                          className="text-emerald-500 hover:text-rose-500 transition cursor-pointer p-0.5 hover:bg-slate-50 rounded-full"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add form */}
              <div className="bg-slate-50 border border-slate-105 rounded-2xl p-5 sm:p-6 space-y-5" id="child-creation-block">
                <h3 className="text-xs font-extrabold text-slate-700 tracking-wider uppercase flex items-center gap-1.5">
                  <Smile className="w-4.5 h-4.5 text-rose-500" /> 
                  <span>{childrenList.length > 0 ? 'Add Another Child' : 'First Child Detail'}</span>
                </h3>

                <div className="grid sm:grid-cols-2 gap-4" id="child-data-inputs">
                  <div id="child-name-container">
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 ml-0.5">Child's Name / Nickname</label>
                    <input 
                      id="child-name-input"
                      type="text" 
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      placeholder="e.g. Alex" 
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 focus:border-blue-650 rounded-xl text-slate-800 text-sm outline-none transition"
                    />
                  </div>
                  
                  <div id="child-age-container">
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 ml-0.5">Age (1 - 12)</label>
                    <div className="flex items-center gap-3 animate-fade-in" id="child-age-selector">
                      <input 
                        id="child-age-input"
                        type="range" 
                        min="1" 
                        max="12" 
                        value={childAge}
                        onChange={(e) => setChildAge(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <span className="text-xs font-extrabold text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 min-w-[70px] text-center">
                        {childAge} yrs
                      </span>
                    </div>
                  </div>
                </div>

                <div id="child-interests-container">
                  <label className="block text-xs font-bold text-slate-500 mb-2.5 ml-0.5">Select Learning Interests / Tags</label>
                  <div className="flex flex-wrap gap-2" id="interests-options-list">
                    {AVAILABLE_INTERESTS.map((interest) => {
                      const isSelected = selectedInterests.includes(interest);
                      return (
                        <button
                          id={`interest-btn-${interest.replace(/\s+/g, '-')}`}
                          key={interest}
                          type="button"
                          onClick={() => toggleInterest(interest)}
                          className={`text-xs px-3.5 py-1.5 rounded-xl border transition cursor-pointer font-bold ${
                            isSelected 
                            ? 'bg-blue-600 text-white border-transparent' 
                            : 'bg-white text-slate-650 border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {interest}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-end pt-2" id="add-child-action-wrapper">
                  <button
                    id="add-child-list-button"
                    type="button"
                    onClick={handleAddChild}
                    className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-blue-600" />
                    <span>Confirm & Add To List</span>
                  </button>
                </div>
              </div>

              {/* Progress and Finish actions */}
              <div className="pt-8 border-t border-slate-100 flex items-center justify-between mt-6" id="wizard-step-2-actions">
                <button
                  id="prev-step-button"
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-2.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-slate-500 text-xs font-bold flex items-center gap-2 transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Go Back</span>
                </button>

                <div className="flex items-center gap-2" id="right-actions-onboard">
                  <button
                    id="finish-register-button"
                    type="button"
                    onClick={handleFinishRegister}
                    className="px-6 py-2.5 bg-blue-600 text-white hover:bg-blue-700 text-xs font-black rounded-xl flex items-center gap-2 shadow-sm cursor-pointer transition"
                  >
                    <span>Create Dashboard</span>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
