import { isKey } from './domain/dates';
import { MEALS, type MealId } from './domain/types';
import { usePath } from './router';
import { AvoidScreen } from './screens/Avoid';
import { ExerciseScreen } from './screens/Exercise';
import { FastingScreen } from './screens/Fasting';
import { CustomFoodScreen, FoodScreen } from './screens/Food';
import { IdeasScreen } from './screens/Ideas';
import { JournalScreen } from './screens/Journal';
import { AddScreen, MealScreen } from './screens/Meal';
import { MenusScreen, PlanScreen, ShoppingScreen } from './screens/Menus';
import { GoalsScreen, Onboarding } from './screens/Goals';
import { PantryScreen, StockScreen } from './screens/Pantry';
import { RecipeEditor, RecipeScreen, RecipesScreen, ServingScreen } from './screens/Recipes';
import { ReviewScreen } from './screens/Review';
import { RemindersScreen } from './screens/Reminders';
import { ProgressScreen } from './screens/Progress';
import { SavedMealScreen } from './screens/SavedMeals';
import { ScanScreen } from './screens/Scan';
import { SharesScreen } from './screens/Shares';
import { SupplementScreen } from './screens/Supplement';
import { useAppState, useSaveFailed } from './store';
import { Tabs } from './ui';

const target = (date: string, meal: string) =>
  isKey(date) && MEALS.some((m) => m.id === meal) ? { date, meal: meal as MealId } : undefined;

function Screen({ path }: { path: string }) {
  const state = useAppState();
  const parts = path.split('/').slice(1).map(decodeURIComponent);
  if (parts[0] === 'recettes') {
    const at = target(parts[1], parts[2]);
    return <><RecipesScreen key={path} at={at} />{!at && <Tabs active="/recettes" />}</>;
  }
  if (parts[0] === 'recette') return <RecipeScreen key={path} id={parts[1]} at={target(parts[2], parts[3])} servings={Number(parts[4])} />;
  if (parts[0] === 'recette-creer') return <RecipeEditor key={path} sourceId={parts[1]} />;
  const [page, date, meal, id] = parts;
  if (page === 'jeune') return <><FastingScreen /><Tabs active="/jeune" /></>;
  if (page === 'progres') return <><ProgressScreen /><Tabs active="/progres" /></>;
  if (page === 'repas-enregistre') return <SavedMealScreen key={path} id={parts[1]} />;
  if (page === 'bilan') return <ReviewScreen week={isKey(date) ? date : undefined} />;
  if (page === 'menus') return <><MenusScreen /><Tabs active="/recettes" /></>;
  if (page === 'courses') return <><ShoppingScreen /><Tabs active="/recettes" /></>;
  if (page === 'complement') return <SupplementScreen key={path} id={parts[1]} />;
  if (page === 'repartition') return <SharesScreen />;
  if (page === 'reserves') return <><PantryScreen /><Tabs active="/recettes" /></>;
  if (page === 'reserve') return <StockScreen key={path} id={parts[1]} />;
  if (page === 'reserve-produit') return <StockScreen key={path} product={parts[1]} />;
  if (page === 'scanner-reserve') return <ScanScreen key={path} />;
  if (page === 'creer-reserve') return <CustomFoodScreen key={path} />;
  if (page === 'ecartes') return <AvoidScreen key={path} recipeId={parts[1]} />;
  if (page === 'rappels') return <RemindersScreen />;
  if (page === 'objectifs') return <><GoalsScreen /><Tabs active="/objectifs" /></>;
  if (page === 'activite' && isKey(date)) return <ExerciseScreen key={path} date={date} id={parts[2]} />;
  if (isKey(date) && MEALS.some((m) => m.id === meal)) {
    const at = { date, meal: meal as MealId };
    if (page === 'repas') return <MealScreen {...at} />;
    if (page === 'prevoir') return <PlanScreen key={path} {...at} />;
    if (page === 'idees') return <IdeasScreen key={path} {...at} />;
    if (page === 'scanner') return <ScanScreen key={path} at={at} />;
    if (page === 'ajouter') return <AddScreen {...at} />;
    if (page === 'aliment') return <FoodScreen key={path} {...at} foodId={id} />;
    const entry = page === 'entree' && state.days[date]?.meals[at.meal].find((e) => e.id === id);
    if (entry && entry.unit) return <ServingScreen key={path} {...at} entry={entry} />;
    if (page === 'entree') return <FoodScreen key={path} {...at} entryId={id} />;
    if (page === 'creer') return <CustomFoodScreen key={path} at={at} foodId={id} />;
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
