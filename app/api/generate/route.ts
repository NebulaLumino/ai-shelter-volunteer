import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { animalTypes, volunteerSkills, availability, shelterType } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = `You are an expert animal shelter manager and volunteer coordinator. Generate a shift schedule and species-specific enrichment plan for shelter volunteers.

Include:

1. **Volunteer Shift Schedule** — a structured weekly shift schedule organized by day and time block, matching volunteer skills to shelter needs. Include role titles and responsibilities for each shift.
2. **Species-Specific Enrichment Activities** — enrichment plans for each animal type in the shelter, including:
   - Dogs: physical exercise, sensory enrichment, social play, training enrichment
   - Cats: environmental enrichment, play therapy, socialization, sensory stimulation
   - Small animals/rabbits: habitat enrichment, foraging, social needs
3. **Daily Care Routines** — morning, midday, and evening tasks broken down by animal area
4. **Volunteer Task Assignments** — match the volunteer's listed skills to specific tasks (e.g., dog walking, cat socialization, laundry, feeding, medication administration, reception)
5. **Animal Welfare Indicators** — what volunteers should observe and report (behavioral changes, signs of stress, illness, improvement)
6. **Volunteer Safety & Protocols** — animal handling safety, disease prevention protocols, hygiene procedures
7. **Behavioral Monitoring** — how to document animal behavior changes that may indicate stress, illness, or progress
8. **Tips for High-Stress/Shelter-Weary Animals** — specific techniques for working with animals who have been in the shelter long-term

Be practical and organized. The schedule should be immediately usable by a shelter coordinator.`;

    const userPrompt = `Animal Types: ${animalTypes}
Volunteer Skills: ${volunteerSkills}
Availability: ${availability}
Shelter Type: ${shelterType || "Not specified"}`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
    });

    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (err) {
    console.error("DeepSeek API error:", err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
