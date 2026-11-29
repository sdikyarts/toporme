import ChapterTitle from "./chapter-title";
import Definisi from "./definisi";
import Langkah from "./langkah";

const chapterPages = [ChapterTitle, Definisi, Langkah];
export const panelNames = ["judul", "definisi", "langkah"];

export default function Pengantar({ activePage }: { activePage: number }) {
    const Panel = chapterPages[activePage];
    if (!Panel) return null;

    return (
        <div className="chapter-panel" key={panelNames[activePage]}>
            <Panel active />
        </div>
    );
}
