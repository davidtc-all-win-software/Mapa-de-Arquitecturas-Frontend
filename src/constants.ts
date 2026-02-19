import { Slide } from './types';

export const TECH_DATA: Record<string, any> = {
  react_native: {
    id: 'react_native',
    name: 'React Native',
    company: 'Meta',
    color: '#61DAFB',
    introduction: 'Si sabes React Web, ya conoces el 80% de esto. La interfaz se construye con piezas pequeñas (componentes) que se ensamblan para formar pantallas.',
    uiPath: 'src/features/[nombre]/screens',
    logicBridge: 'Hooks & Context API',
    themePath: 'src/shared/theme',
    aiTip: 'Pide a la IA que genere "Componentes funcionales con TypeScript" y búscalos en la carpeta features.',
    architecture: 'MVVM / Clean Architecture / Redux',
    structure: `src/
├── app/
│   ├── navigation/
│   ├── store/
│   └── App.tsx
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── repository/
│   │   └── types.ts
├── shared/
│   ├── components/
│   ├── theme/
├── infrastructure/
└── assets/`
  },
  flutter: {
    id: 'flutter',
    name: 'Flutter',
    company: 'Google',
    color: '#02569B',
    introduction: 'Flutter no usa los botones del teléfono; los "dibuja" todos desde cero. Esto da control total sobre el diseño, pero requiere entender la jerarquía de "Widgets".',
    uiPath: 'lib/features/[nombre]/presentation/widgets',
    logicBridge: 'BLoC / Riverpod Providers',
    themePath: 'lib/core/theme',
    aiTip: 'Si la IA te genera un Widget, asegúrate de colocarlo dentro de la subcarpeta presentation para mantener la arquitectura limpia.',
    architecture: 'Clean Architecture + BLoC / Riverpod',
    structure: `lib/
├── core/
│   ├── theme/
│   ├── utils/
├── features/
│   ├── auth/
│   │   ├── presentation/
│   │   │   ├── pages/
│   │   │   ├── widgets/
│   │   │   └── bloc/
│   │   ├── domain/
│   │   └── data/
└── main.dart`
  },
  kotlin: {
    id: 'kotlin',
    name: 'Kotlin (Jetpack Compose)',
    company: 'Google',
    color: '#7F52FF',
    introduction: 'Es la forma moderna de hacer Android. Es código declarativo (dices qué quieres ver, no cómo ponerlo paso a paso).',
    uiPath: 'features/[nombre]/presentation/components',
    logicBridge: 'ViewModel & StateFlow',
    themePath: 'core/theme',
    aiTip: 'Pide "Composables" para crear interfaces y localiza el "Theme" para cambiar colores globales de Material Design 3.',
    architecture: 'MVVM + Clean Architecture',
    structure: `app/
└── src/main/java/com/tuapp/
    ├── core/
    │   ├── di/
    │   ├── theme/
    ├── features/
    │   ├── auth/
    │   │   ├── presentation/
    │   │   │   ├── screens/
    │   │   │   ├── components/
    │   │   │   └── AuthViewModel.kt
    │   │   ├── domain/
    │   │   └── data/
    └── MainActivity.kt`
  },
  swiftui: {
    id: 'swiftui',
    name: 'SwiftUI',
    company: 'Apple',
    color: '#007AFF',
    introduction: 'Es la evolución de Apple. Muy similar a React o Compose. Menos código, más diseño.',
    uiPath: 'Features/[Nombre]/Views/',
    logicBridge: '@ObservedObject & State',
    themePath: 'Resources/Assets.xcassets',
    aiTip: 'SwiftUI es ideal para que la IA genere vistas rápidas. Todo lo que genere la IA debería terminar en la carpeta Views.',
    architecture: 'MVVM',
    structure: `MyApp/
├── App/
├── Core/
│   ├── Theme/
├── Features/
│   ├── Auth/
│   │   ├── Views/
│   │   ├── ViewModels/
│   │   ├── Models/
│   │   └── Services/
├── Networking/
└── Resources/`
  },
  uikit: {
    id: 'uikit',
    name: 'UIKit',
    company: 'Apple',
    color: '#5856D6',
    introduction: 'La forma clásica. Se basa mucho en "Delegados" (alguien da una orden y el frontend obedece).',
    uiPath: 'Modules/[Nombre]/View/',
    logicBridge: 'Delegates & MVC',
    themePath: 'Resources/',
    aiTip: 'Si la IA genera un UIViewController, ten cuidado con el ciclo de vida (viewDidLoad). Es más manual que SwiftUI.',
    architecture: 'MVC / MVVM / VIPER',
    structure: `MyApp/
├── AppDelegate.swift
├── Core/
├── Modules/
│   ├── Auth/
│   │   ├── View/
│   │   │   ├── LoginViewController.swift
│   │   ├── ViewModel/
│   │   ├── Model/
├── Networking/
└── Resources/`
  }
};

export const SLIDES: Slide[] = [
  {
    id: 'intro',
    type: 'intro',
    title: 'Mapa de Arquitecturas para Diseñadores Frontend con IA',
    content: 'Una guía para entender dónde vive el diseño y cómo se conecta la lógica en los ecosistemas móviles modernos.'
  },
  { id: 'rn', type: 'tech', title: 'React Native', tech: TECH_DATA.react_native },
  { id: 'flutter', type: 'tech', title: 'Flutter', tech: TECH_DATA.flutter },
  { id: 'kotlin', type: 'tech', title: 'Kotlin Compose', tech: TECH_DATA.kotlin },
  { id: 'swiftui', type: 'tech', title: 'SwiftUI', tech: TECH_DATA.swiftui },
  { id: 'uikit', type: 'tech', title: 'UIKit', tech: TECH_DATA.uikit },
  {
    id: 'summary',
    type: 'summary',
    title: 'Guía de Localización para IA',
    content: 'Este objeto JSON es el que debes pasarle a tu IA generadora para que sepa dónde colocar cada archivo.'
  }
];
