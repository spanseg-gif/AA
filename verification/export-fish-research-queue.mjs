import { createServer } from 'vite';

const server = await createServer({ optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true }, appType: 'custom' });
try {
  const catalogue = await server.ssrLoadModule('/src/data/aquarium-catalog.ts');
  const queue = catalogue.FISH_RESEARCH_OUTSTANDING_RECORDS;
  if (!Array.isArray(queue)) throw new Error('Outstanding research queue export is unavailable.');
  console.log('AA_FISH_RESEARCH_QUEUE_JSON=' + JSON.stringify(queue));
  console.log('AA_FISH_RESEARCH_QUEUE_COUNT=' + queue.length);
} finally {
  await server.close();
}
