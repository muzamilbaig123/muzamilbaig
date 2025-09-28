"use client"
import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import * as THREE from 'three';
import { Github, Linkedin, Twitter, Mail, Send, CheckCircle } from 'lucide-react';

const ContactSection = () => {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
//   @ts-ignore
  const isInView = useInView(sectionRef, { once: true, threshold: 0.2 });
  const controls = useAnimation();
  
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState('');

  // Three.js Scene Setup
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true,
      antialias: true 
    });
    
    renderer.setSize(400, 400);
    renderer.setClearColor(0x000000, 0);
    
    // Create animated particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = 200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 10;
      positions[i + 1] = (Math.random() - 0.5) * 10;
      positions[i + 2] = (Math.random() - 0.5) * 10;
      
      colors[i] = Math.random() * 0.5 + 0.5;
      colors[i + 1] = Math.random() * 0.8 + 0.2;
      colors[i + 2] = 1;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });
    
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);
    
    // Create central glowing sphere
    const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);
    const sphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.3,
      wireframe: true
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(sphere);
    
    // Add contact icons around sphere
    const iconGeometry = new THREE.RingGeometry(0.1, 0.15, 8);
    const iconMaterial = new THREE.MeshBasicMaterial({
      color: 0xff00ff,
      transparent: true,
      opacity: 0.7
    });
    
    const icons: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>[] = [];
    for (let i = 0; i < 4; i++) {
      const icon = new THREE.Mesh(iconGeometry, iconMaterial);
      const angle = (i / 4) * Math.PI * 2;
      icon.position.set(Math.cos(angle) * 2, Math.sin(angle) * 2, 0);
      icons.push(icon);
      scene.add(icon);
    }
    
    camera.position.z = 5;
    
    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      
      // Rotate particles
      particles.rotation.x += 0.001;
      particles.rotation.y += 0.002;
      
      // Rotate sphere
      sphere.rotation.x += 0.01;
      sphere.rotation.y += 0.01;
      
      // Animate icons
      icons.forEach((icon, i) => {
        const time = Date.now() * 0.001;
        const angle = (i / 4) * Math.PI * 2 + time * 0.5;
        icon.position.set(Math.cos(angle) * 2.5, Math.sin(angle) * 2.5, Math.sin(time + i) * 0.5);
        icon.rotation.z += 0.02;
      });
      
      renderer.render(scene, camera);
    };
    
    animate();
    
    return () => {
      renderer.dispose();
    };
  }, []);

  // Trigger animations when in view
  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const handleSubmit = (e:any) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleInputChange = (field: any, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const socialIcons = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Mail, href: '#', label: 'Email' }
  ];

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden py-20"
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 animate-pulse"></div>
        <div 
          className="absolute inset-0 bg-grid-pattern opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(0,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="container mx-auto px-4 relative z-10"
      >
        {/* Section Header */}
        <motion.div 
          variants={itemVariants}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent"
            style={{
              backgroundSize: '200% 200%',
              animation: 'gradient 3s ease infinite'
            }}
          >
            Let's Connect
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
            Open to collaborations, freelance work, or just a friendly hello.
          </motion.p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-7xl mx-auto">
          
          {/* Left Side - 3D Animation */}
          <motion.div 
            variants={itemVariants}
            className="flex justify-center lg:justify-start order-2 lg:order-1"
          >
            <div className="relative">
              <canvas 
                ref={canvasRef}
                className="w-80 h-80 md:w-96 md:h-96 filter drop-shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div 
            variants={itemVariants}
            className="order-1 lg:order-2"
          >
            {!isSubmitted ? (
              <motion.div 
                className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl"
                style={{
                  boxShadow: '0 25px 50px -12px rgba(0, 255, 255, 0.25)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-3xl blur-xl"></div>
                
                <div className="relative z-10 space-y-6">
                  {/* Name Field */}
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField('')}
                      className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:outline-none focus:scale-105 ${
                        focusedField === 'name' 
                          ? 'border-cyan-400 shadow-lg shadow-cyan-400/25' 
                          : 'border-white/20 hover:border-white/30'
                      }`}
                      placeholder="Your name"
                      required
                    />
                  </div>

                  {/* Email Field */}
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField('')}
                      className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:outline-none focus:scale-105 ${
                        focusedField === 'email' 
                          ? 'border-cyan-400 shadow-lg shadow-cyan-400/25' 
                          : 'border-white/20 hover:border-white/30'
                      }`}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  {/* Message Field */}
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Message
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField('')}
                      rows={4}
                      className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:outline-none focus:scale-105 resize-none ${
                        focusedField === 'message' 
                          ? 'border-cyan-400 shadow-lg shadow-cyan-400/25' 
                          : 'border-white/20 hover:border-white/30'
                      }`}
                      placeholder="Tell me about your project or just say hello!"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/25 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-50 group"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <Send className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                      Send Message
                    </span>
                  </motion.button>
                  </div>
                {/* </form> */}
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-16"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <CheckCircle className="w-20 h-20 mx-auto text-green-400 mb-6" />
                </motion.div>
                <motion.h3
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-3xl font-bold text-white mb-4"
                >
                  Message Sent Successfully!
                </motion.h3>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-gray-300"
                >
                  Thank you for reaching out. I'll get back to you soon!
                </motion.p>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Social Media Icons */}
        <motion.div 
          variants={itemVariants}
          className="mt-20 text-center"
        >
          <div className="flex justify-center items-center space-x-8">
            {socialIcons.map(({ icon: Icon, href, label }, index) => (
              <motion.a
                key={label}
                href={href}
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className="relative group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full blur-lg opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
                <div className="relative w-14 h-14 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-white/10 group-hover:border-cyan-400/50">
                  <Icon className="w-6 h-6 text-gray-300 group-hover:text-cyan-400 transition-colors duration-300" />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Custom CSS for gradient animation */}
      <style jsx>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </section>
  );
};

export default ContactSection;