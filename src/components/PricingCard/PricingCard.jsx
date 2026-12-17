// PricingCard.jsx — Reusable pricing card component.
// Props: title, priceAmount, pricePeriod, includesText, features[], buttonText, buttonVariant

import Button from '../Button/Button';

function PricingCard({ title, priceAmount, pricePeriod, includesText, features, buttonText, buttonVariant, className = '' }) {
    const defaultBorder = className.includes('border') ? '' : 'border border-white/60';

    return (
        <div className={`flex flex-col min-h-[420px] bg-card/50 backdrop-blur-xl ${defaultBorder} shadow-lg rounded-xl p-6 w-96 shrink-0 ${className}`}>
            <div className="flex flex-col">
                <h3 className="text-[21px] leading-12 min-h-9 font-bold text-text-primary mb-2">
                    {title}
                </h3>

                <p className="text-xl min-h-9 text-text-muted inline-flex items-baseline">
                    <span className="text-[22px] font-normal text-text-muted">{priceAmount}</span>
                    {pricePeriod != null && (
                        <span className="text-sm text-text-muted ml-1.5">{pricePeriod}</span>
                    )}
                </p>

                <div className="mb-8">
                    <p className="text-base leading-6 min-h-6 text-text-muted my-4">{includesText}</p>
                    <ul className="list-none p-0 flex flex-col gap-3">
                        {features.map((feature, i) => (
                            <li key={i} className="flex items-start text-base leading-6 text-text-primary">
                                <span className="text-text-primary text-sm leading-6 mr-2.5 font-normal shrink-0">&#10003;</span>
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <Button label={buttonText} variant={buttonVariant} />
        </div>
    );
}

export default PricingCard;
