export type CompareView = {
  slug: string;
  model: string;
  familyId: string;
  familyName: string;
  status: string;
  statusNote: string;
  scopeStatement: string;
  buyerQuestion: string;
  orientation: {
    label: string;
    scope: string;
    value: string;
  };
  keySpecs: {
    capacity: string;
    power: string;
    dimensions: string;
    weight: string;
  };
  confirmationGate: string;
  primaryProjectInputs: readonly string[];
  requiredDocuments: readonly string[];
  imageRole: string;
  imageDisclosure: string;
};

type CompareSlug = Pick<CompareView, 'slug'>;

export function parseCompareItems(
  input: string | undefined | null,
  availableViews: readonly CompareSlug[],
): string[] {
  if (!input) return [];
  const availableSlugs = new Set(availableViews.map(view => view.slug));
  const seen = new Set<string>();
  return input.split(',').map(item => item.trim()).filter((slug) => {
    if (!slug || seen.has(slug) || !availableSlugs.has(slug)) return false;
    seen.add(slug);
    return true;
  }).slice(0, 4);
}

function getCompareMode(views: readonly CompareView[]): 'empty' | 'single' | 'same-family' | 'cross-family' {
  if (views.length === 0) return 'empty';
  if (views.length === 1) return 'single';
  return new Set(views.map(view => view.familyId)).size === 1 ? 'same-family' : 'cross-family';
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderCompareRegion(views: readonly CompareView[]): string {
  if (views.length === 0) {
    return [
      '<div class="comparison-notice comparison-notice--empty" role="status">',
      '<h2>No models selected</h2>',
      '<p>Return to the product catalog and choose up to four ARCLIFT models to compare side by side.</p>',
      '<a href="/products/">Browse models</a>',
      '</div>',
    ].join('');
  }

  const mode = getCompareMode(views);
  const row = (label: string, field: string, values: readonly string[]) => [
    `<tr data-compare-field="${escapeHtml(field)}">`,
    `<th scope="row">${escapeHtml(label)}</th>`,
    ...values.map(value => `<td>${escapeHtml(value)}</td>`),
    '</tr>',
  ].join('');
  const rows = [
    row('Equipment family', 'family', views.map(view => view.familyName)),
    row('Model highlight', 'scope', views.map(view => view.scopeStatement)),
    row('Primary rating / height', 'orientation', views.map(view => `${view.orientation.label}: ${view.orientation.value}`)),
    row('Capacity / thickness', 'capacity', views.map(view => view.keySpecs.capacity)),
    row('Power system', 'power', views.map(view => view.keySpecs.power)),
    row('Dimensions / deck', 'dimensions', views.map(view => view.keySpecs.dimensions)),
    row('Machine weight', 'weight', views.map(view => view.keySpecs.weight)),
    row('Key project inputs', 'primary-project-inputs', views.map(view => view.primaryProjectInputs.join('; '))),
    row('Quotation documents', 'required-documents', views.map(view => view.requiredDocuments.join('; '))),
  ];

  const notice = mode === 'single'
    ? '<p class="comparison-notice" role="status">Select at least one more model from the catalog to compare side by side.</p>'
    : '';
  const columns = views.map(view => [
    '<th scope="col">',
    `<a href="/products/${escapeHtml(view.slug)}/">${escapeHtml(view.model)}</a>`,
    '</th>',
  ].join('')).join('');

  return [
    notice,
    '<div class="comparison-table-wrap">',
    '<table class="comparison-table">',
    '<caption>ARCLIFT model specifications comparison</caption>',
    `<thead><tr><th scope="col">Specification</th>${columns}</tr></thead>`,
    `<tbody>${rows.join('')}</tbody>`,
    '</table>',
    '</div>',
  ].join('');
}

export function renderCompareQuery(
  input: string | undefined | null,
  availableViews: readonly CompareView[],
): string | undefined {
  const selectedSlugs = parseCompareItems(input, availableViews);
  if (selectedSlugs.length === 0) return undefined;

  const viewsBySlug = new Map(availableViews.map(view => [view.slug, view]));
  const selectedViews = selectedSlugs.flatMap((slug) => {
    const view = viewsBySlug.get(slug);
    return view ? [view] : [];
  });
  const validUniqueCount = new Set((input ?? '').split(',').map(item => item.trim()).filter(slug => viewsBySlug.has(slug))).size;
  const limitNotice = validUniqueCount > 4
    ? '<p class="comparison-notice" role="status">Showing the first four selected models.</p>'
    : '';
  return `${limitNotice}${renderCompareRegion(selectedViews)}`;
}
