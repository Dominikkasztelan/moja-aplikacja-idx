
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, CheckCircle, AlertCircle, Mail, User, MessageSquare } from 'lucide-react';
// import { addDoc, collection } from 'firebase/firestore'; 
// import { db } from '../firebase'; // Odkomentuj, gdy będziesz miał config

export default function ContactPage() {
  const { t } = useTranslation();
  
  // Stan formularza
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'general', // Domyślny temat
    message: ''
  });

  // Stan UI
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Prosta walidacja
  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (formData.name.length < 2) newErrors.name = t('contact.errors.name', 'Imię musi mieć co najmniej 2 znaki');
    if (!formData.email.includes('@')) newErrors.email = t('contact.errors.email', 'Wprowadź poprawny adres email');
    if (formData.message.length < 10) newErrors.message = t('contact.errors.message', 'Wiadomość musi mieć co najmniej 10 znaków');
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');

    try {
      // TU WYSYŁAMY DO FIREBASE
      /* await addDoc(collection(db, "messages"), {
        ...formData,
        createdAt: new Date(),
        status: 'new'
      });
      */
      
      // Symulacja wysyłania (usuń to, jak podepniesz bazę)
      await new Promise(resolve => setTimeout(resolve, 1500)); 

      setStatus('success');
      setFormData({ name: '', email: '', topic: 'general', message: '' }); // Reset
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 my-8">
      
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">
          {t('contact.title', 'Skontaktuj się z nami')}
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400">
          {t('contact.subtitle', 'Masz pytania lub sugestie? Napisz do nas!')}
        </p>
      </div>

      {status === 'success' ? (
        <div className="flex flex-col items-center justify-center p-8 bg-green-50 dark:bg-green-900/20 rounded-xl text-center animate-in fade-in zoom-in duration-300">
          <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
          <h3 className="text-xl font-bold text-green-700 dark:text-green-400">{t('contact.success.title', 'Wiadomość wysłana!')}</h3>
          <p className="text-green-600 dark:text-green-500 mt-2">{t('contact.success.desc', 'Odezwiemy się najszybciej jak to możliwe.')}</p>
          <button 
            onClick={() => setStatus('idle')}
            className="mt-6 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            {t('contact.sendAnother', 'Wyślij kolejną')}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                <User size={16} /> {t('contact.name', 'Twoje Imię')}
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
                <Mail size={16} /> {t('contact.email', 'Email')}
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

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {t('contact.topic', 'Temat wiadomości')}
            </label>
            <select
              value={formData.topic}
              onChange={(e) => setFormData({...formData, topic: e.target.value})}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="general">{t('contact.topics.general', 'Pytanie ogólne')}</option>
              <option value="bug">{t('contact.topics.bug', 'Zgłoszenie błędu')}</option>
              <option value="collab">{t('contact.topics.collab', 'Współpraca')}</option>
              <option value="other">{t('contact.topics.other', 'Inne')}</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
              <MessageSquare size={16} /> {t('contact.message', 'Wiadomość')}
            </label>
            <textarea
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className={`w-full p-3 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 outline-none resize-none transition-all ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200 dark:border-zinc-700 focus:ring-blue-500'}`}
              placeholder={t('contact.placeholder', 'Opisz nam swoją sprawę...')}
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
                {t('contact.send', 'Wyślij wiadomość')} <Send size={18} />
              </>
            )}
          </button>
          
          {status === 'error' && (
            <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
              <AlertCircle size={16} />
              {t('contact.error', 'Wystąpił błąd. Spróbuj ponownie później.')}
            </div>
          )}
        </form>
      )}
    </div>
  );
}
