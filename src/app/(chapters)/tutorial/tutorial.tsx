import ChapterTitle from "../pengantar/chapter-title";
import TutorialStep, { type TutorialStepProps } from "./tutorial-step";
import { tutorialPanelName } from "./tutorial-flow";

export const tutorialTitle = "Tutorial Topological Sort";

type TutorialProps = TutorialStepProps & {
    activePage: number;
};

export default function Tutorial({ activePage, ...stepProps }: TutorialProps) {
    if (activePage === 0) {
        return (
            <div className="chapter-panel">
                <ChapterTitle section="Bagian 2" title={tutorialTitle} />
            </div>
        );
    }

    if (activePage !== 1) return null;

    return (
        <section id={tutorialPanelName} className="chapter-panel" aria-label="Tutorial step">
            <TutorialStep {...stepProps} />
        </section>
    );
}
