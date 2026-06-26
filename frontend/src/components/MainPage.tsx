import WelcomeBlock from './WelcomeBlock';
import AdvantagesBlock from './AdvantagesBlock';
import CategoryBlock from './CategoryBlock';
import CarPurchaseSteps from './CarPurchaseSteps';
// import ContactBlock from './ContactBlock';
import ReviewsBlock from './ReviewsBlock';
import CallToUs from './CallToUs';
import FaqBlock from './FaqBlock';

const MainPage = () => {
  return (
    <div>
      <WelcomeBlock />
      <AdvantagesBlock />
      <CategoryBlock />
      <CarPurchaseSteps />
      <CallToUs />
      <ReviewsBlock />
      <FaqBlock />
      {/* <ContactBlock /> */}
    </div>
  );
};

export default MainPage;
