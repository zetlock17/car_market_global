import WelcomeBlock from './WelcomeBlock';
import CategoryBlock from './CategoryBlock';
import CarPurchaseSteps from './CarPurchaseSteps';
import ContactBlock from './ContactBlock';
import ReviewsBlock from './ReviewsBlock';

const MainPage = () => {
  return (
    <div>
      <WelcomeBlock />
      <CategoryBlock />
      <CarPurchaseSteps />
      <ReviewsBlock />
      <ContactBlock />
    </div>
  );
};

export default MainPage;
