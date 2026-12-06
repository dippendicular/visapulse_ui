import { getCostOfLiving } from '@/lib/data';
import { CostOfLivingSlider } from './CostOfLivingSlider';

export async function CostOfLiving() {
  const data = await getCostOfLiving();
  if (!data?.cities.length) return null;
  return <CostOfLivingSlider data={data} />;
}
