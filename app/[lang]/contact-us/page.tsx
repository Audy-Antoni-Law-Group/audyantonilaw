import { getDictionary } from "@/utils/get-dictionary";
import { buildPageMetadata, getCanonicalUrl } from "@/utils/canonical";
import { resolveLocale } from "@/utils/i18n";
import { heroImages } from "@/utils/hero-images";
import { buildBreadcrumbJsonLd } from "@/utils/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import BatikFooter from "@/components/layout/BatikFooter";
import PageHero from "@/components/hero/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import ContactHeroInfo from "@/components/contact/ContactHeroInfo";
import ContactMap from "@/components/contact/ContactMap";
import type { Metadata } from "next";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);
    return buildPageMetadata({
        lang,
        pathname: "contact-us",
        title: dict.contact.title,
        description: dict.meta.contact,
    });
}

export default async function Contact({ params }: PageProps) {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);

    const breadcrumbData = buildBreadcrumbJsonLd([
        { name: dict.navigation.home, url: getCanonicalUrl(lang, "") },
        { name: dict.contact.title, url: getCanonicalUrl(lang, "contact-us") },
    ]);

    return (
        <div className="min-h-screen">
            <JsonLd data={breadcrumbData} />
            <PageHero
                backgroundImage={heroImages.main}
                title={dict.contact.title}
                subtitle={dict.contact.subtitle}
            >
                <ContactHeroInfo dict={dict} />
            </PageHero>

            <section className="bg-white">
                <div className="container mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-32">
                    <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
                        <ContactForm
                            formTitle={dict.contact.formTitle}
                            formName={dict.contact.formName}
                            formEmail={dict.contact.formEmail}
                            formPhone={dict.contact.formPhone}
                            formSubject={dict.contact.formSubject}
                            formMessage={dict.contact.formMessage}
                            formSubmit={dict.contact.formSubmit}
                            formSending={dict.contact.formSending}
                            formSuccessTitle={dict.contact.formSuccessTitle}
                            formSuccessBody={dict.contact.formSuccessBody}
                            formSuccessReset={dict.contact.formSuccessReset}
                        />
                        <ContactMap title={dict.contact.mapTitle} />
                    </div>
                </div>
            </section>

            <BatikFooter />
        </div>
    );
}
