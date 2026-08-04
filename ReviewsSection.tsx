import React, { useState } from 'react';
import { Star, ThumbsUp, MessageSquare, Plus, Check, Filter, UserCheck, ShieldCheck } from 'lucide-react';
import { RESTAURANT_INFO, REVIEWS_LIST, REVIEW_TAGS } from '../data/restaurantInfo';
import { Review } from '../types';

export const ReviewsSection: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [reviews, setReviews] = useState<Review[]>(REVIEWS_LIST);
  const [showReviewModal, setShowReviewModal] = useState(false);

  // New review form
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newContent, setNewContent] = useState('');

  const filteredReviews = reviews.filter((r) => {
    if (selectedTag === 'all') return true;
    return r.tags && r.tags.includes(selectedTag);
  });

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newContent) return;

    const newRev: Review = {
      id: 'rev-user-' + Date.now(),
      authorName: newAuthor,
      authorSubtitle: 'Verified Guest · Just now',
      rating: newRating,
      timeAgo: 'Just now',
      content: newContent,
      likesCount: 1,
      tags: ['portions', 'family friendly'],
      ownerResponse: {
        timeAgo: 'Just now',
        content: `Dear ${newAuthor}, thank you so much for taking the time to share your feedback with us! We appreciate your support for Mister Wok Parklands.`
      }
    };

    setReviews([newRev, ...reviews]);
    setNewAuthor('');
    setNewContent('');
    setShowReviewModal(false);
  };

  return (
    <section id="reviews" className="py-16 bg-[#050505] text-[#F5F5F5] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-1.5 bg-[#F27D26]/10 text-[#F27D26] border border-[#F27D26]/30 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest">
            <Star className="w-3.5 h-3.5 fill-[#F27D26] text-[#F27D26]" />
            <span>Google Reviews & Community Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tighter uppercase">
            LOVED BY 1,200+ <span className="text-[#F27D26]">DINERS IN NAIROBI</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base">
            See what our guests say about our big family portions, fast wok service, outdoor garden atmosphere, and kids bouncing castle.
          </p>
        </div>

        {/* Rating Breakdown & Stats Box */}
        <div className="bg-[#111111] rounded-3xl p-6 sm:p-8 border border-white/5 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Big Score Block */}
          <div className="lg:col-span-4 text-center lg:border-r border-white/10 lg:pr-8 space-y-2">
            <div className="text-6xl font-light text-[#F27D26] font-mono">4.3</div>
            <div className="flex justify-center items-center space-x-1 text-[#F27D26]">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-6 h-6 ${
                    star <= 4 ? 'fill-[#F27D26] text-[#F27D26]' : 'fill-[#F27D26]/30 text-[#F27D26]/30'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-white/60 font-medium">
              Based on <strong className="text-white font-bold">{RESTAURANT_INFO.reviewCount.toLocaleString()}</strong> verified Google reviews
            </p>
            <button
              onClick={() => setShowReviewModal(true)}
              className="mt-3 inline-flex items-center space-x-2 px-5 py-2.5 bg-[#F27D26] hover:bg-[#e06c19] text-black rounded-full text-xs font-bold uppercase tracking-wider shadow transition-all active:scale-95"
            >
              <Plus className="w-4 h-4 text-black" />
              <span>Write a Review</span>
            </button>
          </div>

          {/* Star Distribution Bars */}
          <div className="lg:col-span-8 space-y-2">
            {[
              { star: 5, pct: 72 },
              { star: 4, pct: 18 },
              { star: 3, pct: 6 },
              { star: 2, pct: 2 },
              { star: 1, pct: 2 },
            ].map((bar) => (
              <div key={bar.star} className="flex items-center space-x-3 text-xs">
                <span className="w-8 font-bold text-white/70 text-right">{bar.star} ★</span>
                <div className="flex-1 bg-[#050505] h-3 rounded-full overflow-hidden border border-white/5">
                  <div
                    className="bg-[#F27D26] h-full rounded-full transition-all duration-500"
                    style={{ width: `${bar.pct}%` }}
                  />
                </div>
                <span className="w-10 text-white/40 text-left font-mono">{bar.pct}%</span>
              </div>
            ))}
          </div>

        </div>

        {/* Filter Tags Bar */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-xs font-bold text-[#F27D26] uppercase tracking-widest">
            <Filter className="w-3.5 h-3.5" />
            <span>Popular Mention Tags:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                selectedTag === 'all'
                  ? 'bg-[#F27D26] text-black'
                  : 'bg-[#111111] text-white/70 hover:bg-white/10 border border-white/5'
              }`}
            >
              All Reviews
            </button>

            {REVIEW_TAGS.map((tag) => (
              <button
                key={tag.name}
                onClick={() => setSelectedTag(tag.name)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  selectedTag === tag.name
                    ? 'bg-[#F27D26] text-black'
                    : 'bg-[#111111] text-white/70 hover:bg-white/10 border border-white/5'
                }`}
              >
                + {tag.name} <span className="text-[#F27D26] font-mono">({tag.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#111111] rounded-3xl p-6 border border-white/5 hover:border-[#F27D26]/30 transition-all shadow-lg flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Author Bar */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white text-base flex items-center space-x-1.5">
                      <span>{rev.authorName}</span>
                    </h3>
                    <p className="text-[11px] text-white/40 uppercase tracking-wider">{rev.authorSubtitle}</p>
                  </div>
                  <span className="text-xs text-white/40 font-mono">{rev.timeAgo}</span>
                </div>

                {/* Rating Stars */}
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        s <= rev.rating ? 'fill-[#F27D26] text-[#F27D26]' : 'text-white/20'
                      }`}
                    />
                  ))}
                </div>

                {/* Review Body */}
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed italic">
                  "{rev.content}"
                </p>

                {/* Review Photos if any */}
                {rev.photos && rev.photos.length > 0 && (
                  <div className="flex space-x-2 pt-1">
                    {rev.photos.map((photo, pIdx) => (
                      <img
                        key={pIdx}
                        src={photo}
                        alt="Review photo"
                        className="w-16 h-16 rounded-2xl object-cover border border-white/10"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Owner Response Box */}
              {rev.ownerResponse && (
                <div className="bg-[#1A1A1A] p-4 rounded-2xl border border-white/5 text-xs space-y-1 mt-2">
                  <div className="flex items-center justify-between text-[#F27D26] font-bold uppercase tracking-wider text-[10px]">
                    <span className="flex items-center space-x-1">
                      <UserCheck className="w-3.5 h-3.5 mr-1" />
                      Response from Mister Wok Owner
                    </span>
                    <span className="text-white/40 font-mono">{rev.ownerResponse.timeAgo}</span>
                  </div>
                  <p className="text-white/60 leading-relaxed font-light text-xs">
                    {rev.ownerResponse.content}
                  </p>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>

      {/* Write Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#050505] border border-white/10 rounded-3xl max-w-md w-full p-6 text-white space-y-4 relative shadow-2xl">
            <h3 className="text-xl font-extrabold text-white uppercase tracking-tighter">Write a Review</h3>

            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="e.g. Samuel Omondi"
                  className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1">Star Rating</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewRating(star)}
                      className="p-1 text-[#F27D26]"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= newRating ? 'fill-[#F27D26] text-[#F27D26]' : 'text-white/20'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1">Your Feedback</label>
                <textarea
                  rows={3}
                  required
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Tell others about the food, portions, service, or garden atmosphere..."
                  className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                />
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="flex-1 py-3 bg-[#111111] text-white/70 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[#F27D26] hover:bg-[#e06c19] text-black font-extrabold text-xs uppercase tracking-tighter rounded-full shadow"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
