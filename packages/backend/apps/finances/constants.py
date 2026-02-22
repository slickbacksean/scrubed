from dataclasses import dataclass


@dataclass
class SubscriptionPlanPriceConfig:
    unit_amount: int
    currency: str
    recurring: dict


@dataclass
class SubscriptionPlanConfig:
    name: str
    initial_price: SubscriptionPlanPriceConfig


# Scrubed pricing tiers
FREE_PLAN = SubscriptionPlanConfig(
    name='scrubed_free',
    initial_price=SubscriptionPlanPriceConfig(unit_amount=0, currency='usd', recurring={'interval': 'month'}),
)
PREMIUM_PLAN = SubscriptionPlanConfig(
    name='scrubed_premium',
    initial_price=SubscriptionPlanPriceConfig(unit_amount=499, currency='usd', recurring={'interval': 'month'}),
)
PRO_PLAN = SubscriptionPlanConfig(
    name='scrubed_pro',
    initial_price=SubscriptionPlanPriceConfig(unit_amount=999, currency='usd', recurring={'interval': 'month'}),
)

# Legacy plans (kept for backward compatibility)
MONTHLY_PLAN = SubscriptionPlanConfig(
    name='monthly_plan',
    initial_price=SubscriptionPlanPriceConfig(unit_amount=10, currency='usd', recurring={'interval': 'month'}),
)
YEARLY_PLAN = SubscriptionPlanConfig(
    name='yearly_plan',
    initial_price=SubscriptionPlanPriceConfig(unit_amount=15, currency='usd', recurring={'interval': 'year'}),
)

ALL_PLANS = [FREE_PLAN, PREMIUM_PLAN, PRO_PLAN, MONTHLY_PLAN, YEARLY_PLAN]
