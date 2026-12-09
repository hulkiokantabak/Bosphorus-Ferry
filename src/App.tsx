import { useCallback, useState } from 'react';
import { useGame } from './hooks/useGame';
import MainMenu from './components/MainMenu';
import GameScreen from './components/GameScreen';
import EpisodeTransition from './components/EpisodeTransition';
import EndingScreen from './components/EndingScreen';
import IntroScreen from './components/IntroScreen';
import JournalScreen from './components/JournalScreen';
import BriefingScreen from './components/BriefingScreen';
import SummaryScreen from './components/SummaryScreen';
import WhatIfViewer from './components/WhatIfViewer';

function App() {
  const [returningFromIntro, setReturningFromIntro] = useState(false);
  const {
    screen,
    gameState,
    currentScene,
    transitionEpisode,
    ending,
    handleIntroComplete,
    showIntro,
    handleBriefingComplete,
    startNewGame,
    continueGame,
    handleChoice,
    handleTransitionComplete,
    handleMainMenu,
    saveCurrentGame,
    handleJournal,
    handleJournalBack,
    handleSummary,
    handleWhatIf,
    handleWhatIfBack,
    startFromChapter,
  } = useGame();

  const closeIntro = useCallback(() => {
    setReturningFromIntro(true);
    handleIntroComplete();
  }, [handleIntroComplete]);

  if (screen === 'intro') {
    return <IntroScreen onComplete={closeIntro} />;
  }

  if (screen === 'briefing') {
    return <BriefingScreen onContinue={handleBriefingComplete} />;
  }

  if (screen === 'menu') {
    return (
      <MainMenu
        onNewGame={startNewGame}
        onContinue={continueGame}
        onJournal={handleJournal}
        onChapterSelect={startFromChapter}
        onWatchIntro={showIntro}
        returnFocus={returningFromIntro}
        onFocusReturned={() => setReturningFromIntro(false)}
      />
    );
  }

  if (screen === 'journal') {
    return <JournalScreen state={gameState} onBack={handleJournalBack} />;
  }

  if (screen === 'transition') {
    return (
      <EpisodeTransition
        episode={transitionEpisode}
        onComplete={handleTransitionComplete}
        state={gameState}
      />
    );
  }

  if (screen === 'ending' && ending && currentScene) {
    return (
      <EndingScreen
        ending={ending}
        epilogueText={currentScene.text}
        onMainMenu={handleMainMenu}
        onSummary={handleSummary}
      />
    );
  }

  if (screen === 'whatif') {
    return <WhatIfViewer state={gameState} onBack={handleWhatIfBack} />;
  }

  if (screen === 'summary' && ending) {
    return (
      <SummaryScreen
        state={gameState}
        ending={ending}
        onMainMenu={handleMainMenu}
        onPlayAgain={startNewGame}
        onWhatIf={handleWhatIf}
      />
    );
  }

  if (screen === 'playing' && currentScene) {
    return (
      <GameScreen
        scene={currentScene}
        state={gameState}
        onChoice={handleChoice}
        onSave={saveCurrentGame}
        onMainMenu={handleMainMenu}
        onJournal={handleJournal}
      />
    );
  }

  // Fallback
  return (
    <MainMenu
      onNewGame={startNewGame}
      onContinue={continueGame}
      onJournal={handleJournal}
      onChapterSelect={startFromChapter}
      onWatchIntro={showIntro}
    />
  );
}

export default App;
