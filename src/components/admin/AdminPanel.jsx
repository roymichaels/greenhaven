
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { X, Code, Edit3, Save, Plus, ChevronUp, Settings, FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import CodeOutput from './CodeOutput';
import EditMode from './EditMode';

export default function AdminPanel({
  isOpen,
  onClose,
  menuData,
  setMenuData,
  priceTiers,
  setPriceTiers,
  translations,
  setTranslations,
  settings,
  setSettings,
  pendingChanges,
  onClearChanges,
  onSavePendingChanges,
  onShowToast
}) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedMenuData, setEditedMenuData] = useState(null);
  const [editedPriceTiers, setEditedPriceTiers] = useState(null);
  const [editedTranslations, setEditedTranslations] = useState(null);
  const [editedSettings, setEditedSettings] = useState(null);

  const enterEditMode = () => {
    setEditedMenuData(JSON.parse(JSON.stringify(menuData)));
    setEditedPriceTiers(JSON.parse(JSON.stringify(priceTiers)));
    setEditedTranslations(JSON.parse(JSON.stringify(translations)));
    setEditedSettings(JSON.parse(JSON.stringify(settings)));
    setIsEditMode(true);
  };

  const handleFinishEditing = () => {
    setMenuData(editedMenuData);
    setPriceTiers(editedPriceTiers);
    setTranslations(editedTranslations);
    setSettings(editedSettings);
    onSavePendingChanges({
      menuData: editedMenuData,
      priceTiers: editedPriceTiers,
      translations: editedTranslations,
      settings: editedSettings
    });
    setIsEditMode(false);
    if (onShowToast) {
      onShowToast('Changes saved to browser. Update the code to make them permanent.', 'success');
    }
  };

  const handleCancelEditing = () => {
    setEditedMenuData(null);
    setEditedPriceTiers(null);
    setEditedTranslations(null);
    setEditedSettings(null);
    setIsEditMode(false);
  };

  const handlePublishChanges = () => {
    onClearChanges();
    if (onShowToast) {
      onShowToast('Local changes cleared. Live data restored.', 'info');
    }
  };

  const hasPendingChanges = Object.keys(pendingChanges).length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[80] backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-[90] bg-zinc-900 rounded-t-2xl shadow-2xl flex flex-col"
            style={{ 
              height: 'calc(100% - 40px)',
              maxHeight: 'calc(100% - 40px)'
            }}
          >
            <div className="flex-shrink-0 flex justify-center py-3 bg-zinc-800 rounded-t-2xl cursor-grab" onClick={onClose}>
              <div className="w-10 h-1 bg-zinc-600 rounded-full"></div>
            </div>

            {isEditMode ? (
              <EditMode
                menuData={editedMenuData}
                setMenuData={setEditedMenuData}
                priceTiers={editedPriceTiers}
                setPriceTiers={setEditedPriceTiers}
                translations={editedTranslations}
                setTranslations={setEditedTranslations}
                settings={editedSettings}
                setSettings={setEditedSettings}
                onFinish={handleFinishEditing}
                onCancel={handleCancelEditing}
              />
            ) : (
              <div className="flex-1 overflow-y-auto">
                <div className="p-4">
                  <div className="flex items-center justify-between pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-amber-900/50 flex items-center justify-center">
                        <Settings className="w-5 h-5 text-amber-500" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-white">
                          Admin Panel
                        </h2>
                      </div>
                    </div>
                    
                    <Button 
                      onClick={onClose} 
                      variant="ghost" 
                      size="icon"
                      className="w-9 h-9 rounded-full bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>
                  
                  <div className="flex gap-3 mb-6">
                    {hasPendingChanges && (
                      <Button
                        onClick={handlePublishChanges}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-lg py-2.5 font-semibold"
                      >
                        Publish Changes
                      </Button>
                    )}
                    <Button
                      onClick={enterEditMode}
                      className="flex-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg py-2.5 font-semibold"
                    >
                      <Edit3 className="w-4 h-4 mr-2" />
                      Edit Menu
                    </Button>
                  </div>

                  {hasPendingChanges && (
                    <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4 mb-4">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-red-900/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-red-400 text-lg">⚠️</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-red-300 mb-1">
                            Pending Changes
                          </h3>
                          <p className="text-red-400 text-sm leading-relaxed">
                            You have unsaved changes. Copy the code below and replace the content of <code className="bg-red-900/40 px-1.5 py-0.5 rounded text-xs">components/data/menu.js</code> to make them permanent.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="bg-amber-900/30 border border-amber-500/50 rounded-lg p-4 mb-6">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-amber-900/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <FileText className="w-4 h-4 text-amber-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-amber-400 mb-1">
                          How to Apply Changes
                        </h3>
                        <p className="text-amber-400 text-sm leading-relaxed">
                          Copy the generated JavaScript code below and replace the entire content of your <code className="bg-amber-900/40 px-1.5 py-0.5 rounded text-xs">components/data/menu.js</code> file.
                        </p>
                      </div>
                    </div>
                  </div>

                  <CodeOutput
                    title="Complete Menu Configuration (components/data/menu.js)"
                    data={{ translations, priceTiers, menuData, settings }}
                  />
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
