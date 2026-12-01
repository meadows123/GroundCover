import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Eye, ArrowRight, Sparkles, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BookingModal } from '@/components/BookingModal';

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const filters = ['All', 'Exterior Cleaning', 'Grounds Maintenance', 'Commerical', 'Planting', 'Landscaping'];

  const portfolioProjects = [
    {
      id: 1,
      category: 'Grounds Maintenance',
      image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_5031.jpeg',
      title: 'Luxury Contemporary Garden',
      description: 'Complete garden transformation with modern design elements and premium materials',
      location: 'Bristol'
    },
    {
      id: 2,
      category: 'Grounds Maintenance',
      image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_2755.jpeg',
      title: 'Premium Patio Installation',
      description: 'High-end natural stone patio with integrated outdoor living space',
      location: 'Bath'
    },
    {
      id: 3,
      category: 'Landscaping',
      image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_1325.jpeg',
      title: 'Architectural Landscape Design',
      description: 'Sophisticated landscaping with structured plantings and modern features',
      location: 'Gloucester'
    },
    { id: 4, category: 'Commerical', image: '/images/gallery/IMG_0855.jpg', title: 'Development Grounds Care', description: 'Shrub beds and lawns kept neat on a residential development', location: '' },
    {
      id: 5,
      category: 'Landscaping',
      image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_5223.jpeg',
      title: 'Executive Driveway Project',
      description: 'Premium block paving with decorative borders and lighting integration',
      location: 'Swindon'
    },
    { id: 6, category: 'Grounds Maintenance', image: '/images/gallery/IMG_0863.jpg', title: 'Seasonal Leaf Clearance', description: 'Leaf clearance across lawns and beds through the autumn', location: '' },
    {
      id: 7,
      category: 'Landscaping',
      image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_0487.jpeg',
      title: 'Structural Landscaping',
      description: 'Bold architectural elements combined with natural beauty',
      location: 'Exeter'
    },
    {
      id: 8,
      category: 'Planting',
      image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_0924.jpeg',
      title: 'Naturalistic Garden Design',
      description: 'Organic design approach with native plantings and natural materials',
      location: 'Taunton'
    },
    {
      id: 9,
      category: 'Commerical',
      image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_0498.jpeg',
      title: 'Commercial Landscape Project',
      description: 'Large-scale commercial landscaping with sustainable design',
      location: 'Bristol City Centre'
    },
    {
      id: 10,
      category: 'Landscaping',
      image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_0497.jpeg',
      title: 'Multi-Level Patio Design',
      description: 'Complex terraced patio with retaining walls and integrated seating',
      location: 'Yeovil'
    },
    { id: 11, category: 'Planting', image: '/images/gallery/IMG_1007.jpg', title: 'New Border Planting', description: 'Fresh shrub and perennial planting into prepared beds', location: '' },
    { id: 12, category: 'Landscaping', image: '/images/gallery/IMG_1295.jpg', title: 'Patio, Lawn & Raised Borders', description: 'New sandstone patio, timber-edged borders and a freshly laid lawn', location: '' },
    {
      id: 13,
      category: 'Grounds Maintenance',
      image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_5746.jpeg',
      title: 'Estate Garden Maintenance',
      description: 'Premium maintenance service for large estate gardens',
      location: 'Weston-super-Mare'
    },
    {
      id: 14,
      category: 'Planting',
      image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_7853.jpeg',
      title: 'Boutique Garden Design',
      description: 'Intimate garden space maximized for beauty and functionality',
      location: 'Clevedon'
    },
    { id: 15, category: 'Landscaping', image: '/images/gallery/IMG_0903.jpg', title: 'Pergola & Patio Build', description: 'Timber pergola, raised beds and slatted screening over a new patio', location: '' },
    { id: 16, category: 'Commerical', image: '/images/gallery/IMG_1130.jpg', title: 'Open Space Planting', description: 'Our crew planting new beds on a development open space', location: '' },
    { id: 1001, category: 'Gallery', image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_1788.jpg', title: 'Gallery Photo', description: 'Project photo from our portfolio', location: '' },
    { id: 1002, category: 'Gallery', image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_1785.jpg', title: 'Gallery Photo', description: 'Project photo from our portfolio', location: '' },
    { id: 1003, category: 'Gallery', image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_1782.jpg', title: 'Gallery Photo', description: 'Project photo from our portfolio', location: '' },
    { id: 1004, category: 'Gallery', image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_1772.jpg', title: 'Gallery Photo', description: 'Project photo from our portfolio', location: '' },
    { id: 1005, category: 'Planting', image: '/images/gallery/IMG_1062.jpg', title: 'Mixed Summer Border', description: 'Hydrangeas, perennials and shrubs in a mature planted border', location: '' },
    { id: 1006, category: 'Landscaping', image: '/images/gallery/IMG_1269.jpg', title: 'Raised Beds & Espalier', description: 'Timber raised beds in front of trained espalier trees', location: '' },
    { id: 1007, category: 'Planting', image: '/images/gallery/IMG_0214.jpg', title: 'Echinacea in Bloom', description: 'Seasonal colour from perennial planting', location: '' },
    { id: 1008, category: 'Landscaping', image: '/images/gallery/IMG_0921.jpg', title: 'Planted Raised Beds', description: 'Raised timber beds planted with lavender, grasses and perennials', location: '' },
    { id: 1009, category: 'Gallery', image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_0496.jpg', title: 'Gallery Photo', description: 'Project photo from our portfolio', location: '' },
    { id: 1010, category: 'Gallery', image: '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_1485.jpg', title: 'Gallery Photo', description: 'Project photo from our portfolio', location: '' },
  ];

  const filteredImages = activeFilter === 'All' 
    ? portfolioProjects 
    : portfolioProjects.filter(project => project.category === activeFilter);

  const openLightbox = (project) => {
    setSelectedImage(project);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const currentIndex = filteredImages.findIndex(project => project.id === selectedImage.id);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1;
    } else {
      newIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
    }
    
    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Header */}
      <section className="relative py-32 bg-gradient-to-br from-[#5B8B6B] via-[#7A5E3A] to-[#5B8B6B] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_1187.jpeg')] bg-cover bg-center opacity-20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
                              <Sparkles className="w-5 h-5 text-[#fedd55]" />
              <span className="text-sm font-medium">Premium Portfolio</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-bold mb-8 leading-tight"
          >
            <span className="text-[#fedd55]">
              Our Work
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="text-xl md:text-2xl mb-12 text-gray-200 font-light max-w-4xl mx-auto leading-relaxed"
          >
            Explore our portfolio of stunning landscape transformations
          </motion.p>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6">
              Portfolio Gallery
            </h2>
            <p className="text-xl text-[#7A5E3A] max-w-3xl mx-auto leading-relaxed mb-12">
              Discover our complete collection of landscape projects
            </p>

            {/* Modern Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                    activeFilter === filter
                      ? 'bg-[#5B8B6B] text-white shadow-xl'
                      : 'bg-white text-[#5B8B6B] hover:bg-gray-50 border border-gray-200 shadow-lg'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Artistic Photography Portfolio Layout */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 md:gap-6 space-y-4 md:space-y-6"
          >
            {filteredImages.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group relative break-inside-avoid mb-4 md:mb-6 cursor-pointer"
                onClick={() => openLightbox(project)}
              >
                {/* Artistic Photo Frame */}
                <div className="relative bg-white p-2 md:p-3 rounded-xl md:rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.25)] transition-all duration-700 transform hover:-translate-y-3 hover:rotate-1 group-hover:scale-[1.02]">
                  {/* Photo with artistic effects */}
                  <div className="relative overflow-hidden rounded-lg md:rounded-xl">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-auto object-cover group-hover:scale-110 transition-all duration-1000 filter contrast-110 saturate-110 group-hover:saturate-125 group-hover:contrast-125"
                      style={{
                        filter: 'contrast(1.1) saturate(1.05) brightness(1.02) sepia(0.05)',
                      }}
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                      onError={(e) => {
                        console.error('Failed to load image:', project.image);
                        e.target.src = '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_5031.jpeg'; // Fallback image
                      }}
                    />
                    
                    {/* Film grain texture overlay */}
                    <div 
                      className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                        backgroundSize: '180px 180px'
                      }}
                    />
                    
                    {/* Artistic hover overlay with gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    
                    {/* Sophisticated view indicator */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="relative">
                        {/* Animated rings */}
                        <div className="absolute inset-0 w-16 h-16 md:w-20 md:h-20 border-2 border-white/30 rounded-full animate-ping"></div>
                        <div className="absolute inset-0 w-16 h-16 md:w-20 md:h-20 border border-white/50 rounded-full animate-pulse"></div>
                        
                        {/* Center icon */}
                        <div className="relative w-16 h-16 md:w-20 md:h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition-all duration-500">
                          <Eye className="w-6 h-6 md:w-8 md:h-8 text-white drop-shadow-lg" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Corner artistic elements */}
                    <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-white/40 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                    <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-white/40 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                    <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-white/40 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                    <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-white/40 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                  </div>
                  
                  {/* Vintage photo label effect */}
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full shadow-lg opacity-0 group-hover:opacity-90 transition-all duration-300 flex items-center justify-center">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
              <section className="py-24 bg-gradient-to-br from-[#5B8B6B] to-[#7A5E3A] relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_7853.jpeg')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
                            <Leaf className="w-16 h-16 text-[#fedd55] mx-auto mb-6" />
                <h2 className="text-5xl md:text-6xl font-bold text-[#fedd55] mb-8">
              Ready for Your Transformation?
            </h2>
            <p className="text-xl text-white mb-12 max-w-2xl mx-auto leading-relaxed">
              Let's discuss how we can create something exceptional for your outdoor space
            </p>
            
            <Button 
              size="lg" 
              className="bg-white text-[#7A5E3A] hover:bg-gray-100 font-bold px-12 py-6 text-lg rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Start Your Project
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center lightbox-overlay" onClick={closeLightbox}>
          <div className="relative max-w-6xl max-h-[90vh] mx-4">
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-full object-contain rounded-2xl shadow-3xl"
              onClick={(e) => e.stopPropagation()}
              onError={(e) => {
                console.error('Failed to load lightbox image:', selectedImage.image);
                e.target.src = '/images/wetransfer_img_6702-jpeg_2025-07-01_0636/IMG_5031.jpeg'; // Fallback image
              }}
            />
            
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
            >
              <X className="w-6 h-6" />
            </button>
            
            <button
              onClick={() => navigateImage('prev')}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={() => navigateImage('next')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm rounded-2xl p-6 text-white">
              <h3 className="text-2xl font-bold mb-2 text-white">{selectedImage.title}</h3>
              <p className="text-white mb-2">{selectedImage.description}</p>
              <div className="flex items-center justify-between">
                                  <span className="text-[#fedd55] font-medium">{selectedImage.category}</span>
                <span className="text-gray-200">{selectedImage.location}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;