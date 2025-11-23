import { useTranslation } from 'react-i18next';
import { Button } from "./ui/button";
import { Bell, User, Palette, Shield, HelpCircle } from "lucide-react";
import { Card } from "./ui/card";
import ThemeSwitch from "./ui/ThemeSwitch";
import StyledSwitch from "./ui/StyledSwitch";
import { useState } from "react";
import { Link } from 'react-router-dom';

export default function Settings() {
    const { t, i18n } = useTranslation();
    const [pushNotifications, setPushNotifications] = useState(false);
    const [emailNotifications, setEmailNotifications] = useState(true);

    const toggleLanguage = () => {
        const newLang = i18n.language.startsWith('en') ? 'pl' : 'en';
        i18n.changeLanguage(newLang);
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8 p-4 md:p-8">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold">{t('settings.title')}</h1>
                <p className="text-muted-foreground">{t('settings.description')}</p>
            </div>

            <Card className="p-6">
                <div className="space-y-4 text-center">
                    <div className="flex justify-center items-center gap-4 mb-4">
                        <User className="w-6 h-6" />
                        <h3 className="text-xl font-semibold">{t('settings.account.title')}</h3>
                    </div>
                    <p className="font-medium">{t('settings.account.username')}</p>
                    <p className="text-muted-foreground">{t('settings.account.usernameValue')}</p>
                    <p className="font-medium">{t('settings.account.email')}</p>
                    <p className="text-muted-foreground">{t('settings.account.emailValue')}</p>
                    <div className="pt-2">
                        <Button variant="outline">{t('settings.account.editProfile')}</Button>
                    </div>
                </div>
            </Card>

            <Card className="p-6">
                <div className="space-y-4 text-center">
                    <div className="flex justify-center items-center gap-4 mb-4">
                        <Bell className="w-6 h-6" />
                        <h3 className="text-xl font-semibold">{t('settings.notifications.title')}</h3>
                    </div>
                    <div className="flex flex-col items-center space-y-2">
                        <p className="font-medium">{t('settings.notifications.push')}</p>
                        <StyledSwitch id="push-notifications" checked={pushNotifications} onChange={setPushNotifications} />
                    </div>
                    <div className="flex flex-col items-center space-y-2">
                        <p className="font-medium">{t('settings.notifications.email')}</p>
                        <StyledSwitch id="email-notifications" checked={emailNotifications} onChange={setEmailNotifications} />
                    </div>
                </div>
            </Card>

            <Card className="p-6">
                <div className="space-y-4 text-center">
                    <div className="flex justify-center items-center gap-4 mb-4">
                        <Palette className="w-6 h-6" />
                        <h3 className="text-xl font-semibold">{t('settings.appearance.title')}</h3>
                    </div>
                    <div className="flex flex-col items-center space-y-2">
                        <p className="font-medium">{t('settings.appearance.darkMode')}</p>
                        <ThemeSwitch />
                    </div>
                    <p className="font-medium">{t('settings.appearance.language')}</p>
                    <p className="text-muted-foreground">{i18n.language.startsWith('en') ? 'English' : 'Polski'}</p>
                    <div className="pt-2">
                        <Button variant="outline" onClick={toggleLanguage}>{t('settings.appearance.changeLanguage')}</Button>
                    </div>
                </div>
            </Card>

            <Card className="p-6">
                <div className="space-y-4 text-center">
                    <div className="flex justify-center items-center gap-4 mb-4">
                        <Shield className="w-6 h-6" />
                        <h3 className="text-xl font-semibold">{t('settings.privacy.title')}</h3>
                    </div>
                    <div className="flex flex-col items-center gap-4 pt-2">
                        <Button variant="outline">{t('settings.privacy.changePassword')}</Button>
                        <Button variant="outline">{t('settings.privacy.twoFactor')}</Button>
                    </div>
                </div>
            </Card>

            <Card className="p-6">
                <div className="space-y-4 text-center">
                    <div className="flex justify-center items-center gap-4 mb-4">
                        <HelpCircle className="w-6 h-6" />
                        <h3 className="text-xl font-semibold">{t('settings.help.title')}</h3>
                    </div>
                    <div className="flex flex-col items-center gap-4 pt-2">
                        <Link to="/contact">
                            <Button variant="outline">{t('settings.help.contact')}</Button>
                        </Link>
                        <Link to="/faq">
                            <Button variant="outline">{t('settings.help.faq')}</Button>
                        </Link>
                    </div>
                </div>
            </Card>
        </div>
    );
}
