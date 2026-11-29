import { lazy, Suspense } from "react";
import { Spinner } from "../components/Spinner";
import { ContactInfo } from "../components/ContactInfo";
import { ErrorMessage } from "../components/ErrorMessage";

const SalonMap = lazy(() =>
    import("../components/SalonMap")
        .then((m) => ({ default: m.SalonMap }))
        .catch(() => ({
            default: () => (
                <ErrorMessage message="Не вдалося завантажити мапу. Перевірте з’єднання" />
            )
        }))
);

export function ContactsPage() {
    return (
        <section className="contacts-page">
            <h1>Контакти</h1>
            <div className="contacts-page__layout">
                <ContactInfo />
                <Suspense fallback={<Spinner />}>
					<SalonMap />
				</Suspense>
            </div>
        </section>
    );
}