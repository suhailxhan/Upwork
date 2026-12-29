import React from 'react';
import { Star, Shield, Award, CheckCircle2, MapPin } from 'lucide-react';
import { FreelancerProfile } from '../../server';

interface FreelancerCardProps {
  freelancer: FreelancerProfile;
  onSelect: (freelancer: FreelancerProfile) => void;
}

export const FreelancerCard: React.FC<FreelancerCardProps> = ({ freelancer, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(freelancer)}
      className="group bg-white rounded-2xl border border-[#D5E0D5] hover:border-[#001E00] hover:shadow-lg transition-all duration-200 p-6 flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Card Header: Avatar, Online Dot, Name, Rate */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <img
                src={freelancer.avatar}
                alt={freelancer.name}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-full object-cover border border-[#D5E0D5] group-hover:scale-105 transition-transform"
              />
              <span
                className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#14A800] border-2 border-white rounded-full"
                title="Available now"
              />
            </div>

            <div>
              <h3 className="text-base font-bold text-[#001E00] group-hover:text-[#14A800] transition-colors leading-tight">
                {freelancer.name}
              </h3>
              <p className="text-xs text-[#5E6D55] flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-[#5E6D55]" />
                <span>{freelancer.location}</span>
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-lg font-bold text-[#001E00]">${freelancer.hourlyRate}</span>
            <span className="text-xs text-[#5E6D55]">/hr</span>
          </div>
        </div>

        {/* Professional Title */}
        <div className="text-sm font-semibold text-[#001E00] mb-3 line-clamp-1">
          {freelancer.title}
        </div>

        {/* Trust Signals Row */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5E6D55] mb-4 pb-3 border-b border-[#D5E0D5]/60">
          {/* Star Rating */}
          <div className="flex items-center gap-1 font-semibold text-[#001E00]">
            <Star className="w-3.5 h-3.5 fill-[#DF7606] text-[#DF7606]" />
            <span>{freelancer.rating.toFixed(1)}</span>
          </div>
          <span>·</span>
          <span>{freelancer.totalJobs} jobs completed</span>
          <span>·</span>
          <span>{freelancer.totalEarnings} earned</span>

          {/* DevPort Badge */}
          {freelancer.badge === 'Top Rated Plus' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
              <Award className="w-3 h-3 text-amber-600" />
              <span>Top Rated Plus</span>
            </span>
          )}
          {freelancer.badge === 'Top Rated' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-[#1F57C3] border border-blue-200">
              <Shield className="w-3 h-3 text-[#1F57C3]" />
              <span>Top Rated</span>
            </span>
          )}
          {freelancer.badge === 'Expert-Vetted' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>Expert-Vetted</span>
            </span>
          )}
        </div>

        {/* Bio Snippet */}
        <p className="text-xs text-[#5E6D55] leading-relaxed line-clamp-3 mb-5">
          {freelancer.bio}
        </p>

        {/* Skill Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {freelancer.skills.slice(0, 5).map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 text-xs font-medium bg-[#F2F7F2] text-[#001E00] rounded-full border border-[#D5E0D5]"
            >
              {skill}
            </span>
          ))}
          {freelancer.skills.length > 5 && (
            <span className="px-2 py-1 text-xs font-medium text-[#5E6D55]">
              +{freelancer.skills.length - 5} more
            </span>
          )}
        </div>
      </div>

      {/* Card Footer: See profile Button */}
      <button
        type="button"
        className="w-full py-2.5 text-xs font-bold text-[#14A800] group-hover:text-white bg-transparent group-hover:bg-[#14A800] border border-[#14A800] rounded-full transition-colors cursor-pointer text-center"
      >
        See profile
      </button>
    </div>
  );
};
