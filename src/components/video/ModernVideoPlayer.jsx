import React, { useState, useRef, useEffect } from 'react';
import {
  MdPlayArrow,
  MdPause,
  MdVolumeUp,
  MdVolumeOff,
  MdFullscreen,
  MdReplay,
} from 'react-icons/md';

const ModernVideoPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const videoRef = useRef(null);
  const controlsTimeoutRef = useRef(null);

  const videoUrl = "https://www.aparat.com";
  const isEmbedUrl = videoUrl.includes('aparat.com/v/');

  const getEmbedUrl = (url) => {
    const videoId = url.split('/v/')[1];
    return `https://www.aparat.com/video/video/embed/videohash/${videoId}/vt/frame`;
  };

  const embedUrl = getEmbedUrl(videoUrl);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const updateDuration = () => setDuration(video.duration);

    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('loadedmetadata', updateDuration);
    video.addEventListener('ended', () => setIsPlaying(false));

    return () => {
      video.removeEventListener('timeupdate', updateTime);
      video.removeEventListener('loadedmetadata', updateDuration);
      video.removeEventListener('ended', () => setIsPlaying(false));
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      isPlaying ? videoRef.current.pause() : videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const newTime = pos * duration;
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    videoRef.current.volume = newVolume;
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (isMuted) {
      videoRef.current.volume = volume;
      setIsMuted(false);
    } else {
      videoRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const hideControlsWithDelay = () => {
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  };

  const handleMouseMove = () => {
    setShowControls(true);
    hideControlsWithDelay();
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl p-1 shadow-2xl overflow-hidden">
      <div
        className="relative group bg-black rounded-t-2xl"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => isPlaying && setShowControls(false)}
      >
        {/* Embed Aparat */}
        {isEmbedUrl ? (
          <iframe
            className="w-full h-[225px] md:h-[315px] rounded-t-2xl"
            src={embedUrl}
            frameBorder="0"
            allowFullScreen
            allow="autoplay; encrypted-media"
            title="ویدیو آپارات"
          />
        ) : (
          <video
            ref={videoRef}
            className="w-full h-[225px] md:h-[315px] object-cover rounded-t-2xl"
            src={videoUrl}
            onClick={togglePlay}
          />
        )}

        {/* کنترل‌ها فقط برای فایل مستقیم */}
        {!isEmbedUrl && (
          <>
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <button
                  onClick={togglePlay}
                  className="bg-white text-blue-900 p-4 rounded-full shadow-xl hover:scale-110 transition-transform"
                >
                  <MdPlayArrow size={40} />
                </button>
              </div>
            )}

            <div className={`absolute bottom-0 left-0 right-0 p-4 bg-black/40 backdrop-blur-sm transition-opacity ${showControls ? 'opacity-100' : 'opacity-0'}`}>
              {/* Progress */}
              <div className="mb-3">
                <div
                  className="h-2 bg-white/30 rounded-full cursor-pointer"
                  onClick={handleSeek}
                >
                  <div
                    className="h-full bg-blue-900 rounded-full"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-white mt-1">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-blue-900">
                  <button onClick={togglePlay}>
                    {isPlaying ? <MdPause size={24} /> : <MdPlayArrow size={24} />}
                  </button>
                  <button onClick={() => {
                    videoRef.current.currentTime = 0;
                    setCurrentTime(0);
                  }}>
                    <MdReplay size={22} />
                  </button>
                  <button onClick={toggleMute}>
                    {isMuted ? <MdVolumeOff size={22} /> : <MdVolumeUp size={22} />}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-24 accent-blue-900"
                  />
                </div>
                <button
                  onClick={() => {
                    if (videoRef.current?.requestFullscreen) {
                      videoRef.current.requestFullscreen();
                    }
                  }}
                  className="text-blue-900"
                >
                  <MdFullscreen size={22} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="bg-blue-50 p-4 rounded-b-2xl text-blue-900 text-sm">
        {/* <h3 className="font-bold mb-1">ویدیوی آموزشی شما</h3>
        <div className="flex justify-between text-xs">
          <span>کیفیت HD • {isEmbedUrl ? "00:00" : formatTime(duration)}</span>
          <span>پخش خودکار • 1.2K بازدید</span>
        </div> */}
      </div>
    </div>
  );
};

export default ModernVideoPlayer;
