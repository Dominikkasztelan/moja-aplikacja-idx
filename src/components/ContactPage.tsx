
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, CheckCircle, AlertCircle, Mail, User, MessageSquare } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

// Symulacja bazy danych, aby uniknąć błędów przy odkomentowaniu kodu Firebase
// const db = {}; 
// const collection = (db: any, name: string) => `collection_${name}`;
// const addDoc = (ref: string, data: any) => Promise.resolve();

export default function ContactPage() {
  const { t } = useTranslation();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'general',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (formData.name.length < 2) newErrors.name = t('contact.errors.name');
    if (!formData.email.includes('@')) newErrors.email = t('contact.errors.email');
    if (formData.message.length < 10) newErrors.message = t('contact.errors.message');
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    try {
      // Symulacja wysyłki
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus('success');
      setFormData({ name: '', email: '', topic: 'general', message: '' });
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  const topics = ['general', 'bug', 'collab', 'other'];

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 my-8">
      
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">
          {t('contact.title')}
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400">
          {t('contact.subtitle')}
        </p>
      </div>

      {status === 'success' ? (
        <div className="flex flex-col items-center justify-center p-8 bg-green-50 dark:bg-green-900/20 rounded-xl text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
          <h3 className="text-xl font-bold text-green-700 dark:text-green-400">{t('contact.success.title')}</h3>
          <p className="text-green-600 dark:text-green-500 mt-2">{t('contact.success.desc')}</p>
          <button 
            onClick={() => setStatus('idle')}
            className="mt-6 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            {t('contact.sendAnother')}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                <User size={16} /> {t('contact.name')}
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className={`w-full p-3 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 outline-none transition-all ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200 dark:border-zinc-700 focus:ring-blue-500'}`}
                placeholder="Jan Kowalski"
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                <Mail size={16} /> {t('contact.email')}
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className={`w-full p-3 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 outline-none transition-all ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200 dark:border-zinc-700 focus:ring-blue-500'}`}
                placeholder="jan@example.com"
              />
              {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
            </div>
          </div>

          <div className="space-y-2 relative z-10">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {t('contact.topic')}
            </label>
            <Select 
              value={formData.topic}
              onValueChange={(value) => setFormData({...formData, topic: value})}
            >
                <SelectTrigger className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                    <SelectValue placeholder={t('contact.topic')} />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                    {topics.map(topic => (
                        <SelectItem key={topic} value={topic}>{t(`contact.topics.${topic}`)}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
              <MessageSquare size={16} /> {t('contact.message')}
            </label>
            <textarea
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className={`w-full p-3 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 outline-none resize-none transition-all ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200 dark:border-zinc-700 focus:ring-blue-500'}`}
              placeholder={t('contact.placeholder')}
            />
            {errors.message && <p className="text-xs text-red-500">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
          >
            {status === 'loading' ? (
              <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                {t('contact.send')} <Send size={18} />
              </>
            )}
          </button>
          
          {status === 'error' && (
            <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
              <AlertCircle size={16} />
              {t('contact.error')}
            </div>
          )}
        </form>
      )}
    </div>
  );
}
