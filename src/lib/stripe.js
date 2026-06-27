import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const PLAN_PRICE_ID = {
    'seeker_pro': 'price_1TgokxCNEdy1bopRazQTnPVM',
    'seeker_premium': 'price_1Th5IHCNEdy1bopRJVPdVXZV',
    'recruiter_growth': 'price_1Th5J5CNEdy1bopRB03UJs7p',
    'recruiter_enterprise': 'price_1Th5JuCNEdy1bopRSqWSK44B',
}