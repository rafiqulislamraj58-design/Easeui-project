import { Navbar } from "@/components/navbar";
import ComponentDemo from "../ComponentsDemo";

const NavbarPage = () => {
  const usageCode = `import React from "react";

export const Navbar = () => {
  return (
    <nav className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-4 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
    
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            Logo
          </span>
        </div>


        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-gray-300">
          <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            Home
          </a>
          <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            About
          </a>
          <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            Customer
          </a>
        </div>

    
        <div>
          <button className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm shadow-md shadow-indigo-600/20 transition-all duration-200">
            Profile
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;`;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Navbar
        </h1>
        <p className="text-slate-600 dark:text-gray-400">
          A responsive navigation bar component for page headers.
        </p>
      </header>

      <ComponentDemo code={usageCode}>
        <div className="w-full border border-slate-200 dark:border-slate-700/50 rounded-xl overflow-hidden bg-white dark:bg-slate-900/40">
          <Navbar />
        </div>
      </ComponentDemo>
    </div>
  );
};

export default NavbarPage;
