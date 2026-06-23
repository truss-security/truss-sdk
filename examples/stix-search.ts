import { filter } from '../src/index';
import { createExampleClient, isJsonOutput, runExample } from './_shared';

await runExample(async () => {
  const productFilter = filter.eq('category', 'Malware');
  const results = await createExampleClient().search.productsStix({
    filter: productFilter,
    days: 7,
    limit: 25,
  });

  if (isJsonOutput()) {
    console.log(JSON.stringify(results, null, 2));
    return;
  }

  console.log('STIX export');
  console.log(`Filter: ${filter.expression(productFilter)}`);
  console.log(`Objects: ${results.bundle.objects.length}`);
  if (results.pagination) {
    console.log('Pagination:', results.pagination);
  }
});
