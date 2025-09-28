"use client"
import React, { useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import * as THREE from 'three';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, MapPin, Calendar, User } from 'lucide-react';

const ExperienceSection = () => {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true,
      antialias: true 
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    // Create particle system
    const particleCount = 150;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities:any = [];

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 20;
      positions[i + 1] = (Math.random() - 0.5) * 20;
      positions[i + 2] = (Math.random() - 0.5) * 20;
      
      velocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02,
        z: (Math.random() - 0.5) * 0.02
      });
    }

    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x00D4FF,
      size: 2.5,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particles, particleMaterial);
    scene.add(particleSystem);

    // Create connecting lines
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = [];
    
    for (let i = 0; i < particleCount; i++) {
      const x = positions[i * 3];
      const y = positions[i * 3 + 1];
      const z = positions[i * 3 + 2];
      
      // Connect to nearby particles
      for (let j = i + 1; j < particleCount; j++) {
        const x2 = positions[j * 3];
        const y2 = positions[j * 3 + 1];
        const z2 = positions[j * 3 + 2];
        
        const distance = Math.sqrt((x2-x)**2 + (y2-y)**2 + (z2-z)**2);
        if (distance < 3 && Math.random() < 0.1) {
          linePositions.push(x, y, z, x2, y2, z2);
        }
      }
    }

    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xFF6B00,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending
    });

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    camera.position.z = 5;

    const animate = () => {
      requestAnimationFrame(animate);

      // Animate particles
      const positions = particleSystem.geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += velocities[i].x;
        positions[i * 3 + 1] += velocities[i].y;
        positions[i * 3 + 2] += velocities[i].z;

        // Boundary check
        if (Math.abs(positions[i * 3]) > 10) velocities[i].x *= -1;
        if (Math.abs(positions[i * 3 + 1]) > 10) velocities[i].y *= -1;
        if (Math.abs(positions[i * 3 + 2]) > 10) velocities[i].z *= -1;
      }
      
      particleSystem.geometry.attributes.position.needsUpdate = true;
      particleSystem.rotation.y += 0.002;
      lines.rotation.y += 0.001;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  const experiences = [
    {
      role: "Custom Web & WordPress Website Development",
      company: "Techlorence",
      duration: "09/2023 – 02/2025",
      description: "My name is Muzamil Baig. I work at Techlorence, a software house that specializes in website development, app development, marketing, and graphic design. I am a custom web developer and also work with WordPress, but my expertise is strongest in custom web development.",
      type: "job"
    },
    {
      role: "Internship – Web Development",
      company: "Professional Training",
      duration: "3 Months",
      description: "I worked on WordPress and custom web development under senior guidance, gaining valuable experience and practical skills.",
      type: "internship"
    },
    {
      title: "Client Projects Delivered",
      projects: [
        {
          name: "Portfolio website (HTML, CSS, JS)",
          url: "https://chic-florentine-8f10e2.netlify.app/"
        },
        {
          name: "Frontend website with dashboard & step form",
          url: "https://subtle-squirrel-96d464.netlify.app/"
        }
      ],
      type: "projects"
    }
  ];

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-black overflow-hidden py-20 px-4">
      {/* Three.js Background */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{ zIndex: 1 }}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-emerald-400 to-orange-500 bg-clip-text text-transparent mb-4"
            initial={{ backgroundPosition: "0% 50%" }}
            animate={{ backgroundPosition: "100% 50%" }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
          >
            Experience
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-32 h-1 bg-gradient-to-r from-blue-400 via-emerald-400 to-orange-500 mx-auto rounded-full"
            style={{ transformOrigin: "left" }}
          />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: "100%" } : {}}
            transition={{ duration: 2, delay: 0.5 }}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-400 via-emerald-400 to-orange-500 hidden md:block"
            style={{ 
              boxShadow: "0 0 20px rgba(59, 130, 246, 0.6), 0 0 40px rgba(16, 185, 129, 0.4)",
              filter: "drop-shadow(0 0 10px rgba(249, 115, 22, 0.5))"
            }}
          />

          {/* Experience Cards */}
          <div className="space-y-16 md:space-y-24">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.8 + index * 0.3,
                  ease: "easeOut"
                }}
                className={`relative flex items-center justify-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1.2 + index * 0.3 }}
                  className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-r from-blue-400 to-emerald-400 border-4 border-black hidden md:block z-20"
                  style={{
                    boxShadow: "0 0 20px rgba(59, 130, 246, 0.8), 0 0 40px rgba(16, 185, 129, 0.6)"
                  }}
                />

                {/* Experience Card */}
                <motion.div
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: index % 2 === 0 ? 5 : -5,
                    z: 50
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-full md:w-5/12 group"
                  style={{ perspective: "1000px" }}
                >
                  <Card className="relative overflow-hidden border-0 bg-gray-900/30 backdrop-blur-xl">
                    {/* Glowing Border */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-orange-500/30 rounded-lg blur-sm group-hover:blur-none transition-all duration-300" />
                    <div className="absolute inset-[1px] bg-black/95 rounded-lg" />
                    
                    <CardContent className="relative p-8 z-10">
                      {exp.type === "projects" ? (
                        <>
                          <motion.h3 
                            className="text-2xl font-bold text-white mb-6 flex items-center gap-3"
                            whileHover={{ scale: 1.05 }}
                          >
                            <User className="text-blue-400" size={24} />
                            {exp.title}
                          </motion.h3>
                          <div className="space-y-4">
                            {exp.projects?.map((project, projectIndex) => (
                              <motion.a
                                key={projectIndex}
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ x: 10 }}
                                className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors group/link"
                              >
                                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-emerald-400 group-hover/link:shadow-lg group-hover/link:shadow-emerald-400/50" />
                                <span className="flex-1">{project.name}</span>
                                <ExternalLink size={16} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                              </motion.a>
                            ))}
                          </div>
                        </>
                      ) : (
                        <>
                          <motion.h3 
                            className="text-2xl font-bold text-white mb-2"
                            whileHover={{ scale: 1.05 }}
                          >
                            {exp.role}
                          </motion.h3>
                          
                          {exp.company && (
                            <div className="flex items-center gap-2 text-blue-400 mb-2">
                              <MapPin size={16} />
                              <span className="font-medium">{exp.company}</span>
                            </div>
                          )}
                          
                          <div className="flex items-center gap-2 text-orange-400 mb-4">
                            <Calendar size={16} />
                            <span className="text-sm">{exp.duration}</span>
                          </div>
                          
                          <p className="text-gray-200 leading-relaxed">
                            {exp.description}
                          </p>
                        </>
                      )}
                    </CardContent>
                    
                    {/* Hover Glow Effect */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/15 to-orange-500/15 rounded-lg pointer-events-none"
                    />
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Ambient Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/8 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-emerald-500/6 rounded-full blur-3xl" />
    </section>
  );
};

export default ExperienceSection;