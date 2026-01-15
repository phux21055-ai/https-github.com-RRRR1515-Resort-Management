
import { GoogleGenAI } from "@google/genai";
import { Room, Booking } from "../types";

export const getResortInsights = async (rooms: Room[], bookings: Booking[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    As a senior resort operations consultant, analyze the following resort state and provide 3-4 actionable insights or summaries.
    
    Current Rooms State:
    ${JSON.stringify(rooms.map(r => ({ name: r.name, status: r.status, type: r.type })))}
    
    Upcoming Bookings:
    ${JSON.stringify(bookings.map(b => ({ guest: b.guestName, checkIn: b.checkIn, room: b.roomId, status: b.paymentStatus })))}
    
    Focus on:
    1. Housekeeping priorities (rooms that are dirty or need maintenance).
    2. Revenue opportunities or occupancy trends.
    3. Urgent booking approvals needed.
    
    Format the response as clear, professional bullet points in plain text.
  `;

  try {
    // Fix: Using gemini-3-pro-preview for operational reasoning and ensuring response is always a string.
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
    });
    return response.text || "No insights could be generated at this time.";
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Unable to generate insights at this moment. Please check manual logs.";
  }
};
