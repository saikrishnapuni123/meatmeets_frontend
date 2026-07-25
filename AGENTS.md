# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v56.0.0/ before writing any code.

# Best Coding Practices

## General Clean Code
- Write clean, self-documenting, and type-safe code using TypeScript.
- Follow the Single Responsibility Principle: each component, hook, or utility function should do one thing well.
- Avoid duplicate code and maintain consistency across naming conventions and formatting.

## React Native & Expo Best Practices
- Use functional components with hooks (`useState`, `useEffect`, etc.).
- Optimize performance using `useMemo` and `useCallback` to prevent unnecessary re-renders where appropriate.
- Use efficient list views like `FlatList` or `@shopify/flash-list` for long lists, rather than mapping over arrays in a `ScrollView`.
- Properly handle safe areas using `SafeAreaProvider` and `useSafeAreaInsets` to ensure the layout looks excellent across devices (iOS notch, Android navigation bar, etc.).

## Global Context & App State Management
- Maintain global context/state using clean patterns. Use standard React Context only for low-frequency updates (e.g., theme, authentication, user preferences).
- For complex, high-frequency state updates, use lightweight state managers like Zustand or Redux Toolkit to prevent unnecessary full-app re-renders.
- Keep local state close to where it is used. Avoid unnecessarily lifting state to the global level.

## Scalable Codebase Structure & File Division
- Avoid monolithic files. Divide files and extract sub-components or custom hooks when a file becomes too large (e.g., exceeding ~500 lines, or when it starts managing multiple distinct responsibilities).
- Maintain a structured and scalable folder hierarchy (e.g., modular folders for components, hooks, navigation, state, services, and utils under a `src/` directory).
