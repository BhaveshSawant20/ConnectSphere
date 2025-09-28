import HomeView from '@/sections/HomeView';
import React from 'react'
export const metadata = () => {
  return {
    title: `Connect Sphere`,
    description: `Connect to people across the Globe`,
  };
};

const MainPage = () => {
  return (
    <HomeView/>
  );
};

export default MainPage;
