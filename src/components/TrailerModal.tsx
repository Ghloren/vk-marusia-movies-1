import React, { useState, useRef } from "react";
import styles from "../styles/TrailerModal.module.scss";
import close_svg from "../assets/svg/close_svg.svg";

interface TrailerModalProps {
  trailerUrl: string;
  movieTitle: string;
  onClose: () => void;
}

const TrailerModal: React.FC<TrailerModalProps> = ({
  trailerUrl,
  movieTitle,
  onClose
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    onClose();
  };

  return (
    <div className={styles.modalOverlay} onClick={handleClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={handleClose}>
          <img src={close_svg} alt="Закрыть" className={styles.closeIcon} />
        </button>
        
        <div className={styles.videoContainer}>
          <video
            ref={videoRef}
            src={trailerUrl}
            autoPlay
            controls={false}
            onClick={handleVideoClick}
            className={styles.video}
          />
          
          {!isPlaying && (
            <div className={styles.playOverlay} onClick={handleVideoClick}>
              <div className={styles.playButton}>
                <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                  <path d="M25 20L40 30L25 40V20Z" fill="white"/>
                </svg>
              </div>
            </div>
          )}
          
          <div className={styles.titleOverlay}>
            <h3 className={styles.movieTitle}>{movieTitle}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrailerModal;