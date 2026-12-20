import { Container } from "@/components/ui/Container";
import PitchDecksWrapper from '@/components/sections/PitchDecksWrapper';
import { buildSiteMetadata } from "@/lib/seoMetadata";

export const metadata = buildSiteMetadata({
    title: "Investor Pitch Deck Design | BrandBase",
    description:
        "Narrative-driven pitch deck design services for startups and growth companies seeking institutional capital.",
    path: "/pitchdecks",
    keywords: [
        "investor pitch deck design",
        "startup pitch deck agency india",
        "fundraising presentation design",
        "brandbase pitch decks",
    ],
});

export default function PitchDecksPage() {
    return (
        <main className="min-h-screen min-h-[100svh] pt-16 md:pt-24 pb-20">
            <Container>
                <div className="mb-16">
                    
 <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-serif-20 tracking-tight text-ink">
                        Investor Pitch Decks
                    </h1>
                    <p className="mt-6 text-lg text-ink-muted max-w-2xl leading-relaxed">
                        A curated gallery of narrative-driven presentations designed to communicate complex business models, secure institutional capital, and command the room.
                    </p>
                </div>

                <PitchDecksWrapper />
            </Container>
        </main>
    );
}

