import { Seo } from '../components/common/Seo';
import { ErrorState } from '../components/common/ErrorState';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { CategoryGrid, Hero, Newsletter, ProductSection } from '../components/home/HomeSections';
import { useFetch } from '../hooks/useFetch';

export const HomePage = () => {
  const categories = useFetch('/categories');
  const featured = useFetch('/products/featured');
  const trending = useFetch('/products/trending');

  const hasError = categories.error || featured.error || trending.error;
  if (categories.loading || featured.loading || trending.loading) return <LoadingSkeleton count={8} />;

  return (
    <>
      <Seo title="NovaStore | Home" description="Modern e-commerce experience" />
      <Hero />
      {hasError && <ErrorState message="Backend unavailable - showing UI shell." />}
      <ProductSection title="Featured Products" products={featured.data || []} />
      <CategoryGrid categories={categories.data || []} />
      <ProductSection title="Trending Now" products={trending.data || []} />
      <Newsletter />
    </>
  );
};
