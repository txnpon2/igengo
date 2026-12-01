const productAccents: Record<string, string> = {
  'regist-ai': '#6d28d9',
  'hr-ai': '#15803d',
  igenq: '#2563eb',
  'i-finsoft': '#b91c1c',
  'i-smartsoft': '#854d0e',
  'i-smartflow': '#4b5563',
  'software-ondemand': '#0e7490',
  'outsource-service': '#4338ca',
  'imme-application': '#c2410c',
  'i-realestate': '#0f766e',
  ipos: '#be185d',
}

export function productAccent(product?: { slug: string; detailAccent?: string }) {
  const custom = product?.detailAccent
  return custom && /^#[a-f0-9]{6}$/i.test(custom)
    ? custom
    : (product ? productAccents[product.slug] : undefined) || '#008a45'
}