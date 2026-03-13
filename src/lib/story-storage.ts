import { Genre } from "./twist-engine";

export type SavedStory = {
  id: string;
  title: string;
  genre: Genre;
  entries: { author: "user" | "machine" | "narrator"; text: string }[];
  chaosLevel: number;
  chaosLabel: string;
  turns: number;
  savedAt: number;
};

const STORAGE_KEY = "plot-twist-machine-stories";

export function getSavedStories(): SavedStory[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveStory(story: Omit<SavedStory, "id" | "savedAt">): SavedStory {
  const saved: SavedStory = {
    ...story,
    id: crypto.randomUUID(),
    savedAt: Date.now(),
  };
  const stories = getSavedStories();
  stories.unshift(saved);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stories));
  return saved;
}

export function deleteStory(id: string): void {
  const stories = getSavedStories().filter((s) => s.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stories));
}

export function storyToText(story: SavedStory): string {
  let text = `📖 ${story.title}\n`;
  text += `Genre: ${story.genre} | Chaos: ${story.chaosLabel} | Turns: ${story.turns}\n`;
  text += `${"─".repeat(40)}\n\n`;
  for (const entry of story.entries) {
    if (entry.author === "narrator") {
      text += `  [Narrator: ${entry.text}]\n\n`;
    } else if (entry.author === "user") {
      text += `${entry.text}\n\n`;
    } else {
      text += `🌀 PLOT TWIST: ${entry.text}\n\n`;
    }
  }
  text += `${"─".repeat(40)}\n`;
  text += `Created with Plot Twist Machine`;
  return text;
}
