import { QuestProvider } from './context/QuestContext';
import { SnowCanvas } from './components/canvas/SnowCanvas';
import { PixelCursorTrail } from './components/canvas/PixelCursorTrail';
import { GarlandHeader } from './components/scenes/GarlandHeader';
import { HeroCountdown } from './components/scenes/HeroCountdown';
import { CabinWrapped } from './components/scenes/CabinWrapped';
import { TreePlaza } from './components/scenes/TreePlaza';
import { FinalLetter } from './components/scenes/FinalLetter';
import { FooterScene } from './components/scenes/FooterScene';
import { QuestHud } from './components/ui/QuestHud';
import { AchievementToast } from './components/ui/AchievementToast';

export function App() {
    return (
        <QuestProvider>
            <div className="relative min-h-screen bg-[#0b132b] text-[#f4f7fb]">
                <SnowCanvas />
                <PixelCursorTrail />
                <GarlandHeader />

                <main className="relative z-10">
                    <HeroCountdown />
                    <CabinWrapped />
                    <TreePlaza />
                    <FinalLetter />
                    <FooterScene />
                </main>

                <QuestHud />
                <AchievementToast />
            </div>
        </QuestProvider>
    );
}

export default App;