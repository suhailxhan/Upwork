import React, { useState, useEffect } from 'react';
import { X, Star, Shield, Award, CheckCircle2, MapPin, Briefcase, Clock, DollarSign, MessageSquare, Send } from 'lucide-react';
import { api } from '../services/api';
import { FreelancerProfile, Review, User } from '../../server';

interface FreelancerProfileModalProps {
  freelancer: FreelancerProfile | null;
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  onPostJobForFreelancer: (freelancer: FreelancerProfile) => void;
}

export const FreelancerProfileModal: React.FC<FreelancerProfileModalProps> = ({
  freelancer,
  isOpen,
  onClose,
  currentUser,
  onPostJobForFreelancer
}) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (freelancer && isOpen) {
      setLoading(true);
      api
        .getFreelancerById(freelancer.id)
        .then((res) => {
          setReviews(res.reviews);
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [freelancer, isOpen]);

  if (!isOpen || !freelancer) return null;

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmittingReview(true);
    try {
      const res = await api.submitReview(freelancer.id, {
        clientName: currentUser?.name || 'Verified Enterprise Client',
        clientCompany: currentUser?.company || 'FinScale Tech',
        rating: newRating,
        comment: newComment.trim(),
        projectTitle: newProjectTitle.trim() || 'Enterprise Full Stack Project'
      });

      setReviews([res.review, ...reviews]);
      setShowReviewForm(false);
      setNewComment('');
      setNewProjectTitle('');
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl border border-[#D5E0D5] max-w-3xl w-full p-6 sm:p-8 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
        {/* Top Close Bar */}
        <div className="flex items-start justify-between pb-4 border-b border-[#D5E0D5]">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={freelancer.avatar}
                alt={freelancer.name}
                referrerPolicy="no-referrer"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border border-[#D5E0D5]"
              />
              <span className="absolute bottom-1 right-1 w-4 h-4 bg-[#14A800] border-2 border-white rounded-full" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-[#001E00]">{freelancer.name}</h2>
                {freelancer.badge === 'Top Rated Plus' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                    <Award className="w-3.5 h-3.5 text-amber-600" />
                    <span>Top Rated Plus</span>
                  </span>
                )}
                {freelancer.badge === 'Expert-Vetted' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Expert-Vetted</span>
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-[#5E6D55] mt-0.5">{freelancer.title}</p>
              <p className="text-xs text-[#5E6D55] flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#5E6D55]" />
                <span>{freelancer.location}</span>
                <span className="mx-1">·</span>
                <span>{freelancer.availability}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#5E6D55] hover:text-[#001E00] rounded-full hover:bg-[#F2F7F2] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-6 border-b border-[#D5E0D5]">
          <div className="bg-[#F2F7F2] p-3.5 rounded-2xl">
            <div className="text-[11px] font-semibold text-[#5E6D55] uppercase">Hourly Rate</div>
            <div className="text-xl font-bold text-[#001E00]">${freelancer.hourlyRate}/hr</div>
          </div>
          <div className="bg-[#F2F7F2] p-3.5 rounded-2xl">
            <div className="text-[11px] font-semibold text-[#5E6D55] uppercase">Job Success</div>
            <div className="text-xl font-bold text-[#14A800]">{freelancer.jobSuccessScore}%</div>
          </div>
          <div className="bg-[#F2F7F2] p-3.5 rounded-2xl">
            <div className="text-[11px] font-semibold text-[#5E6D55] uppercase">Jobs Completed</div>
            <div className="text-xl font-bold text-[#001E00]">{freelancer.totalJobs}</div>
          </div>
          <div className="bg-[#F2F7F2] p-3.5 rounded-2xl">
            <div className="text-[11px] font-semibold text-[#5E6D55] uppercase">Total Hours</div>
            <div className="text-xl font-bold text-[#001E00]">{freelancer.totalHours} hrs</div>
          </div>
        </div>

        {/* Bio */}
        <div className="py-6 border-b border-[#D5E0D5]">
          <h3 className="text-sm font-bold text-[#001E00] mb-2 uppercase tracking-wider">
            About Me
          </h3>
          <p className="text-xs sm:text-sm text-[#001E00] leading-relaxed whitespace-pre-line">
            {freelancer.bio}
          </p>
        </div>

        {/* Skills */}
        <div className="py-6 border-b border-[#D5E0D5]">
          <h3 className="text-sm font-bold text-[#001E00] mb-3 uppercase tracking-wider">
            Verified Skills & Technologies
          </h3>
          <div className="flex flex-wrap gap-2">
            {freelancer.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 text-xs font-semibold bg-[#F2F7F2] text-[#001E00] rounded-full border border-[#D5E0D5]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Featured Work */}
        {freelancer.featuredWork && freelancer.featuredWork.length > 0 && (
          <div className="py-6 border-b border-[#D5E0D5]">
            <h3 className="text-sm font-bold text-[#001E00] mb-3 uppercase tracking-wider">
              Featured Case Studies & Outcomes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {freelancer.featuredWork.map((fw, idx) => (
                <div key={idx} className="p-4 bg-[#F9F9F9] rounded-2xl border border-[#D5E0D5]">
                  <div className="text-xs font-bold text-[#001E00] mb-1">{fw.title}</div>
                  <div className="text-[11px] text-[#5E6D55] mb-2">
                    Client: {fw.client} · {fw.year}
                  </div>
                  <div className="text-xs font-medium text-[#14A800] bg-emerald-50 p-2 rounded-lg">
                    {fw.outcome}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Client Reviews Section */}
        <div className="py-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-[#001E00] uppercase tracking-wider">
              Client Feedback & Reviews ({reviews.length})
            </h3>
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="text-xs font-bold text-[#14A800] hover:underline cursor-pointer"
            >
              {showReviewForm ? 'Cancel' : '+ Leave a Review'}
            </button>
          </div>

          {/* Add Review Form */}
          {showReviewForm && (
            <form onSubmit={handleReviewSubmit} className="mb-6 p-4 bg-[#F2F7F2] rounded-2xl border border-[#D5E0D5]">
              <div className="text-xs font-bold text-[#001E00] mb-3">Rate {freelancer.name}'s Work</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#5E6D55] mb-1">Rating</label>
                  <select
                    value={newRating}
                    onChange={(e) => setNewRating(Number(e.target.value))}
                    className="w-full text-xs px-3 py-2 bg-white border border-[#D5E0D5] rounded-lg"
                  >
                    <option value={5}>★★★★★ 5.0 - Exceptional</option>
                    <option value={4}>★★★★☆ 4.0 - Very Good</option>
                    <option value={3}>★★★☆☆ 3.0 - Satisfactory</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#5E6D55] mb-1">Project Title</label>
                  <input
                    type="text"
                    value={newProjectTitle}
                    onChange={(e) => setNewProjectTitle(e.target.value)}
                    placeholder="e.g. Java Microservices Architecture"
                    className="w-full text-xs px-3 py-2 bg-white border border-[#D5E0D5] rounded-lg"
                  />
                </div>
              </div>
              <div className="mb-3">
                <label className="block text-[11px] font-semibold text-[#5E6D55] mb-1">Feedback Comment</label>
                <textarea
                  rows={3}
                  required
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share details on engineering quality, communication, and speed..."
                  className="w-full text-xs px-3 py-2 bg-white border border-[#D5E0D5] rounded-lg"
                />
              </div>
              <button
                type="submit"
                disabled={submittingReview}
                className="px-4 py-2 bg-[#14A800] hover:bg-[#108A00] text-white text-xs font-bold rounded-full transition-colors cursor-pointer"
              >
                {submittingReview ? 'Submitting...' : 'Post Review'}
              </button>
            </form>
          )}

          {/* Reviews List */}
          <div className="space-y-4">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-4 bg-[#F9F9F9] rounded-2xl border border-[#D5E0D5]">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-[#DF7606]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#DF7606]" />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-[#001E00]">{rev.projectTitle}</span>
                  </div>
                  <span className="text-[11px] text-[#5E6D55]">{rev.date}</span>
                </div>
                <p className="text-xs text-[#001E00] leading-relaxed mb-2 italic">
                  "{rev.comment}"
                </p>
                <div className="text-[11px] font-semibold text-[#5E6D55]">
                  {rev.clientName} · {rev.clientCompany}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="pt-6 border-t border-[#D5E0D5] flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-semibold text-[#5E6D55] hover:text-[#001E00] cursor-pointer"
          >
            Close
          </button>

          <button
            onClick={() => {
              onClose();
              onPostJobForFreelancer(freelancer);
            }}
            className="flex items-center gap-2 px-6 py-2.5 bg-[#14A800] hover:bg-[#108A00] text-white text-xs font-bold rounded-full transition-colors cursor-pointer shadow-sm"
          >
            <Briefcase className="w-4 h-4" />
            <span>Invite to Job / Hire</span>
          </button>
        </div>
      </div>
    </div>
  );
};
