import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";

interface Comment {
  id: number;
  username: string; 
  date: string;
  content: string;
  rating?: number;
}

const Forum: React.FC = () => {
  const [newCommentText, setNewCommentText] = useState("");

  // 1. ZMIANA: Inicjalizacja stanu z localStorage
  // Używamy funkcji w useState, aby odczyt z localStorage wykonał się tylko raz, przy pierwszym renderowaniu.
  const [comments, setComments] = useState<Comment[]>(() => {
    try {
      const savedComments = localStorage.getItem('forumComments');
      if (savedComments) {
        return JSON.parse(savedComments); // Jeśli są zapisane komentarze, wczytaj je
      }
    } catch (error) {
      console.error("Failed to parse comments from localStorage", error);
    }
    // Jeśli nic nie ma w localStorage, użyj domyślnej listy
    return [
      { id: 1, username: 'joannadlug', date: '09 lis 2025', content: 'jak mozna zmienic stopien zaawansowania?' },
      { id: 2, username: 'lena_zielona', date: '02 paź 2025', content: 'extra lepszej nauki angielskiego nie widziałam polecam' },
    ];
  });

  // 2. ZMIANA: Zapisywanie komentarzy do localStorage po każdej zmianie
  // Ten hook uruchomi się za każdym razem, gdy stan `comments` się zmieni.
  useEffect(() => {
    localStorage.setItem('forumComments', JSON.stringify(comments));
  }, [comments]); // Efekt jest zależny od stanu `comments`

  const handleAddComment = () => {
    if (!newCommentText.trim()) return;

    const newComment: Comment = {
      id: Date.now(),
      username: "Ty (Gość)",
      date: new Date().toLocaleDateString('pl-PL', { day: '2-digit', month: 'short', year: 'numeric' }),
      content: newCommentText,
      rating: 0,
    };

    // Ta linia nie zmienia się, ale teraz `useEffect` automatycznie zapisze nową listę
    setComments([newComment, ...comments]);
    
    setNewCommentText("");
  };

  return (
    <div className="mt-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Forum dyskusyjne</h3>

      <div className="mb-8 bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
        <h4 className="font-bold mb-2 text-gray-900 dark:text-white">Dodaj swoją opinię:</h4>
        
        <textarea
          className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          rows={3}
          placeholder="Napisz coś..."
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)}
        />
        
        <div className="mt-2 flex justify-end">
          <Button 
            onClick={handleAddComment}
            variant="ghost"
            className="dark:text-white"
          >
            Dodaj komentarz
          </Button>
        </div>
      </div>

      <div>
        <h4 className="font-bold mb-4 text-gray-900 dark:text-white">
            Komentarze ({comments.length})
        </h4>
        
        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="flex items-start space-x-4 border-b dark:border-gray-700 pb-4 last:border-0 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="w-32 flex-shrink-0">
                <div className="flex flex-col">
                  <p className="font-bold text-gray-900 dark:text-white text-sm truncate">{comment.username}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{comment.date}</p>
                </div>
              </div>
              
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
