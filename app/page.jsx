import {
  Hero,
  NewProject,
  Principles,
  SkillSlider
} from '@/features/homepage';

import {
  Footer
} from '@/global/components';

import { getSiteSettings } from '@/app/lib/sanity/queries';

export default async function Page() {
  const settings = await getSiteSettings();

  return (
    <div className='overflow-x-hidden'>
      <Hero heroImage={settings?.heroImage} />
      <NewProject />
      <Principles />
      <SkillSlider />
      <Footer />
    </div>
  );
}
