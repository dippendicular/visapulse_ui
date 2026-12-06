import 'server-only';
import type {
  Announcement, Article, CompareResponse, CostOfLivingResponse, DrawsResponse, FeesResponse,
  Occupation, ProcessingTimesResponse, ServiceDetail, TeamMember, University,
} from './api-types';

const BASE = process.env.API_INTERNAL_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

/**
 * Server-side fetch from cms with ISR. Returns null when the API is unreachable or has no data,
 * so sections render nothing rather than placeholders (CLAUDE.md rule 1).
 */
async function get<T>(path: string, revalidate = 3600): Promise<T | null> {
  try {
    const res = await fetch(`${BASE}${path}`, { next: { revalidate, tags: [path.split('?')[0] ?? path] }, signal: AbortSignal.timeout(3000) });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

const nonEmpty = <T,>(arr: T[] | undefined | null) => (arr && arr.length > 0 ? arr : null);

export const getAnnouncement = () => get<Announcement>('/content/announcement');
export const getDraws = () => get<DrawsResponse>('/data/draws?limit=5');
export const getProcessingTimes = () => get<ProcessingTimesResponse>('/data/processing-times');
export const getFees = () => get<FeesResponse>('/fees');
export const getCompare = () => get<CompareResponse>('/destinations/compare?c=canada,australia,uk,usa', 86400);
export const getCostOfLiving = () => get<CostOfLivingResponse>('/data/cost-of-living', 86400);
export const getFeaturedUniversities = async () => nonEmpty(await get<University[]>('/universities?featured=1', 86400));
export const getInDemandJobs = async () => nonEmpty(await get<Occupation[]>('/occupations?featured=1', 86400));
export const getServiceDetail = (slug: string) => get<ServiceDetail>(`/services/${slug}`, 86400);
export const getLatestArticles = async () => nonEmpty(await get<Article[]>('/content/articles?limit=3'));
export const getTeam = async () => nonEmpty(await get<TeamMember[]>('/content/team', 86400));
