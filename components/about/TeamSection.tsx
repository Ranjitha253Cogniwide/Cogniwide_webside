'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const teamData = {
  leadership: [
    {
      name: 'Kannadasan Kasi',
      title: 'CEO & Founder',
      bio: 'Visionary leader with extensive experience in enterprise AI software and machine learning.',
      imageUrl: '/images/expert.svg' // Using a generic placeholder icon instead of a fake person image
    },
    {
      name: 'Executive Team',
      title: 'Global Operations',
      bio: 'Our leadership team comprises industry veterans from top technology and consulting firms.',
      imageUrl: '/images/expert.svg'
    },
    {
      name: 'Join Us',
      title: 'Open Positions',
      bio: 'We are always looking for talented individuals to join our growing team. Check our careers page.',
      imageUrl: '/images/expert.svg'
    }
  ]
};

const tabs = [
  { id: 'leadership', label: 'Leadership', count: teamData.leadership.length }
];

export const TeamSection = () => {
  const [activeTab, setActiveTab] = useState('leadership');
  const currentTeam = teamData[activeTab as keyof typeof teamData];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-gray-900 mb-4"
          >
            Meet Our Team
          </motion.h2>
          <div className="w-20 h-1 bg-brand-blue mx-auto rounded mb-4"></div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Talented professionals driving innovation and growth
          </motion.p>
        </div>

        {/* Team Members Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {currentTeam.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="relative w-16 h-16 bg-brand-blue rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <Image
                    src={member.imageUrl}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-gray-900 mb-1">{member.name}</h3>
                  <div className="text-brand-blue font-semibold mb-2 text-sm">{member.title}</div>
                  <p className="text-gray-600 text-xs leading-relaxed">{member.bio}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
