// Pricing.jsx — Page component that assembles pricing cards with plan data.

import PricingCard from '../components/PricingCard/PricingCard';

function Pricing() {
    const hobbyPlan = {
        title: 'General Admission',
        priceAmount: '$59',
        pricePeriod: '/ ticket',
        includesText: 'Includes:',
        features: ['Standing-room access to the main floor',
            'Full access to food & drink concessions',
            'Digital ticket delivery straight to your phone',
        ],
        buttonText: 'Buy General',
        buttonVariant: 'secondary',
    };
    const proPlan = {
        title: 'Front Row',
        priceAmount: '$129',
        pricePeriod: '/ ticket',
        includesText: 'Everything in General, plus:',
        features: [
            'Reserved seating in the front row',
            'Early venue entry',
            'Express lanes for merch and bar service',
        ],
        buttonText: 'Buy Front Row',
        buttonVariant: 'primary',
    };
    const premiumPlan = {
        title: 'VIP Backstage',
        priceAmount: '$289',
        pricePeriod: '/ ticket',
        includesText: 'Everything in Front Row, plus:',
        features: [
            'Exclusive meet & greet with the artist',
            'Access to the private VIP & open bar',
            'Signed tour poster',
        ],
        buttonText: 'Buy VIP',
        buttonVariant: 'secondary',
    };

    return (
        <>
            <p className="fixed top-4 left-1/2 -translate-x-1/2 text-sm text-text-secondary bg-white px-4 py-2 rounded-lg shadow-sm">
                <strong className="text-text-primary">React App</strong> — running with Vite + Tailwind Tokens
            </p>

            <div className="flex gap-9 justify-center items-stretch">
                <PricingCard {...hobbyPlan} />
                <PricingCard {...proPlan} className="border-1 border-action-primary" />
                <PricingCard {...premiumPlan} />        
            </div>
        </>
    );
}

export default Pricing;
