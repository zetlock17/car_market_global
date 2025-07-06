import WelcomeBlock from './WelcomeBlock';
import CategoryBlock from './CategoryBlock';
import CarPurchaseSteps from './CarPurchaseSteps';
// import ContactBlock from './ContactBlock';
import ReviewsBlock from './ReviewsBlock';
import CallToUs from './CallToUs';

const MainPage = () => {
  return (
    <div>
      <WelcomeBlock />
      <CategoryBlock />
      <CarPurchaseSteps />
      <CallToUs />
      <ReviewsBlock />
      {/* <ContactBlock /> */}
    </div>
  );
};

export default MainPage;
