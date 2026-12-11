import { useState } from 'react';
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
import { WelcomeSantaModal } from './components/ui/WelcomeSantaModal';
import { ChristmasRadio } from './components/ui/ChristmasRadio';

export function App() {
    const [santaModalOpen, setSantaModalOpen] = useState(true);
    const [musicStartSignal, setMusicStartSignal] = useState(0);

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
                    <FooterScene onReopenSantaLetter={() => setSantaModalOpen(true)} />
                </main>

                <ChristmasRadio autoStartSignal={musicStartSignal} />
                <QuestHud />
                <AchievementToast />
                <WelcomeSantaModal
                    open={santaModalOpen}
                    onClose={() => {
                        setSantaModalOpen(false);
                        setMusicStartSignal((prev) => prev + 1);
                    }}
                />
            </div>
        </QuestProvider>
    );
}

export default App;