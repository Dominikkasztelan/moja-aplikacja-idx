import React, { useState } from 'react';

interface Comment {
  id: number;
  username: string; // W prawdziwej apce to przyjdzie z logowania
  date: string;
  content: string;
  rating?: number;
}

const Forum: React.FC = () => {
  // 1. STAN: Tutaj przechowujemy treść, którą wpisuje użytkownik
  const [newCommentText, setNewCommentText] = useState("");

  // 2. STAN: Tutaj jest nasza lista komentarzy (zaczynamy od kilku przykładowych)
  const [comments, setComments] = useState<Comment[]>([
    { id: 1, username: 'joannadlug', date: '09 lis 2025', content: 'jak mozna zmienic stopien zaawansowania?' },
    { id: 2, username: 'lena_zielona', date: '02 paź 2025', content: 'extra lepszej nauki angielskiego nie widziałam polecam' },
  ]);

  // 3. FUNKCJA: Co się dzieje po kliknięciu "Dodaj komentarz"
  const handleAddComment = () => {
    if (!newCommentText.trim()) return; // Nie dodawaj pustych

    // Tworzymy nowy obiekt komentarza
    const newComment: Comment = {
      id: Date.now(), // Unikalne ID
      username: "Ty (Gość)", // Tutaj normalnie byłby login zalogowanego użytkownika
      date: new Date().toLocaleDateString('pl-PL', { day: '2-digit', month: 'short', year: 'numeric' }),
      content: newCommentText,
      rating: 0, // Domyślnie bez oceny
    };

    // Aktualizujemy listę: Nowy komentarz + Stare komentarze
    setComments([newComment, ...comments]);
    
    // Czyścimy pole tekstowe
    setNewCommentText("");
  };

  return (
    <div className="mt-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Forum dyskusyjne</h3>

      {/* --- FORMULARZ DODAWANIA KOMENTARZA --- */}
      <div className="mb-8 bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
        <h4 className="font-bold mb-2 text-gray-900 dark:text-white">Dodaj swoją opinię:</h4>
        
        <textarea
          className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          rows={3}
          placeholder="Napisz coś..."
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)} // Aktualizuje stan podczas pisania
        />
        
        <div className="mt-2 flex justify-end">
          <button 
            onClick={handleAddComment}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors"
          >
            Dodaj komentarz
          </button>
        </div>
      </div>

      {/* --- LISTA KOMENTARZY --- */}
      <div>
        <h4 className="font-bold mb-4 text-gray-900 dark:text-white">
            Komentarze ({comments.length})
        </h4>
        
        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="flex items-start space-x-4 border-b dark:border-gray-700 pb-4 last:border-0 animate-in fade-in slide-in-from-top-2 duration-300">
               {/* Avatar / Nick */}
              <div className="w-32 flex-shrink-0">
                <div className="flex flex-col">
                  <p className="font-bold text-gray-900 dark:text-white text-sm truncate">{comment.username}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{comment.date}</p>
                </div>
              </div>
              
              {/* Treść */}
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                {comment.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Forum;