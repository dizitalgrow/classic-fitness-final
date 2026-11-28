'use client';

import {
  AnimatedBarbell,
  BoxingBagSimulation,
  JumpRopeSimulation,
  StationaryCycle,
  TreadmillSimulation,
  WeightStackMachine,
} from './MechanicalSystems';
import {
  LiveFloorDashboard,
  MuscleGroupMap,
  NutritionComposition,
  ProgressVisualization,
  TrainingIntervalTimer,
} from './FitnessDataSystems';
import {
  CrossFitStages,
  FlexibilityArcs,
  SquatDemo,
  YogaBreathing,
  ZumbaRhythm,
} from './BodyMovementSystems';

export function ProgramVisualEngine({ programId }: { programId: string }) {
  switch (programId) {
    case 'strength-training':
      return <AnimatedBarbell compact />;
    case 'cardio':
      return <TreadmillSimulation />;
    case 'bodybuilding':
      return <MuscleGroupMap />;
    case 'weight-loss':
      return <ProgressVisualization />;
    case 'muscle-gain':
      return <WeightStackMachine />;
    case 'personal-training':
      return <LiveFloorDashboard />;
    case 'home-personal-training':
      return <SquatDemo />;
    case 'yoga':
      return <YogaBreathing />;
    case 'zumba':
      return <ZumbaRhythm />;
    case 'dance-fitness':
      return <StationaryCycle />;
    case 'kickboxing':
      return <BoxingBagSimulation />;
    case 'flexibility-training':
      return <FlexibilityArcs />;
    case 'diet-counselling':
      return <NutritionComposition />;
    case 'crossfit-friendly':
      return <CrossFitStages />;
    case 'adult-sports':
      return <JumpRopeSimulation />;
    default:
      return <TrainingIntervalTimer />;
  }
}
