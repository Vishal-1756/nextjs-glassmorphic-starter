import About from '@/components/about';
import Blog from '@/components/blog';
import Contact from '@/components/contact';
import FAQ from '@/components/faq';
import { HeroSection } from '@/components/hero';
import MVPspirit from '@/components/mvpSpirit';
import Projects from '@/components/project';
import React from 'react';


export default function HomePage() {
  return (
    <div className="">
      <HeroSection />
      <MVPspirit/>
      <Projects/>
      <About/>
      <Blog/>
      <FAQ/>
      <Contact/>
    </div>
  );
}