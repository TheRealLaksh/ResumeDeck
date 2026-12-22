// /laksh-mu: Laksh's resume with the Masters' Union template (label | content table) applied to the same data as
// the standard view, so the two never drift apart. The template itself is `mastersunion` in data/templates.js.
import { classicResume } from './classic';
import { templates } from '../data/templates';

export const muResume = () => {
  const base = classicResume();
  const config = { ...base.config, ...templates.mastersunion.config, activeTemplate: 'mastersunion', showLinkUrls: false };
  // The summary shows here only: the standard view leaves it out to stay on one page.
  const sectionOrder = base.sectionOrder.map((x) => (x.id === 'summary' ? { ...x, visible: true } : x));
  return { ...base, config, sectionOrder };
};
