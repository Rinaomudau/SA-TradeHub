import { createContext, useContext, useCallback } from 'react'

// English UI strings (kept in one place so wording is easy to change).
const STRINGS = {
  en: {
    'nav.home': 'Home', 'nav.zones': 'Zones', 'nav.runners': 'Runners', 'nav.profile': 'Profile',
    'common.search': 'Search', 'common.filters': 'Filters', 'common.clear': 'Clear', 'common.all': 'All',
    'common.free': 'Free', 'common.back': 'Back', 'common.refresh': 'Refresh',
    'home.nearby': 'Nearby listings', 'home.browse': 'Browse categories',
    'home.searchIn': 'Search listings in {section}…', 'home.empty': 'No listings in this area yet.\nBe the first to post!',
    'search.title': 'Search & filters', 'search.placeholder': 'What are you looking for?',
    'search.category': 'Category', 'search.section': 'Section', 'search.price': 'Price (R)', 'search.min': 'Min', 'search.max': 'Max',
    'search.sort': 'Sort by', 'search.newest': 'Newest first', 'search.priceAsc': 'Price: low to high', 'search.priceDesc': 'Price: high to low',
    'search.condition': 'Condition', 'search.photoOnly': 'Only listings with photos',
    'search.results': '{n} results', 'search.result1': '1 result', 'search.none': 'No listings match your search.\nTry changing the filters.',
    'sell.title': 'Post a listing', 'sell.sub': 'Sell anything in your section — fast & free',
    'sell.addPhoto': 'Tap to add a photo', 'sell.changePhoto': 'Tap to change photo', 'sell.uploading': 'Uploading photo…',
    'sell.itemTitle': 'Item title', 'sell.price': 'Price (ZAR)', 'sell.condition': 'Condition', 'sell.description': 'Description',
    'sell.section': 'Section', 'sell.category': 'Category', 'sell.flash': '⚡ Flash sale (time-limited deal)', 'sell.post': 'Post listing — Free',
    'auth.signIn': 'Sign in', 'auth.signInSub': 'Enter your phone & password to continue', 'auth.phone': 'Phone number', 'auth.password': 'Password',
    'auth.demo': 'Demo accounts', 'auth.noAccount': 'No account?', 'auth.registerFree': 'Register free →',
    'auth.create': 'Create account', 'auth.createSub': 'Free to join · Sell in minutes', 'auth.fullName': 'Full name', 'auth.yourSection': 'Your section',
    'auth.createBtn': 'Create free account →', 'auth.haveAccount': 'Already registered?', 'auth.signInLink': 'Sign in →',
    'contact.whatsapp': 'WhatsApp', 'contact.call': 'Call', 'contact.share': 'Share',
    'contact.signIn': 'Sign in to contact the seller', 'contact.noPhone': 'Seller phone number not available',
    'contact.msg': 'Hi {name}, I\'m interested in "{title}" (R{price}) on SA TradeHub.',
    'contact.shareListing': 'Check out "{title}" for R{price} in {section} on SA TradeHub: {url}',
    'contact.shareSeller': 'Check out {name} on SA TradeHub: {url}',
    'contact.msgSeller': 'Hi {name}, I found you on SA TradeHub.',
    'seller.title': 'Seller profile', 'seller.sales': '{n} sales', 'seller.member': 'Member since {date}', 'seller.view': 'View profile',
    'seller.listings': 'Active listings', 'seller.reviews': 'Reviews', 'seller.noListings': 'No active listings right now.',
    'seller.noReviews': 'No reviews yet.', 'seller.notFound': 'Seller not found.', 'seller.verified': '✓ Verified', 'seller.runner': '🚴 Runner',
  },
}

const LangContext = createContext(null)

export function LanguageProvider({ children }) {
  const t = useCallback((key, vars) => {
    let s = STRINGS.en[key] ?? key
    if (vars) for (const k of Object.keys(vars)) s = s.replace(`{${k}}`, vars[k])
    return s
  }, [])
  return <LangContext.Provider value={{ lang: 'en', t }}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider')
  return ctx
}
