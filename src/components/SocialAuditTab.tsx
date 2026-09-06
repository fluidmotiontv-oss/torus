import React, { useState } from 'react';
import { SocialMediaPost } from '../types';
import { Film, Plus, ExternalLink, Trash2, Globe, Sparkles, Youtube, Facebook, ShieldCheck } from 'lucide-react';

interface SocialAuditTabProps {
  socialPosts: SocialMediaPost[];
  onAddSocialPost: (post: SocialMediaPost) => void;
  onRemoveSocialPost: (id: string) => void;
}

export const SocialAuditTab: React.FC<SocialAuditTabProps> = ({
  socialPosts,
  onAddSocialPost,
  onRemoveSocialPost,
}) => {
  const [newUrl, setNewUrl] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newPlatform, setNewPlatform] = useState<'Facebook Reels' | 'YouTube'>('Facebook Reels');
  const [newPublishedDate, setNewPublishedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isParsing, setIsParsing] = useState(false);

  const handleParseAndAddUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl.trim()) return;

    setIsParsing(true);
    try {
      const res = await fetch('/api/social/parse-meta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: newUrl }),
      });

      if (res.ok) {
        const parsed = await res.json();
        onAddSocialPost({
          id: parsed.id,
          platform: parsed.platform || newPlatform,
          title: newTitle || parsed.title,
          caption: parsed.caption || 'Imported social post clip.',
          url: newUrl,
          publishedDate: newPublishedDate,
          durationSec: parsed.durationSec || 45,
          aspectRatio: parsed.aspectRatio || '9:16',
          isVerticalCropped: parsed.isVerticalCropped !== false,
          views: 15000,
          likes: 1200,
          tags: parsed.tags || ['reels', 'audit']
        });
        setNewUrl('');
        setNewTitle('');
      } else {
        // Fallback local construct
        onAddSocialPost({
          id: `social_${Date.now()}`,
          platform: newPlatform,
          title: newTitle || 'Facebook Reel Crop Clip',
          caption: 'Directly added to social audit.',
          url: newUrl,
          publishedDate: newPublishedDate,
          durationSec: 42,
          aspectRatio: '9:16',
          isVerticalCropped: true,
          views: 10000,
          likes: 800
        });
        setNewUrl('');
        setNewTitle('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsParsing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Add Social Reel Link Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center space-x-2 mb-4">
          <Film className="w-5 h-5 text-rose-400" />
          <h2 className="font-bold text-slate-100 text-sm">Add YouTube Shorts or Facebook Reel URL</h2>
        </div>

        <form onSubmit={handleParseAndAddUrl} className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
          <div className="md:col-span-5">
            <label className="text-slate-400 block mb-1">YouTube / Facebook Reel URL</label>
            <input
              type="url"
              required
              placeholder="https://www.facebook.com/reel/9823412341920 or https://youtube.com/shorts/..."
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-slate-100 placeholder-slate-500 font-mono"
            />
          </div>

          <div className="md:col-span-3">
            <label className="text-slate-400 block mb-1">Reel Title / Description</label>
            <input
              type="text"
              placeholder="e.g. Canyon Cliff Jump 4K Reel"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-slate-100 placeholder-slate-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-slate-400 block mb-1">Published Date</label>
            <input
              type="date"
              value={newPublishedDate}
              onChange={(e) => setNewPublishedDate(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-slate-100"
            />
          </div>

          <div className="md:col-span-2 flex items-end">
            <button
              type="submit"
              disabled={isParsing}
              className="w-full py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded transition text-xs flex items-center justify-center space-x-1"
            >
              {isParsing ? <span>Parsing...</span> : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Audit Link</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Social Posts List */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-5 py-3 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Globe className="w-4 h-4 text-rose-400" />
            <h3 className="font-bold text-slate-200 text-sm">Audited Social Media Clips ({socialPosts.length} posts)</h3>
          </div>
        </div>

        <div className="divide-y divide-slate-800/60">
          {socialPosts.map((post) => (
            <div key={post.id} className="p-4 flex items-center justify-between hover:bg-slate-800/40 transition text-xs">
              <div className="flex items-start space-x-3 overflow-hidden">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                  post.platform === 'Facebook Reels'
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}>
                  {post.platform === 'Facebook Reels' ? <Facebook className="w-4 h-4" /> : <Youtube className="w-4 h-4" />}
                </div>

                <div className="overflow-hidden">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-200 text-xs truncate">{post.title}</span>
                    <span className={`px-1.5 py-0.2 rounded font-bold text-[10px] ${
                      post.isVerticalCropped ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {post.aspectRatio} Vertical Crop
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">{post.caption}</p>
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] text-indigo-400 hover:underline flex items-center space-x-1 mt-1 font-mono"
                  >
                    <span>{post.url}</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-6 text-slate-400 text-right shrink-0 ml-4">
                <div className="hidden sm:block">
                  <p className="text-slate-200 font-medium">Published: {post.publishedDate}</p>
                  <p className="text-[10px] text-slate-500">{post.durationSec}s clip</p>
                </div>

                <button
                  onClick={() => onRemoveSocialPost(post.id)}
                  className="p-1.5 text-slate-500 hover:text-rose-400 transition"
                  title="Remove post"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
