"use client";

import { useState } from "react";

const ACCENT = "hsl(75, 70%, 50%)";

export default function ShelterVolunteerPage() {
  const [animalTypes, setAnimalTypes] = useState("");
  const [volunteerSkills, setVolunteerSkills] = useState("");
  const [availability, setAvailability] = useState("");
  const [shelterType, setShelterType] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ animalTypes, volunteerSkills, availability, shelterType }),
      });
      const data = await res.json();
      setOutput(data.output || "No response generated.");
    } catch {
      setOutput("Error generating response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2" style={{ color: ACCENT }}>
            Shelter Volunteer Planner
          </h1>
          <p className="text-gray-400">
            Generate shift schedules and species-specific animal enrichment plans.
          </p>
        </div>

        <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
            Volunteer Details
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Animal Types at Shelter</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition resize-none"
                rows={2}
                placeholder="e.g., Dogs, cats, kittens, small mammals, rabbits..."
                value={animalTypes}
                onChange={(e) => setAnimalTypes(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Your Skills & Experience</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition resize-none"
                rows={2}
                placeholder="e.g., Dog walking, cat socialization, admin, fundraising, medical care..."
                value={volunteerSkills}
                onChange={(e) => setVolunteerSkills(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Availability</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition resize-none"
                rows={2}
                placeholder="e.g., Weekday mornings, Saturday afternoons, 4 hours/week..."
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Shelter Type</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition"
                placeholder="e.g., Open-admission municipal shelter, no-kill rescue, foster-based..."
                value={shelterType}
                onChange={(e) => setShelterType(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-gray-900 transition hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: ACCENT }}
            >
              {loading ? "Generating Shift Plan..." : "Generate Shift Schedule & Enrichment Plan"}
            </button>
          </form>
        </div>

        {output && (
          <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
              Shift Schedule &amp; Enrichment Plan
            </h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
