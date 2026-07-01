import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Episodes from '../pages/Episodes';
import EpisodeDetails from '../pages/EpisodeDetails';
import CourseIndex from '../pages/CourseIndex';
import About from '../pages/About';
import NotFound from '../pages/NotFound';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/episodes" element={<Episodes />} />
      <Route path="/course/:courseId" element={<CourseIndex />} />
      <Route path="/episode/:slug" element={<EpisodeDetails />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
