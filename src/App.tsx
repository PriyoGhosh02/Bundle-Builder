import { StepAccordion } from './components/builder/StepAccordion';
import { PageContainer } from './components/layout/PageContainer';
import { ProductInfoModal } from './components/products/ProductInfoModal';
import { ReviewPanel } from './components/review/ReviewPanel';
import { BundleProvider } from './context/BundleContext';

export function App() {
  return (
    <BundleProvider>
      <PageContainer>
        <StepAccordion />
        <ReviewPanel />
      </PageContainer>
      <ProductInfoModal />
    </BundleProvider>
  );
}

export default App;
