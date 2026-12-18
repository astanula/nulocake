import { OpinionSource } from '../../src/config/opinionTypes.ts';
import { fetchOpinions } from './providers.ts';

const usage = 'Usage: npm run opinions:fetch -- <google|facebook> [--show-json]';
const [source, flag, ...extra] = process.argv.slice(2);

try {
  if (source === '--help' && flag === undefined) {
    console.log(usage);
  } else {
    if (
      (source !== OpinionSource.Google && source !== OpinionSource.Facebook) ||
      (flag !== undefined && flag !== '--show-json') || extra.length
    ) throw new Error(usage);

    const opinions = await fetchOpinions(source);
    const withText = opinions.filter(({ text }) => text !== null).length;
    console.error(`${source}: fetched ${opinions.length} opinions (${withText} with text). No files written.`);
    if (source === OpinionSource.Facebook && !withText) {
      console.error('Facebook returned no recommendation text. Compare with the Page before treating this as a successful backfill.');
    }
    if (flag === '--show-json') console.log(JSON.stringify({ source, opinions }, null, 2));
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Opinions fetch failed.');
  process.exitCode = 1;
}
