import React, { useState } from 'react';
import { useAuth, SavedPromptDoc, CollectionDoc, PromptHistoryDoc } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { prompts } from '../data/prompts';
import { categories } from '../data/taxonomy';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FolderPlus, 
  Bookmark, 
  History, 
  Trash2, 
  Copy, 
  Check, 
  Folder, 
  User as UserIcon, 
  Layers, 
  Plus, 
  X,
  BookmarkCheck,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

export default function Profile() {
  const { 
    user, 
    loading, 
    signInWithGoogle, 
    saves, 
    unsavePrompt, 
    copyHistory, 
    clearHistory, 
    addHistory,
    collections, 
    createCollection, 
    deleteCollection, 
    addPromptToCollection, 
    removePromptFromCollection 
  } = useAuth();
  
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const isRtl = language === 'ar';

  const [activeTab, setActiveTab] = useState<'saves' | 'collections' | 'history'>('saves');
  const [newColName, setNewColName] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPromptForCol, setSelectedPromptForCol] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openedColId, setOpenedColId] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-10 h-10 border-4 border-ink border-t-accent rounded-full animate-spin mb-4" />
        <p className="font-mono text-sm font-bold uppercase">{isRtl ? "جاري تحميل البيانات..." : "Securing Data Connection..."}</p>
      </div>
    );
  }

  // Not Logged In Screen
  if (!user) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-6 brutal-card bg-paper text-ink space-y-6 text-center border-4 border-ink relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-3 bg-brutal-yellow" />
        <div className="w-20 h-20 bg-accent text-ink brutal-border brutal-shadow-sm mx-auto flex items-center justify-center rounded-full">
          <UserIcon size={40} />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">
            {t.authTitle}
          </h1>
          <p className="text-sm font-bold text-ink/70 max-w-md mx-auto leading-relaxed">
            {t.authSubtitle}
          </p>
        </div>

        <button
          onClick={signInWithGoogle}
          className="brutal-btn bg-brutal-lime text-ink text-base md:text-lg font-black px-8 py-3.5 mx-auto block hover:bg-ink hover:text-paper"
        >
          {t.signInWithGoogle}
        </button>
      </div>
    );
  }

  const handleCreateCollectionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    await createCollection(newColName.trim());
    setNewColName('');
    setShowCreateModal(false);
  };

  const handleCopyPrompt = (text: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    addHistory(id).catch(err => console.error("Could not append history: ", err));
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const savedPromptsList = prompts.filter(p => saves.some(s => s.promptId === p.id));

  return (
    <div className="space-y-8">
      {/* 1. USER PROFILE PROFILE HEADER CARD */}
      <div className="brutal-card bg-accent text-ink p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 border-4 border-ink relative overflow-hidden">
        {/* Background microtexture details */}
        <div className="absolute top-0 bottom-0 right-0 left-0 bg-dot-pattern opacity-10 pointer-events-none" />
        
        {user.photoURL ? (
          <img 
            src={user.photoURL} 
            alt={user.displayName || "User"} 
            className="w-20 h-20 rounded-full border-4 border-ink brutal-shadow-sm shrink-0 referrerPolicy='no-referrer'" 
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-paper text-ink border-4 border-ink font-black text-3xl flex items-center justify-center shrink-0">
            {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
          </div>
        )}

        <div className="flex-grow text-center md:text-start space-y-1 relative z-10">
          <div className="inline-block bg-paper border-2 border-ink text-ink font-mono text-[10px] font-bold uppercase px-2 py-0.5 mb-2">
            {isRtl ? "عضو معتمد" : "VERIFIED MEMBER"}
          </div>
          <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tight">
            {user.displayName || (isRtl ? "مستخدم مخزن الأوامر" : "Vault Explorer")}
          </h1>
          <p className="text-sm font-bold font-mono text-ink/70">
            {user.email}
          </p>
        </div>

        <div className="flex flex-col gap-2 shrink-0 w-full md:w-auto relative z-10 md:text-end">
          <div className="bg-paper border-2 border-ink px-4 py-2 text-center font-mono text-xs font-bold brutal-shadow-sm">
            🚀 {saves.length} {isRtl ? "مفضلة" : t.allSavesPlural}
          </div>
        </div>
      </div>

      {/* 2. DASHBOARD TABS RAILS */}
      <div className="flex flex-col md:flex-row gap-4 border-b-4 border-ink pb-1">
        <div className="flex flex-wrap gap-2 md:flex-grow">
          <button
            onClick={() => setActiveTab('saves')}
            className={`brutal-btn flex items-center gap-2 text-sm font-black uppercase px-5 py-3 ${
              activeTab === 'saves' ? 'bg-brutal-cyan text-ink' : 'bg-paper text-ink'
            }`}
          >
            <Bookmark size={16} />
            <span>{t.mySavedPrompts} ({saves.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('collections')}
            className={`brutal-btn flex items-center gap-2 text-sm font-black uppercase px-5 py-3 ${
              activeTab === 'collections' ? 'bg-brutal-yellow text-ink' : 'bg-paper text-ink'
            }`}
          >
            <Layers size={16} />
            <span>{t.myCollections} ({collections.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`brutal-btn flex items-center gap-2 text-sm font-black uppercase px-5 py-3 ${
              activeTab === 'history' ? 'bg-brutal-pink text-ink' : 'bg-paper text-ink'
            }`}
          >
            <History size={16} />
            <span>{t.myPromptHistory} ({copyHistory.length})</span>
          </button>
        </div>

        <div className="shrink-0">
          {activeTab === 'collections' && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="brutal-btn bg-brutal-lime text-ink text-sm font-black uppercase px-5 py-3 flex items-center justify-center gap-2 w-full md:w-auto"
            >
              <FolderPlus size={16} />
              <span>{t.createCollectionBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* 3. ACTIVE TAB PANEL CONTENT */}
      <div>
        {/* TAB 1: SAVES LISTING */}
        {activeTab === 'saves' && (
          <div className="space-y-6">
            {savedPromptsList.length === 0 ? (
              <div className="brutal-card p-10 text-center bg-paper text-ink/70 border-3 border-ink font-bold">
                {t.promptSavesEmpty}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedPromptsList.map((prompt) => {
                  const catInfo = categories.find(c => c.id === prompt.category);
                  
                  return (
                    <div 
                      key={prompt.id} 
                      className="brutal-card p-6 bg-paper text-ink border-3 border-ink flex flex-col justify-between space-y-4 hover:translate-y-0.5 hover:shadow-md transition-all relative overflow-hidden"
                    >
                      {catInfo && (
                        <div className="absolute top-0 right-0 left-0 h-1.5" style={{ backgroundColor: catInfo.hexColor }} />
                      )}
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="bg-accent text-ink text-[10px] font-black uppercase px-2 py-0.5 border-2 border-ink">
                            {catInfo?.name[language]}
                          </span>
                          
                          <button
                            onClick={() => unsavePrompt(prompt.id)}
                            className="p-1 text-ink hover:text-brutal-pink transition-colors"
                            title={isRtl ? "حذف من المفضلة" : "Remove from favorites"}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <h3 className="text-xl font-black hover:underline cursor-pointer" onClick={() => navigate(`/prompt/${prompt.slug}`)}>
                          {prompt.title[language]}
                        </h3>

                        <p className="text-xs font-semibold text-ink/70 line-clamp-2">
                          {prompt.bestToolReason[language]}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-ink/15 flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() => setSelectedPromptForCol(prompt.id)}
                          className="text-xs font-black uppercase border-2 border-ink px-2.5 py-1.5 bg-brutal-yellow text-ink hover:bg-ink hover:text-paper"
                        >
                          📂 {t.addToCollection}
                        </button>

                        <div className="flex gap-2">
                          <button
                            onClick={(e) => handleCopyPrompt(prompt.promptText, prompt.id, e)}
                            className={`brutal-btn text-xs font-black px-3 py-1.5 ${
                              copiedId === prompt.id ? 'bg-brutal-lime' : 'bg-paper'
                            }`}
                          >
                            {copiedId === prompt.id ? <Check size={14} className="inline mr-1" /> : <Copy size={14} className="inline mr-1" />}
                            <span>{copiedId === prompt.id ? t.copiedSuccess : t.copyBtn}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: COLLECTIONS LISTING */}
        {activeTab === 'collections' && (
          <div className="space-y-6">
            {collections.length === 0 ? (
              <div className="brutal-card p-10 text-center bg-paper text-ink/70 border-3 border-ink font-bold">
                {t.collectionsEmpty}
              </div>
            ) : (
              <div className="space-y-6">
                {collections.map((col) => {
                  const isOpened = openedColId === col.id;
                  const colPrompts = prompts.filter(p => col.promptIds?.includes(p.id));

                  return (
                    <div key={col.id} className="brutal-card bg-paper text-ink border-3 border-ink overflow-hidden">
                      {/* Header bar of collection */}
                      <div 
                        onClick={() => setOpenedColId(isOpened ? null : col.id)}
                        className="bg-accent/35 p-5 flex items-center justify-between border-b-3 border-ink cursor-pointer hover:bg-accent/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Folder className="text-brutal-yellow shrink-0 fill-current" size={24} />
                          <div>
                            <h3 className="font-black text-lg md:text-xl uppercase">
                              {col.name}
                            </h3>
                            <span className="font-mono text-xs font-bold text-ink/60">
                              {col.promptIds?.length || 0} {isRtl ? "مخزن" : "items"}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3" onClick={e => e.stopPropagation()}>
                          <button
                            onClick={() => deleteCollection(col.id)}
                            className="p-1.5 border-2 border-ink bg-brutal-pink text-ink hover:bg-ink hover:text-paper"
                            title={isRtl ? "حذف الملف" : "Delete Collection"}
                          >
                            <Trash2 size={16} />
                          </button>
                          
                          <button 
                            onClick={() => setOpenedColId(isOpened ? null : col.id)}
                            className="p-1.5 border-2 border-ink bg-paper"
                          >
                            {isOpened ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                          </button>
                        </div>
                      </div>

                      {/* Prompts list under this collection */}
                      {isOpened && (
                        <div className="p-4 bg-[#fdfaf2] space-y-3">
                          {colPrompts.length === 0 ? (
                            <div className="text-center py-6 font-semibold text-xs text-ink/50 font-mono">
                              {isRtl ? "هذا الملف فارغ حالياً. أضف أوامر مضافة للبروفايل!" : "This collection is empty. Bookmark prompts and assign them here."}
                            </div>
                          ) : (
                            <div className="divide-y-2 divide-ink/10">
                              {colPrompts.map((p) => (
                                <div key={p.id} className="py-3 flex items-center justify-between gap-4">
                                  <div className="text-start">
                                    <h4 
                                      className="font-bold text-sm md:text-base hover:underline cursor-pointer" 
                                      onClick={() => navigate(`/prompt/${p.slug}`)}
                                    >
                                      {p.title[language]}
                                    </h4>
                                    <span className="font-mono text-[10px] bg-paper border border-ink text-ink px-1.5 py-0.5 rounded">
                                      {p.tool}
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <button
                                      onClick={(e) => handleCopyPrompt(p.promptText, p.id, e)}
                                      className="p-1.5 border border-ink bg-paper text-xs font-bold hover:bg-accent flex items-center gap-1"
                                    >
                                      {copiedId === p.id ? <Check size={12} /> : <Copy size={12} />}
                                      <span className="hidden sm:inline text-[10px]">{copiedId === p.id ? t.copiedSuccess : t.copyBtn}</span>
                                    </button>
                                    
                                    <button
                                      onClick={() => removePromptFromCollection(col.id, p.id)}
                                      className="p-1.5 hover:text-brutal-pink transition-colors"
                                      title={isRtl ? "إزالة من الملف" : "Remove from folder"}
                                    >
                                      <X size={15} />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: HISTORY LISTING */}
        {activeTab === 'history' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b-2 border-ink/10 pb-2">
              <h3 className="font-black text-lg uppercase flex items-center gap-2">
                <History size={18} />
                <span>{t.historyTitle}</span>
              </h3>
              {copyHistory.length > 0 && (
                <button
                  onClick={clearHistory}
                  className="text-xs font-bold bg-brutal-pink hover:bg-ink hover:text-paper border-2 border-ink px-3 py-1.5"
                >
                  {isRtl ? "مسح السجل" : "Clear History"}
                </button>
              )}
            </div>

            {copyHistory.length === 0 ? (
              <div className="brutal-card p-10 text-center bg-paper text-ink/70 border-3 border-ink font-bold">
                {t.promptHistoryEmpty}
              </div>
            ) : (
              <div className="space-y-3">
                {copyHistory.map((hist, index) => {
                  const promptInfo = prompts.find(p => p.id === hist.promptId);
                  if (!promptInfo) return null;

                  return (
                    <div 
                      key={`${hist.promptId}_${index}`} 
                      className="brutal-card p-4 bg-paper text-ink border-2 border-ink flex items-center justify-between gap-4"
                    >
                      <div className="text-start">
                        <Link to={`/prompt/${promptInfo.slug}`} className="font-black text-sm md:text-base hover:underline block">
                          {promptInfo.title[language]}
                        </Link>
                        {hist.createdAt && (
                          <span className="font-mono text-[10px] text-ink/50">
                            {new Date(hist.createdAt.seconds * 1000).toLocaleString(language === 'ar' ? 'ar-EG' : 'en-US')}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={(e) => handleCopyPrompt(promptInfo.promptText, promptInfo.id, e)}
                        className={`text-xs font-bold border-2 border-ink px-3 py-1.5 ${
                          copiedId === promptInfo.id ? 'bg-brutal-lime' : 'bg-paper'
                        }`}
                      >
                        {copiedId === promptInfo.id ? <Check size={12} className="inline mr-1" /> : <Copy size={12} className="inline mr-1" />}
                        <span>{copiedId === promptInfo.id ? t.copiedSuccess : t.copyBtn}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 4. MODAL: CREATE COLLECTION DIALOG */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/75">
          <div className="brutal-card bg-paper text-ink p-6 max-w-sm w-full border-4 border-ink relative brutal-shadow-lg">
            <h3 className="font-black text-xl mb-4 border-b-2 border-ink pb-2 uppercase">
              {t.createCollectionTitle}
            </h3>

            <form onSubmit={handleCreateCollectionSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="font-mono text-xs font-bold block">{t.colNameLabel}</label>
                <input
                  type="text"
                  placeholder={t.collectionNamePlaceholder}
                  value={newColName}
                  onChange={e => setNewColName(e.target.value)}
                  className="w-full brutal-input p-2 font-sans font-bold bg-paper"
                  autoFocus
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="text-xs font-bold uppercase border-2 border-ink px-4 py-2 hover:bg-accent"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="text-xs font-black uppercase border-2 border-ink bg-brutal-lime text-ink px-4 py-2 hover:bg-ink hover:text-paper"
                >
                  {t.createBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. MODAL: ASSIGN PROMPT TO COLLECTION */}
      {selectedPromptForCol && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/75">
          <div className="brutal-card bg-paper text-ink p-6 max-w-sm w-full border-4 border-ink relative brutal-shadow-lg">
            <button 
              onClick={() => setSelectedPromptForCol(null)}
              className="absolute top-4 outline-none right-4 p-1 brutal-border hover:bg-brutal-pink"
            >
              <X size={14} />
            </button>

            <h3 className="font-black text-lg mb-4 border-b-2 border-ink pb-2 uppercase">
              {isRtl ? "إضافة الأوامر إلى ملف" : "Organize Into Collection"}
            </h3>

            {collections.length === 0 ? (
              <div className="space-y-4 text-center">
                <p className="text-xs font-semibold text-ink/70">
                  {isRtl ? "ليس لديك أي ملفات حالياً!" : "You have not set up any folder collections yet!"}
                </p>
                <button
                  onClick={() => {
                    setSelectedPromptForCol(null);
                    setShowCreateModal(true);
                  }}
                  className="text-xs font-black border-2 border-ink bg-brutal-yellow text-ink px-4 py-2"
                >
                  {t.createCollectionBtn}
                </button>
              </div>
            ) : (
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {collections.map(col => {
                  const alreadySaved = col.promptIds?.includes(selectedPromptForCol);

                  return (
                    <button
                      key={col.id}
                      onClick={() => {
                        if (alreadySaved) {
                          removePromptFromCollection(col.id, selectedPromptForCol);
                        } else {
                          addPromptToCollection(col.id, selectedPromptForCol);
                        }
                      }}
                      className={`w-full p-2.5 border-2 text-start font-bold text-xs flex items-center justify-between border-ink transition-colors ${
                        alreadySaved ? 'bg-brutal-lime' : 'bg-paper hover:bg-accent'
                      }`}
                    >
                      <span>📂 {col.name}</span>
                      <span>{alreadySaved ? (isRtl ? "مضاف ✓" : "Assigned ✓") : (isRtl ? "إضافة" : "Add")}</span>
                    </button>
                  );
                })}
              </div>
            )}
            
            <div className="mt-4 pt-3 border-t border-ink/10 text-end">
              <button
                onClick={() => setSelectedPromptForCol(null)}
                className="text-xs font-mono font-bold bg-paper border border-ink px-3 py-1.5"
              >
                {isRtl ? "تم" : "Done"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
