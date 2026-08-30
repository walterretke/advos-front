export interface PlayerMetrics {
  goals_per90: number;
  assists_per90: number;
  xg_per90: number;
  xa_per90: number;
  shots_per90: number;
  shots_on_target_per90: number;
  passes_completed_per90: number;
  passes_attempted_per90: number;
  pass_completion_pct: number;
  progressive_passes_per90: number;
  key_passes_per90: number;
  passes_into_final_third_per90: number;
  passes_into_penalty_area_per90: number;
}

export interface TargetPlayer {
  player_name: string;
  league: string;
  season: string;
  team: string;
  position: string;
}

export interface SimilarPlayer {
  player_name: string;
  league: string;
  season: string;
  team: string;
  position: string;
  similarity_percentage: number;
  metrics: PlayerMetrics;
}

export interface SimilarityResponse {
  status: string;
  data: {
    target_player: TargetPlayer;
    similar_players: SimilarPlayer[];
  };
}

export interface PlayerSuggestion {
  player_name: string;
  team: string;
  position: string;
  league: string;
}

export interface SearchSuggestionsResponse {
  status: string;
  data: PlayerSuggestion[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export async function fetchSimilarPlayers(
  playerName: string,
  topN: number = 5
): Promise<SimilarityResponse> {
  const response = await fetch(
    `${API_BASE_URL}/players/${encodeURIComponent(playerName)}/similar?top_n=${topN}`
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`Player "${playerName}" not found in the database.`);
    }
    throw new Error('Failed to fetch player similarity data. Please check the backend server.');
  }

  return response.json();
}

export async function searchPlayerSuggestions(
  query: string,
  limit: number = 8
): Promise<PlayerSuggestion[]> {
  if (!query || !query.trim()) return [];
  
  try {
    const response = await fetch(
      `${API_BASE_URL}/players/search?q=${encodeURIComponent(query.trim())}&limit=${limit}`
    );

    if (!response.ok) {
      return [];
    }

    const json: SearchSuggestionsResponse = await response.json();
    return json.data || [];
  } catch (error) {
    console.error('Error fetching player suggestions:', error);
    return [];
  }
}
