/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Topbar from './components/Topbar';
import { QuizProvider, SCREENS, useQuiz } from './context/QuizContext';
import EnergyScreen from './screens/EnergyScreen';
import LandingScreen from './screens/LandingScreen';
import ProfileFormScreen from './screens/ProfileFormScreen';
import ProgramScreen from './screens/ProgramScreen';
import QuizScreen from './screens/QuizScreen';
import ResultScreen from './screens/ResultScreen';
import SnapshotScreen from './screens/SnapshotScreen';

function AppShell() {
  const { screen } = useQuiz();

  const renderScreen = () => {
    switch (screen) {
      case SCREENS.PROFILE:
        return <ProfileFormScreen />;
      case SCREENS.SNAPSHOT:
        return <SnapshotScreen />;
      case SCREENS.QUIZ:
        return <QuizScreen />;
      case SCREENS.RESULT:
        return <ResultScreen />;
      case SCREENS.ENERGY:
        return <EnergyScreen />;
      case SCREENS.PROGRAM:
        return <ProgramScreen />;
      case SCREENS.LANDING:
      default:
        return <LandingScreen />;
    }
  };

  return (
    <div className="app-shell">
      <Topbar />
      <main className="app-container">{renderScreen()}</main>
    </div>
  );
}

export default function App() {
  return (
    <QuizProvider>
      <AppShell />
    </QuizProvider>
  );
}
