/**
 * Example Component - Color Theme Usage
 * Shows how to implement the professional SaaS color theme
 */

import { COLORS } from '@/constants/colors';

export function ThemeShowcase() {
  return (
    <div className="bg-bg-dark min-h-screen text-text-light p-8">
      {/* Page Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-text-light mb-2">
          Cursor Product Management
        </h1>
        <p className="text-text-light">
          AI-Native Product Discovery System
        </p>
      </div>

      {/* Primary Actions Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-text-light mb-6">
          Primary Actions
        </h2>
        <div className="flex flex-wrap gap-4">
          <button className="btn-primary">Generate PRD</button>
          <button className="btn-secondary">Save Strategy</button>
          <button className="btn-accent">AI Assistant</button>
        </div>
      </section>

      {/* Card Types Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-text-light mb-6">
          Canvas Card Types
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* Research Card */}
          <div className="card-base card-research p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-card-research rounded-full"></div>
              <h3 className="text-card-research font-semibold">Research</h3>
            </div>
            <p className="text-text-light text-sm">
              Market analysis and competitor data
            </p>
          </div>

          {/* Insight Card */}
          <div className="card-base card-insight p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-card-insight rounded-full"></div>
              <h3 className="text-card-insight font-semibold">Insight</h3>
            </div>
            <p className="text-text-light text-sm">
              Key findings and critical alerts
            </p>
          </div>

          {/* Feature Card */}
          <div className="card-base card-feature p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-card-feature rounded-full"></div>
              <h3 className="text-card-feature font-semibold">Feature</h3>
            </div>
            <p className="text-text-light text-sm">
              Product features and specifications
            </p>
          </div>

          {/* Roadmap Card */}
          <div className="card-base card-roadmap p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-card-roadmap rounded-full"></div>
              <h3 className="text-card-roadmap font-semibold">Roadmap</h3>
            </div>
            <p className="text-text-light text-sm">
              Product development timeline
            </p>
          </div>

          {/* Note Card */}
          <div className="card-base card-note p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-card-note rounded-full"></div>
              <h3 className="text-card-note font-semibold">Note</h3>
            </div>
            <p className="text-text-light text-sm">
              Documentation and notes
            </p>
          </div>

          {/* AI Output Card */}
          <div className="card-base card-ai p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-card-ai rounded-full"></div>
              <h3 className="text-card-ai font-semibold">AI Output</h3>
            </div>
            <p className="text-text-light text-sm">
              AI-generated content and recommendations
            </p>
          </div>
        </div>
      </section>

      {/* AI Highlight Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-text-light mb-6">
          AI Highlight Example
        </h2>
        <div className="bg-accent/10 border border-accent/30 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <p className="text-accent font-semibold">AI-Powered Insight</p>
          </div>
          <p className="text-text-light mb-4">
            Based on the market research data, here are the key opportunities for your product:
          </p>
          <ul className="text-text-light space-y-2">
            <li>• 42% increase in demand for AI-native tools</li>
            <li>• Enterprise adoption growing 3x faster</li>
            <li>• Integration capabilities are key differentiator</li>
          </ul>
        </div>
      </section>

      {/* Color Swatches */}
      <section>
        <h2 className="text-2xl font-bold text-text-light mb-6">
          Color Palette
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Primary', color: COLORS.primary },
            { name: 'Secondary', color: COLORS.secondary },
            { name: 'Accent', color: COLORS.accent },
            { name: 'Research', color: COLORS.cardResearch },
            { name: 'Insight', color: COLORS.cardInsight },
            { name: 'Feature', color: COLORS.cardFeature },
            { name: 'Roadmap', color: COLORS.cardRoadmap },
            { name: 'Note', color: COLORS.cardNote },
            { name: 'AI Output', color: COLORS.cardAI },
          ].map((item) => (
            <div key={item.name} className="space-y-2">
              <div
                className="w-full h-24 rounded-lg border-2 border-text-muted"
                style={{ backgroundColor: item.color }}
              ></div>
              <div>
                <p className="text-text-light font-semibold text-sm">
                  {item.name}
                </p>
                <p className="text-text-light text-xs font-mono">
                  {item.color}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-text-muted/20">
        <p className="text-text-light text-sm">
          Professional SaaS Color Theme • Inspired by Notion, Linear, Figma
        </p>
      </footer>
    </div>
  );
}
