import React from 'react';
import { Star, MapPin, Award, CheckCircle2 } from 'lucide-react';
import { FreelancerProfile } from '../../server';

interface FreelancerCardProps {
  freelancer: FreelancerProfile;
  onSelect: (freelancer: FreelancerProfile) => void;
}

export const FreelancerCard: React.FC<FreelancerCardProps> = ({ freelancer, onSelect }) => {
  return (
    <article
      onClick={() => onSelect(freelancer)}
      className="bg-white rounded-2xl border border-[#D5E0D5] hover:border-[#001E00] hover:shadow-[0_8px_24px_rgba(0,30,0,0.06)] hover:-translate-y-0.5 p-6 flex flex-col justify-between transition-all duration-150 cursor-pointer"
    >
      <div>
        {/* Header: Avatar, Name, Location, Rate */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative shrink-0">
              <img
                src={freelancer.avatar}
                alt={freelancer.name}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-full object-cover border border-[#D5E0D5]"
              />
              <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-[#14A800] border-2 border-white rounded-full" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-bold text-[#001E00] truncate">
                {freelancer.name}
              </h3>
              <p className="text-xs text-[#5E6D55] flex items-center gap-1 mt-0.5 truncate">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{freelancer.location}</span>
              </p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="text-base font-bold text-[#001E00]">${freelancer.hourlyRate}</span>
            <span className="text-xs text-[#5E6D55]">/hr</span>
          </div>
        </div>

        {/* Title */}
        <div className="text-sm font-semibold text-[#001E00] mb-2.5 line-clamp-1">
          {freelancer.title}
        </div>

        {/* Trust Row */}
        <div className="flex flex-wrap items-center gap-2 text-xs pb-3 mb-3 border-b border-[#E4EBE4]">
          <span className="inline-flex items-center gap-1 font-bold text-[#001E00]">
            <Star className="w-3.5 h-3.5 fill-[#DF7606] text-[#DF7606]" />
            <span>{freelancer.rating.toFixed(1)}</span>
          </span>
          <span className="text-[#5E6D55]">({freelancer.totalJobs} jobs)</span>
          {freelancer.badge === 'Top Rated Plus' ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#F2F7F2] text-[#13544E] border border-[#D5E0D5]">
              <Award className="w-3 h-3 text-[#DF7606]" />
              <span>{freelancer.badge}</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#1F57C3]/10 text-[#1F57C3]">
              <CheckCircle2 className="w-3 h-3" />
              <span>{freelancer.badge}</span>
            </span>
          )}
        </div>

        {/* Bio Snippet */}
        <p className="text-xs sm:text-sm text-[#5E6D55] leading-relaxed line-clamp-3 mb-4">
          {freelancer.bio}
        </p>

        {/* Skill Pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {freelancer.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 text-xs font-medium bg-[#F2F7F2] text-[#001E00] rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <button
        type="button"
        className="w-full py-2.5 text-xs sm:text-sm font-semibold text-[#14A800] bg-white border border-[#14A800] hover:bg-[#14A800] hover:text-white rounded-full transition-colors cursor-pointer text-center"
      >
        See profile
      </button>
    </article>
  );
};
