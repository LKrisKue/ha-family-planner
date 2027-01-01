/** Which weather entity the start page shows */

interface WeatherState {
  entity_id: string;
  attributes: { attribution?: unknown; friendly_name?: unknown };
}

export const isOpenMeteo = (s: WeatherState) => /open-meteo/i.test(String(s.attributes.attribution ?? ""));

/** The chosen entity if it still exists, else one with Open-Meteo data, else the first */
export function pickWeather(states: Record<string, WeatherState>, chosen: string | null | undefined): string | undefined {
  if (chosen && states[chosen]) return chosen;
  const weather = Object.values(states)
    .filter((s) => s.entity_id.startsWith("weather."))
    .sort((a, b) => a.entity_id.localeCompare(b.entity_id));
  return (weather.find(isOpenMeteo) ?? weather[0])?.entity_id;
}
