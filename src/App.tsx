import { isKey } from './domain/dates';
import { MEALS, type MealId } from './domain/types';
import { usePath } from './router';
import { FastingScreen } from './screens/Fasting';
import { CustomFoodScreen, FoodScreen } from './screens/Food';
import { JournalScreen } from './screens/Journal';
import { AddScreen, MealScreen } from './screens/Meal';
import { GoalsScreen, Onboarding } from './screens/Goals';
import { ProgressScreen } from './screens/Progress';
import { useAppState, useSaveFailed } from './store';
import { Tabs } from './ui';

function Screen({ path }: { path: string }) {
  const [page, date, meal, id] = path.split('/').slice(1).map(decodeURIComponent);
  if (page === 'jeune') return <><FastingScreen /><Tabs active="/jeune" /></>;
  if (page === 'progres') return <><ProgressScreen /><Tabs active="/progres" /></>;
  if (page === 'objectifs') return <><GoalsScreen /><Tabs active="/objectifs" /></>;
  if (isKey(date) && MEALS.some((m) => m.id === meal)) {
    const at = { date, meal: meal as MealId };
    if (page === 'repas') return <MealScreen {...at} />;
    if (page === 'ajouter') return <AddScreen {...at} />;
    if (page === 'aliment') return <FoodScreen key={path} {...at} foodId={id} />;
    if (page === 'entree') return <FoodScreen key={path} {...at} entryId={id} />;
    if (page === 'creer') return <CustomFoodScreen key={path} {...at} foodId={id} />;
  }
  return <><JournalScreen date={page === 'jour' && isKey(date) ? date : undefined} /><Tabs active="/" /></>;
}

export function App() {
  const path = usePath();
  const { profile } = useAppState();
  const saveFailed = useSaveFailed();
  return (
    <div className="app">
      {saveFailed && <p role="alert" className="banner">Enregistrement impossible : l’espace du téléphone est plein ou bloqué. Vos derniers changements seront perdus à la fermeture.</p>}
      {profile ? <Screen path={path} /> : <Onboarding />}
    </div>
  );
}
