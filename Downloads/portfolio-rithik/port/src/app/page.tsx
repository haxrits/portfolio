import React from 'react';
import { GlobalLayoutWrapper } from '@/components/layout/GlobalLayoutWrapper';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { Skills } from '@/components/sections/Skills';

export default function HomePage(): React.JSX.Element {
  return (
    <GlobalLayoutWrapper>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
    </GlobalLayoutWrapper>
  );
}
