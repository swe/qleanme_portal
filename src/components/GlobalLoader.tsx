'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function GlobalLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Проверяем, была ли уже первая загрузка
    const hasLoadedBefore = sessionStorage.getItem('qleanme_has_loaded');
    
    if (hasLoadedBefore) {
      setIsLoading(false);
      return;
    }

    // Симулируем загрузку с прогрессом
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress = Math.min(currentProgress + Math.random() * 15, 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          sessionStorage.setItem('qleanme_has_loaded', 'true');
          setIsLoading(false);
        }, 300);
      }
    }, 100);

    // Минимальное время загрузки
    const minLoadTime = setTimeout(() => {
      if (currentProgress < 100) {
        setProgress(100);
        setTimeout(() => {
          sessionStorage.setItem('qleanme_has_loaded', 'true');
          setIsLoading(false);
        }, 300);
      }
    }, 1500);

    return () => {
      clearInterval(interval);
      clearTimeout(minLoadTime);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="mil-global-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Размытый фон с градиентом */}
          <motion.div
            className="mil-loader-backdrop"
            initial={{ backdropFilter: 'blur(0px)' }}
            animate={{ backdropFilter: 'blur(20px)' }}
            transition={{ duration: 0.5 }}
          />

          {/* Контент загрузчика */}
          <motion.div
            className="mil-loader-content"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Логотип */}
            <motion.div
              className="mil-loader-logo"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Image
                src="/img/QleanLogo.png"
                alt="QleanMe Logo"
                width={200}
                height={67}
                priority
              />
            </motion.div>

            {/* Прогресс бар с градиентом */}
            <motion.div
              className="mil-loader-progress-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="mil-loader-progress-track">
                <motion.div
                  className="mil-loader-progress-fill"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </div>
            </motion.div>

            {/* Процент загрузки */}
            <motion.div
              className="mil-loader-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <span className="mil-loader-label">Loading:</span>
              <span className="mil-loader-percent">
                {Math.round(progress)}%
              </span>
            </motion.div>

            {/* Анимированные частицы */}
            <div className="mil-loader-particles">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="mil-loader-particle"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    x: [
                      Math.random() * 200 - 100,
                      Math.random() * 200 - 100,
                    ],
                    y: [
                      Math.random() * 200 - 100,
                      Math.random() * 200 - 100,
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

