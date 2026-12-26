export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  MainTabs: undefined;
  CreateProgram: { programId?: string; preselectedExercise?: string } | undefined;
  Bmi: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Programs: undefined;
  Exercises: undefined;
  Profile: undefined;
};