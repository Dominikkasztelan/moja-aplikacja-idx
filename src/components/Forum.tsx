import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { useTranslation } from 'react-i18next';

interface Comment {
  id: number;
  username: string; 
  date: string;
  content: string;
  rating?: number;
}

const SPAM_COOLDOWN_SECONDS = 5;

const Forum: React.FC = () => {
  const { t } = useTranslation();
  const [newCommentText, setNewCommentText] = useState("");
  const [lastCommentTimestamp, setLastCommentTimestamp] = useState(0);
  const [spamError, setSpamError] = useState<string | null>(null);

  const [comments, setComments] = useState<Comment[]>(() => {
    try {
      const savedComments = localStorage.getItem('forumComments');
      if (savedComments) {
        return JSON.parse(savedComments);
      }
    } catch (error) {
      console.error("Failed to parse comments from localStorage", error);
    }
    return [
      { id: 1, username: 'joannadlug', date: '09 Nov 2025', content: t('forum.comments.comment1') },
      { id: 2, username: 'lena_zielona', date: '02 Oct 2025', content: t('forum.comments.comment2') },
    ];
  });

  useEffect(() => {
    localStorage.setItem('forumComments', JSON.stringify(comments));
  }, [comments]);

  const handleAddComment = () => {
    if (!newCommentText.trim()) return;

    const now = Date.now();
    const secondsSinceLastComment = (now - lastCommentTimestamp) / 1000;

    if (secondsSinceLastComment < SPAM_COOLDOWN_SECONDS) {
      const secondsRemaining = Math.ceil(SPAM_COOLDOWN_SECONDS - secondsSinceLastComment);
      const errorMessage = t('forum.spamError', { count: secondsRemaining });
      setSpamError(errorMessage);
      setTimeout(() => setSpamError(null), 3000); // Clear error after 3 seconds
      return;
    }

    setSpamError(null); // Clear any existing error

    const newComment: Comment = {
      id: now,
      username: t('forum.guestUsername'),
      date: new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }),
      content: newCommentText,
      rating: 0,
    };

    setComments([newComment, ...comments]);
    setNewCommentText("");
    setLastCommentTimestamp(now);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddComment();
    }
  };

  return (
    <div className="mt-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">{t('forum.title')}</h3>

      <div className="mb-8 bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
        <h4 className="font-bold mb-2 text-gray-900 dark:text-white">{t('forum.addOpinion')}</h4>
        
        <textarea
          className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          rows={3}
          placeholder={t('forum.placeholder')}
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        
        <div className="mt-2 flex justify-end items-center space-x-4">
          {spamError && <p className="text-sm text-red-500 dark:text-red-400">{spamError}</p>}
          <Button 
            onClick={handleAddComment}
            variant="ghost"
            className="dark:text-white"
          >
            {t('forum.addComment')}
          </Button>
        </div>
      </div>

      <div>
        <h4 className="font-bold mb-4 text-gray-900 dark:text-white">
            {t('forum.commentsTitle')} ({comments.length})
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
