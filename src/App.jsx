const BASE_URL = import.meta.env.BASE_URL;

import React, { useState, useEffect, createContext, useContext } from 'react';
import {
  Heart,
  MapPin,
  Calendar,
  Camera,
  Mail,
  Music,
  Volume2,
  VolumeX,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';

// =======================
// Контекст музыки
// =======================

const MusicContext = createContext({
  isPlaying: false,
  toggleMusic: () => {}
});

const MusicProvider = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio] = useState(
  () => new Audio(`${import.meta.env.BASE_URL}assets/love-theme.mp3`)
);


  useEffect(() => {
    audio.loop = true;
    return () => {
      audio.pause();
    };
  }, [audio]);

  const toggleMusic = () => {
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log('Audio play failed:', err));
    }
  };

  return (
    <MusicContext.Provider value={{ isPlaying, toggleMusic }}>
      {children}
    </MusicContext.Provider>
  );
};

// =======================
// Данные
// =======================

const NAV_ITEMS = [
  { name: 'Home', id: 'home' },
  { name: 'Story', id: 'timeline' },
  { name: 'Gallery', id: 'gallery' },
  { name: 'Map', id: 'map' },
  { name: 'Countdown', id: 'countdown' },
  { name: 'Letter', id: 'letter' }
];

const TIMELINE_EVENTS = [
  {
    date: '29.09.2025',
    title: 'Первая встреча',
    description: 'День, когда наши пути впервые пересеклись',
    icon: Heart
  },
  {
    date: '30.09.2025',
    title: 'Первое свидание',
    description: 'Романтический вечер в День Влюбленных',
    icon: Calendar
  },
  {
    date: '01.10.2025',
    title: 'Поездка в горы',
    description: 'Незабываемое путешествие на двоих',
    icon: MapPin
  },
  {
    date: '30.05.2026',
    title: 'Год вместе',
    description: 'Первая годовщина нашей любви',
    icon: Heart
  }
];

const GALLERY_PHOTOS = [
  {
    id: 1,
    src: `${BASE_URL}photos/first.jpg`,
    caption: 'Наша первая фотография вместе'
  },
  {
    id: 2,
    src: `${BASE_URL}photos/dinner.jpg`,
    caption: 'Романтический ужин'
  },
  {
    id: 3,
    src: `${BASE_URL}photos/childhood.jpg`,
    caption: 'Детская мечта'
  },
  {
    id: 4,
    src: `${BASE_URL}photos/mirror.jpg`,
    caption: 'Фото, которое хочется пересматривать'
  },
  {
    id: 5,
    src: `${BASE_URL}photos/mechet.jpg`,
    caption: 'Фотография в мечети'
  },
  {
    id: 6,
    src: `${BASE_URL}photos/quatro.jpg`,
    caption: 'Катание на квадроциклах'
  }
];


const MAP_PLACES = [
  {
    name: 'Место первой встречи',
    description: 'Кок-Тобе',
    lat: 43.234253506663414,
    lng: 76.97580004652558,
    icon: '❤️'
  },
  {
    name: 'Поездка в горы',
    description: 'Аюсай',
    lat: 43.10363196902514,
    lng: 76.93933353477748,
    icon: '⛰️'
  },
  {
    name: 'Место тёплых воспоминаний',
    description: 'Сайран',
    lat: 43.24357530532254,
    lng: 76.8649219962813,
    icon: '🌸'
  },
  {
    name: 'Знакомство с родителями',
    description: 'Shafran',
    lat: 43.27162821825735,
    lng: 76.95274494838456,
    icon: '🏠'
  }
];

const LETTER_TEXT = [
  'Моя дорогая Амина,',
  '',
  'Каждый день с тобой кажется прекрасным сном, из которого я не хочу просыпаться.',
  'Вот уже полгода, как ты рядом со мной, и всё это время пролетело как один светлый миг.',
  'Полгода — не просто дата, это полгода совместного дыхания, сотен мыслей, сказанных и несказанных слов.',
  'Ты — мое солнце в пасмурные дни, мой якорь в бурном море.',
  'Спасибо, что наполняешь мою жизнь любовью, смехом и бесконечным счастьем.',
  '',
  'С любовью,',
  'Даулет ❤️'
];

// =======================
// Preloader
// =======================

const Preloader = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-pink-100 via-rose-50 to-orange-50">
      <div className="text-center">
        <div className="animate-pulse mb-4">
          <Heart className="w-20 h-20 text-rose-400 mx-auto fill-current" />
        </div>
        <h2 className="text-3xl font-dancing text-rose-600">Loading Our Story...</h2>
      </div>
    </div>
  );
};

// =======================
// Navbar
// =======================

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = id => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
      setActiveSection(id);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Heart className="w-6 h-6 text-rose-400 fill-current" />
            <span className="font-dancing text-2xl text-rose-600">A & D</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`transition-all duration-300 ${
                  activeSection === item.id
                    ? 'text-rose-600 font-semibold'
                    : 'text-gray-600 hover:text-rose-400'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600"
            onClick={() => setIsOpen(prev => !prev)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left py-2 text-gray-600 hover:text-rose-400 transition-colors"
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

// =======================
// Home
// =======================

const Home = () => {
  const [timeElapsed, setTimeElapsed] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Amina & Daulet';

  useEffect(() => {
    const calculateTime = () => {
      const startDate = new Date('2025-05-30T00:00:00');
      const now = new Date();

      let years = now.getFullYear() - startDate.getFullYear();
      let months = now.getMonth() - startDate.getMonth();
      let days = now.getDate() - startDate.getDate();
      let hours = now.getHours() - startDate.getHours();
      let minutes = now.getMinutes() - startDate.getMinutes();
      let seconds = now.getSeconds() - startDate.getSeconds();

      if (seconds < 0) {
        seconds += 60;
        minutes--;
      }
      if (minutes < 0) {
        minutes += 60;
        hours--;
      }
      if (hours < 0) {
        hours += 24;
        days--;
      }
      if (days < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
      }
      if (months < 0) {
        months += 12;
        years--;
      }

      setTimeElapsed({ years, months, days, hours, minutes, seconds });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 150);
    return () => clearInterval(timer);
  }, [fullText]);

  const scrollToStory = () => {
    document
      .getElementById('timeline')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const timeUnits = [
    { value: timeElapsed.years, label: 'Years', color: 'from-rose-400 to-pink-500' },
    { value: timeElapsed.months, label: 'Months', color: 'from-pink-400 to-rose-400' },
    { value: timeElapsed.days, label: 'Days', color: 'from-rose-300 to-pink-400' },
    { value: timeElapsed.hours, label: 'Hours', color: 'from-pink-300 to-rose-300' },
    { value: timeElapsed.minutes, label: 'Minutes', color: 'from-rose-200 to-pink-300' },
    { value: timeElapsed.seconds, label: 'Seconds', color: 'from-pink-200 to-rose-200' }
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-rose-100 to-orange-100 animate-gradient"></div>

      <div className="relative z-10 text-center px-4 max-w-7xl mx-auto w-full">
        <h1 className="text-6xl md:text-8xl font-dancing text-rose-600 mb-4">
          {displayText}
          <span className="animate-pulse">|</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-700 mb-2">
          Начиная с 30 мая, 2025
        </p>

        <div className="mb-8">
          <Heart className="w-12 h-12 text-rose-400 mx-auto fill-current animate-pulse" />
        </div>

        <div className="mb-8">
          <p className="text-2xl md:text-3xl font-semibold text-rose-500 mb-6">
            Вместе уже
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {timeUnits.map((unit, index) => (
              <div
                key={index}
                className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-4 transform hover:scale-105 transition-all duration-300"
              >
                <div
                  className={`bg-gradient-to-br ${unit.color} text-white rounded-lg p-4 mb-2`}
                >
                  <div className="text-3xl md:text-4xl font-bold tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                </div>
                <div className="text-sm md:text-base font-semibold text-gray-600">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={scrollToStory}
          className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2 mx-auto"
        >
          Our Story
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
};

// =======================
// Timeline
// =======================

const Timeline = () => {
  return (
    <section id="timeline" className="py-20 bg-gradient-to-b from-white to-pink-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-5xl font-dancing text-center text-rose-600 mb-16">
          Our Journey Together
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TIMELINE_EVENTS.map((event, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg shadow-pink-100/50 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-start gap-4">
                <div className="bg-rose-100 rounded-full p-3">
                  <event.icon className="w-6 h-6 text-rose-500" />
                </div>
                <div className="flex-1">
                  <p className="text-rose-400 font-semibold mb-1">{event.date}</p>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-gray-600">{event.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// =======================
// Gallery
// =======================

const Gallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const openLightbox = index => {
    setSelectedPhoto(index);
    setIsLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    setSelectedPhoto(null);
    document.body.style.overflow = 'auto';
  };

  const goToPrevious = () => {
    setSelectedPhoto(prev =>
      prev === 0 ? GALLERY_PHOTOS.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setSelectedPhoto(prev =>
      prev === GALLERY_PHOTOS.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    const handleKeyDown = e => {
      if (!isLightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-5xl font-dancing text-center text-rose-600 mb-4">
          Our Memories
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Запечатлённые моменты нашей истории любви
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => openLightbox(index)}
              className="relative group overflow-hidden rounded-xl shadow-lg cursor-pointer transform transition-all duration-300 hover:scale-105"
            >
              <div className="aspect-square relative overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-white/90 rounded-full p-2">
                  <span className="text-rose-500 font-bold text-sm">
                    {index + 1}
                  </span>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <div className="text-center">
                  <Camera className="w-8 h-8 text-white mx-auto mb-2" />
                  <p className="text-white font-semibold">{photo.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {isLightboxOpen && selectedPhoto !== null && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-rose-400 transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Counter */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-white text-lg z-10">
              {selectedPhoto + 1} / {GALLERY_PHOTOS.length}
            </div>

            {/* Previous button */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 text-white hover:text-rose-400 transition-colors z-10 bg-black/50 rounded-full p-3 hover:bg-black/70"
            >
              <ChevronDown className="w-8 h-8 transform rotate-90" />
            </button>

            {/* Next button */}
            <button
              onClick={goToNext}
              className="absolute right-4 text-white hover:text-rose-400 transition-colors z-10 bg-black/50 rounded-full p-3 hover:bg-black/70"
            >
              <ChevronDown className="w-8 h-8 transform -rotate-90" />
            </button>

            {/* Image container */}
            <div className="max-w-5xl max-h-[80vh] mx-auto px-4">
              <div className="rounded-lg overflow-hidden shadow-2xl max-w-4xl max-h-[70vh]">
                <img
                  src={GALLERY_PHOTOS[selectedPhoto].src}
                  alt={GALLERY_PHOTOS[selectedPhoto].caption}
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-white text-center mt-4 text-lg">
                {GALLERY_PHOTOS[selectedPhoto].caption}
              </p>
            </div>

            {/* Thumbnails */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 px-4 overflow-x-auto max-w-full">
              {GALLERY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  onClick={() => setSelectedPhoto(index)}
                  className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden transition-all ${
                    selectedPhoto === index
                      ? 'ring-4 ring-rose-400 scale-110'
                      : 'opacity-50 hover:opacity-100'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// =======================
// Map
// =======================

const Map = () => {
  const centerLat =
    MAP_PLACES.reduce((sum, p) => sum + p.lat, 0) / MAP_PLACES.length;
  const centerLng =
    MAP_PLACES.reduce((sum, p) => sum + p.lng, 0) / MAP_PLACES.length;

  const mapUrl = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d46500.0!2d${centerLng}!3d${centerLat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2skz!4v1234567890123`;

  const openInGoogleMaps = (lat, lng) => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const createRouteUrl = () => {
    const coords = MAP_PLACES.map(p => `${p.lat},${p.lng}`).join('/');
    return `https://www.google.com/maps/dir/${coords}`;
  };

  return (
    <section
      id="map"
      className="py-20 bg-gradient-to-b from-pink-50 to-white"
    >
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-5xl font-dancing text-center text-rose-600 mb-4">
          Places That Mean the World to Us
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Каждое место хранит особые воспоминания нашей истории любви
        </p>

        <div className="rounded-xl overflow-hidden shadow-2xl mb-8">
          <iframe
            src={mapUrl}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="Our Special Places"
          ></iframe>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {MAP_PLACES.map((place, index) => (
            <div
              key={index}
              onClick={() => openInGoogleMaps(place.lat, place.lng)}
              className="group flex items-center gap-4 bg-white rounded-xl p-5 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
            >
              <div className="text-4xl group-hover:scale-110 transition-transform">
                {place.icon}
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-rose-600 transition-colors">
                  {place.name}
                </h3>
                <p className="text-sm text-gray-500">{place.description}</p>
                <p className="text-xs text-gray-400 mt-1">
                  📍 {place.lat.toFixed(4)}°, {place.lng.toFixed(4)}°
                </p>
              </div>

              <MapPin className="w-6 h-6 text-rose-400 group-hover:text-rose-600 transition-colors" />
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() =>
              window.open(createRouteUrl(), '_blank', 'noopener,noreferrer')
            }
            className="inline-flex items-center gap-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-4 rounded-full hover:from-rose-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer"
          >
            <MapPin className="w-5 h-5" />
            <span className="font-semibold">
              Построить маршрут через все места
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

// =======================
// Countdown
// =======================

const Countdown = () => {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const meetingDate = new Date('2026-02-23T00:00:00');
      const now = new Date();
      const difference = meetingDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
          (difference % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeRemaining({ days, hours, minutes, seconds });
      } else {
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeRemaining();
    const timer = setInterval(calculateTimeRemaining, 1000);
    return () => clearInterval(timer);
  }, []);

  const countdownUnits = [
    {
      value: timeRemaining.days,
      label: 'Days',
      icon: Calendar,
      color: 'from-rose-500 to-pink-600'
    },
    {
      value: timeRemaining.hours,
      label: 'Hours',
      icon: Heart,
      color: 'from-pink-500 to-rose-500'
    },
    {
      value: timeRemaining.minutes,
      label: 'Minutes',
      icon: Heart,
      color: 'from-rose-400 to-pink-500'
    },
    {
      value: timeRemaining.seconds,
      label: 'Seconds',
      icon: Heart,
      color: 'from-pink-400 to-rose-400'
    }
  ];

  return (
    <section
      id="countdown"
      className="py-20 bg-gradient-to-br from-pink-100 via-rose-100 to-orange-100 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 animate-pulse">
          <Heart className="w-20 h-20 text-rose-500 fill-current" />
        </div>
        <div
          className="absolute bottom-10 right-10 animate-pulse"
          style={{ animationDelay: '1s' }}
        >
          <Heart className="w-16 h-16 text-pink-500 fill-current" />
        </div>
        <div
          className="absolute top-1/2 left-1/4 animate-pulse"
          style={{ animationDelay: '2s' }}
        >
          <Heart className="w-12 h-12 text-rose-400 fill-current" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-dancing text-rose-600 mb-4">
            Countdown to Our Next Meeting
          </h2>
          <p className="text-xl text-gray-700 font-semibold">
            23 февраля 2026 года
          </p>
          <div className="flex justify-center mt-4">
            <Heart className="w-8 h-8 text-rose-400 fill-current animate-pulse" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {countdownUnits.map((unit, index) => (
            <div
              key={index}
              className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition-all duration-300"
            >
              <div
                className={`bg-gradient-to-br ${unit.color} text-white rounded-xl p-6 mb-4 relative overflow-hidden`}
              >
                <div className="absolute top-2 right-2 opacity-20">
                  <unit.icon className="w-8 h-8" />
                </div>
                <div className="text-4xl md:text-5xl font-bold tabular-nums relative z-10">
                  {String(unit.value).padStart(2, '0')}
                </div>
              </div>
              <div className="text-base md:text-lg font-semibold text-gray-700">
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg inline-block">
            <p className="text-lg text-gray-600 mb-2">
              Не могу дождаться, когда снова увижу тебя! 💕
            </p>
            <p className="text-2xl font-dancing text-rose-600">
              Every moment apart makes our meeting more special
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// =======================
// Letter
// =======================

const Letter = () => {
  const { toggleMusic } = useContext(MusicContext);

  return (
    <section
      id="letter"
      className="py-20 bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50"
    >
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border-4 border-rose-100">
          <div className="flex justify-center mb-8">
            <Mail className="w-12 h-12 text-rose-400" />
          </div>

          <div className="space-y-4 text-gray-700 text-lg leading-relaxed font-serif">
            {LETTER_TEXT.map((line, index) => (
              <p
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {line}
              </p>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={toggleMusic}
              className="bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2 mx-auto"
            >
              <Music className="w-5 h-5" />
              Сыграть нашу песню
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// =======================
// Music Player (floating button)
// =======================

const MusicPlayer = () => {
  const { isPlaying, toggleMusic } = useContext(MusicContext);

  return (
    <button
      onClick={toggleMusic}
      className="fixed bottom-6 right-6 z-50 bg-rose-500 hover:bg-rose-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110"
      aria-label="Toggle music"
    >
      {isPlaying ? (
        <Volume2 className="w-6 h-6" />
      ) : (
        <VolumeX className="w-6 h-6" />
      )}
    </button>
  );
};

// =======================
// Footer
// =======================

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-rose-100 to-pink-100 py-8">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-gray-700 mb-2">
          Сделано с{' '}
          <Heart className="w-4 h-4 inline fill-current text-rose-500" /> Даулетом
        </p>
        <p className="text-gray-600 text-sm">© 2025 Amina & Daulet</p>
      </div>
    </footer>
  );
};

// =======================
// App
// =======================

const App = () => {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <MusicProvider>
      <div className="font-sans">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&family=Inter:wght@300;400;600;700&display=swap');

          .font-dancing {
            font-family: 'Dancing Script', cursive;
          }

          @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          .animate-gradient {
            background-size: 200% 200%;
            animation: gradient 15s ease infinite;
          }

          @keyframes fade-in {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-fade-in {
            animation: fade-in 0.8s ease forwards;
            opacity: 0;
          }
        `}</style>

        {showPreloader ? (
          <Preloader onComplete={() => setShowPreloader(false)} />
        ) : (
          <>
            <Navbar />
            <Home />
            <Timeline />
            <Gallery />
            <Map />
            <Countdown />
            <Letter />
            <Footer />
            <MusicPlayer />
          </>
        )}
      </div>
    </MusicProvider>
  );
};

export default App;
