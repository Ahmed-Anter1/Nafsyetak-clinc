const value = (name) => (process.env[name] || '').trim();

export const siteContact = {
    email: value('REACT_APP_CONTACT_EMAIL'),
    supportEmail: value('REACT_APP_SUPPORT_EMAIL'),
    phone: value('REACT_APP_CONTACT_PHONE'),
};

export const socialLinks = [
    ['Facebook', value('REACT_APP_FACEBOOK_URL')],
    ['Instagram', value('REACT_APP_INSTAGRAM_URL')],
    ['X', value('REACT_APP_X_URL')],
    ['LinkedIn', value('REACT_APP_LINKEDIN_URL')],
].filter(([, url]) => url);
