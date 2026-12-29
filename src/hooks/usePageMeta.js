import { useEffect } from 'react';

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = `${title} | Oorja Health Care Foundation`;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);
  }, [title, description]);
}
