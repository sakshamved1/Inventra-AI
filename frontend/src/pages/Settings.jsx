import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/UI';
import { Navbar, Sidebar } from '../components/Layout';

export const Settings = () => {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F4EF] text-[#252824]">
      <Navbar />
      <Sidebar activeNav="/settings" />

      <main className="flex-1 p-4 md:ml-72 md:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="mb-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8D7446]">WORKSPACE</p>
            <h1 className="font-headline text-2xl font-semibold tracking-tight text-[#252824] sm:text-3xl lg:text-4xl">Settings</h1>
            <p className="mt-1 text-sm text-[#686D64] sm:text-base">Workspace details and product information.</p>
          </div>

          {/* Account Settings */}
          <Card className="mb-6">
            <h2 className="mb-6 font-headline text-xl font-semibold text-[#30352F]">Workspace information</h2>

            <div className="space-y-6">
              <div>
                <h3 className="mb-4 text-base font-semibold text-[#30352F]">API configuration</h3>
                <p className="mb-4 text-sm leading-6 text-[#73786F]">
                  Configure your Gemini API key for AI Assistant features. Keep your API key secure and never share it publicly.
                </p>
                <div className="rounded-xl border border-[#E1D9C6] bg-[#F3EFE5] p-4">
                  <p className="text-sm leading-6 text-[#665B43]">
                    To get your API key, visit <a href="https://makersuite.google.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#806A3F] underline-offset-4 hover:underline">Google AI Studio</a>.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-base font-semibold text-[#30352F]">Database information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#E6E3DB] bg-[#F6F4EF] p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-[#858A81]">Database</p>
                    <p className="mt-1 font-semibold text-[#30352F]">MongoDB</p>
                  </div>
                  <div className="rounded-xl border border-[#E6E3DB] bg-[#F6F4EF] p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-[#858A81]">Collections</p>
                    <p className="mt-1 font-semibold text-[#30352F]">Users, Products, Transactions</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* About */}
          <Card>
            <h2 className="mb-6 font-headline text-xl font-semibold text-[#30352F]">About Inventra</h2>

            <div className="space-y-4">
              <div>
                <h3 className="mb-2 text-base font-semibold text-[#30352F]">Inventra AI</h3>
                <p className="mb-4 text-sm leading-6 text-[#73786F]">
                  A modern, production-ready inventory management system built with MERN stack and AI-powered insights.
                </p>
              </div>

              <div>
                <h3 className="mb-2 font-semibold text-[#30352F]">Version</h3>
                <p className="text-sm text-[#73786F]">1.0.0</p>
              </div>

              <div>
                <h3 className="mb-2 font-semibold text-[#30352F]">Technology stack</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-[#73786F]">Frontend</p>
                    <ul className="space-y-1 text-sm text-[#30352F]">
                      <li>• React 18</li>
                      <li>• Vite</li>
                      <li>• Tailwind CSS</li>
                      <li>• Framer Motion</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm text-[#73786F]">Backend</p>
                    <ul className="space-y-1 text-sm text-[#30352F]">
                      <li>• Node.js</li>
                      <li>• Express.js</li>
                      <li>• MongoDB</li>
                      <li>• Gemini API</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  );
};
